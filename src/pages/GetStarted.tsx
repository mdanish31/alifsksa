import { useState } from 'react';
import { CheckCircle, ArrowRight, ArrowLeft, Loader2, User, Building2, MapPin, Briefcase, ListChecks, MessageSquare } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { whatsappUrl } from '../data/content';

const STEPS = [
  { label: 'Investor Type', icon: User },
  { label: 'Business Sector', icon: Briefcase },
  { label: 'Company Structure', icon: Building2 },
  { label: 'Region', icon: MapPin },
  { label: 'Required Services', icon: ListChecks },
  { label: 'Your Details', icon: MessageSquare },
];

const investorTypes = ['Foreign Individual', 'Foreign Company', 'GCC National', 'Saudi Resident', 'Not Sure'];
const businessSectors = ['Trading', 'IT / Software', 'Consulting', 'Manufacturing', 'Real Estate', 'E-commerce', 'Food & Beverage', 'Other'];
const companyStructures = ['LLC (Limited Liability Company)', 'Branch Office', 'Subsidiary', 'Sole Establishment', 'Not Sure'];
const regions = ['Riyadh', 'Jeddah', 'Dammam', 'Khobar', 'Makkah', 'Madinah', 'Other'];
const serviceOptions = ['MISA License', 'Company Registration', 'Bank Account', 'Tax / VAT', 'Office Space', 'HR / Visa', 'Full Package'];

interface FormData {
  investorType: string;
  businessSector: string;
  companyStructure: string;
  region: string;
  requiredServices: string[];
  fullName: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  country: string;
  message: string;
}

const initialForm: FormData = {
  investorType: '',
  businessSector: '',
  companyStructure: '',
  region: '',
  requiredServices: [],
  fullName: '',
  email: '',
  phone: '',
  whatsappNumber: '',
  country: '',
  message: '',
};

function OptionCard({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-5 py-3 rounded-xl border text-sm font-medium transition-all duration-200 text-left ${
        selected
          ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300'
          : 'bg-white/[0.03] border-white/8 text-slate-300 hover:bg-white/[0.06] hover:border-white/15'
      }`}
    >
      <div className="flex items-center gap-2">
        {selected && <CheckCircle size={14} className="text-cyan-400 flex-shrink-0" />}
        {label}
      </div>
    </button>
  );
}

export default function GetStarted() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData & { general: string }>>({});

  const toggleService = (s: string) => {
    if (s === 'Full Package') {
      setForm((f) => ({ ...f, requiredServices: f.requiredServices.includes('Full Package') ? [] : ['Full Package'] }));
      return;
    }
    setForm((f) => ({
      ...f,
      requiredServices: f.requiredServices.includes(s)
        ? f.requiredServices.filter((x) => x !== s)
        : [...f.requiredServices.filter((x) => x !== 'Full Package'), s],
    }));
  };

  const validateStep = () => {
    if (step === 0 && !form.investorType) return false;
    if (step === 1 && !form.businessSector) return false;
    if (step === 2 && !form.companyStructure) return false;
    if (step === 3 && !form.region) return false;
    if (step === 4 && form.requiredServices.length === 0) return false;
    return true;
  };

  const validateDetails = () => {
    const e: Record<string, string> = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
    if (!form.country.trim()) e.country = 'Country is required';
    setErrors(e as any);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (step < 5) setStep(step + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateDetails()) return;
    setLoading(true);
    try {
      const { error } = await supabase.from('leads').insert([
        {
          full_name: form.fullName,
          email: form.email,
          phone: form.phone,
          whatsapp_number: form.whatsappNumber,
          country: form.country,
          investor_type: form.investorType,
          business_sector: form.businessSector,
          company_structure: form.companyStructure,
          region: form.region,
          required_services: form.requiredServices,
          message: form.message,
          status: 'new',
        },
      ]);
      if (error) {
        console.error('Supabase insert error:', error);
        throw error;
      }
      setSubmitted(true);
    } catch (err) {
      setErrors({ general: 'Something went wrong. Please try again or contact us via WhatsApp.' } as any);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-[#060d1a] text-white pt-16 min-h-screen flex items-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center">
          <div className="w-20 h-20 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center mx-auto mb-8">
            <CheckCircle size={36} className="text-cyan-400" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black mb-4">Proposal Submitted!</h2>
          <p className="text-slate-400 text-lg mb-3">Thank you, <span className="text-white font-semibold">{form.fullName}</span>.</p>
          <p className="text-slate-400 mb-8">Our consultant will review your details and contact you within 24 hours with a tailored setup plan.</p>
          <div className="p-5 rounded-xl bg-white/[0.03] border border-white/5 mb-8 text-sm text-slate-300 space-y-1">
            <div><span className="text-slate-500">Investor Type:</span> {form.investorType}</div>
            <div><span className="text-slate-500">Sector:</span> {form.businessSector}</div>
            <div><span className="text-slate-500">Structure:</span> {form.companyStructure}</div>
            <div><span className="text-slate-500">Region:</span> {form.region}</div>
            <div><span className="text-slate-500">Services:</span> {form.requiredServices.join(', ')}</div>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-green-600/20 hover:bg-green-600/30 border border-green-500/30 text-green-400 font-semibold rounded-xl transition-all duration-300"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Chat on WhatsApp for Faster Response
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#060d1a] text-white pt-16 min-h-screen">
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#040b17] to-[#060d1a]" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">Free Consultation</span>
          <h1 className="mt-4 text-3xl sm:text-4xl font-black mb-4">Start Your Saudi Business Proposal</h1>
          <p className="text-slate-400 mb-10">Complete the form below and our team will prepare a personalized setup plan within 24 hours.</p>

          {/* Progress */}
          <div className="flex items-center justify-center gap-1 mb-2">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} className="flex items-center gap-1">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 ${
                    i < step ? 'bg-cyan-500/20 border border-cyan-500/30' : i === step ? 'bg-gradient-to-br from-cyan-500 to-sky-600 shadow-lg shadow-cyan-500/20' : 'bg-white/[0.04] border border-white/5'
                  }`}>
                    {i < step ? <CheckCircle size={15} className="text-cyan-400" /> : <Icon size={15} className={i === step ? 'text-white' : 'text-slate-600'} />}
                  </div>
                  {i < STEPS.length - 1 && <div className={`w-6 h-px ${i < step ? 'bg-cyan-500/40' : 'bg-white/5'}`} />}
                </div>
              );
            })}
          </div>
          <p className="text-slate-500 text-xs mt-2">Step {step + 1} of {STEPS.length}: {STEPS[step].label}</p>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-white/[0.02] border border-white/5 p-8">

            {/* Step 0: Investor Type */}
            {step === 0 && (
              <div>
                <h2 className="text-xl font-black mb-2">What type of investor are you?</h2>
                <p className="text-slate-400 text-sm mb-6">This helps us understand which registration pathway applies to you.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {investorTypes.map((t) => (
                    <OptionCard key={t} label={t} selected={form.investorType === t} onClick={() => setForm((f) => ({ ...f, investorType: t }))} />
                  ))}
                </div>
              </div>
            )}

            {/* Step 1: Business Sector */}
            {step === 1 && (
              <div>
                <h2 className="text-xl font-black mb-2">What is your business sector?</h2>
                <p className="text-slate-400 text-sm mb-6">Different sectors have different licensing requirements in Saudi Arabia.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {businessSectors.map((s) => (
                    <OptionCard key={s} label={s} selected={form.businessSector === s} onClick={() => setForm((f) => ({ ...f, businessSector: s }))} />
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Company Structure */}
            {step === 2 && (
              <div>
                <h2 className="text-xl font-black mb-2">Preferred company structure?</h2>
                <p className="text-slate-400 text-sm mb-6">Not sure? Our consultants will recommend the best structure for your goals.</p>
                <div className="grid grid-cols-1 gap-3">
                  {companyStructures.map((s) => (
                    <OptionCard key={s} label={s} selected={form.companyStructure === s} onClick={() => setForm((f) => ({ ...f, companyStructure: s }))} />
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Region */}
            {step === 3 && (
              <div>
                <h2 className="text-xl font-black mb-2">Preferred region in Saudi Arabia?</h2>
                <p className="text-slate-400 text-sm mb-6">Your business address will be registered in your selected region.</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {regions.map((r) => (
                    <OptionCard key={r} label={r} selected={form.region === r} onClick={() => setForm((f) => ({ ...f, region: r }))} />
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: Services */}
            {step === 4 && (
              <div>
                <h2 className="text-xl font-black mb-2">Which services do you need?</h2>
                <p className="text-slate-400 text-sm mb-6">Select all that apply. Choosing "Full Package" includes everything.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {serviceOptions.map((s) => (
                    <OptionCard key={s} label={s} selected={form.requiredServices.includes(s)} onClick={() => toggleService(s)} />
                  ))}
                </div>
              </div>
            )}

            {/* Step 5: Details */}
            {step === 5 && (
              <form onSubmit={handleSubmit}>
                <h2 className="text-xl font-black mb-2">Your Contact Details</h2>
                <p className="text-slate-400 text-sm mb-6">We'll use this to prepare and send your personalized setup proposal.</p>
                {(errors as any).general && (
                  <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">{(errors as any).general}</div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: 'Full Name *', key: 'fullName', type: 'text', placeholder: 'John Smith' },
                    { label: 'Email Address *', key: 'email', type: 'email', placeholder: 'john@company.com' },
                    { label: 'Phone Number *', key: 'phone', type: 'tel', placeholder: '+1 234 567 8900' },
                    { label: 'WhatsApp Number', key: 'whatsappNumber', type: 'tel', placeholder: '+1 234 567 8900' },
                    { label: 'Country of Residence *', key: 'country', type: 'text', placeholder: 'United Arab Emirates' },
                  ].map((field) => (
                    <div key={field.key} className={field.key === 'fullName' ? 'sm:col-span-2' : ''}>
                      <label className="block text-slate-400 text-xs font-medium mb-1.5">{field.label}</label>
                      <input
                        type={field.type}
                        value={(form as any)[field.key]}
                        onChange={(e) => setForm((f) => ({ ...f, [field.key]: e.target.value }))}
                        placeholder={field.placeholder}
                        className={`w-full bg-white/[0.04] border ${(errors as any)[field.key] ? 'border-red-500/40' : 'border-white/10'} text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/40 focus:bg-white/[0.06] transition-all`}
                      />
                      {(errors as any)[field.key] && <p className="text-red-400 text-xs mt-1">{(errors as any)[field.key]}</p>}
                    </div>
                  ))}
                  <div className="sm:col-span-2">
                    <label className="block text-slate-400 text-xs font-medium mb-1.5">Additional Message (optional)</label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      placeholder="Tell us more about your business or any specific questions..."
                      className="w-full bg-white/[0.04] border border-white/10 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/40 focus:bg-white/[0.06] transition-all resize-none"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="mt-6 w-full py-4 bg-gradient-to-r from-cyan-500 to-sky-600 text-white font-semibold rounded-xl hover:from-cyan-400 hover:to-sky-500 transition-all shadow-xl shadow-cyan-500/20 flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {loading ? <Loader2 size={18} className="animate-spin" /> : <><CheckCircle size={18} /> Submit Proposal</>}
                </button>
              </form>
            )}

            {/* Navigation */}
            {step < 5 && (
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5">
                <button
                  onClick={() => setStep(step - 1)}
                  disabled={step === 0}
                  className="flex items-center gap-2 px-5 py-2.5 bg-white/[0.04] border border-white/8 text-slate-300 text-sm rounded-xl hover:bg-white/[0.08] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ArrowLeft size={15} /> Back
                </button>
                <button
                  onClick={handleNext}
                  disabled={!validateStep()}
                  className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-sky-600 text-white text-sm font-semibold rounded-xl hover:from-cyan-400 hover:to-sky-500 transition-all shadow-lg shadow-cyan-500/20 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Continue <ArrowRight size={15} />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
