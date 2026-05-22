import { Building2, FileCheck, ScrollText, Landmark, Receipt, Users, CreditCard, MapPin, ShieldCheck, BarChart3, Globe, Briefcase, ArrowRight, CheckCircle } from 'lucide-react';
import { services, whatsappUrl } from '../data/content';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Building2, FileCheck, ScrollText, Landmark, Receipt, Users, CreditCard, MapPin,
  ShieldCheck, BarChart3, Globe, Passport: Briefcase,
};

const serviceDetails: Record<string, string[]> = {
  'company-formation': ['Entity type selection (LLC, Branch, Subsidiary)', 'Shareholder structure and Articles of Association', 'Notarization and commercial registration', 'End-to-end coordination with MoC'],
  'misa-license': ['Foreign investment license application', 'Business plan preparation assistance', 'MISA approval coordination', 'License amendments and upgrades'],
  'commercial-registration': ['CR application and submission', 'Name reservation and approval', 'CR certificate issuance', 'CR renewal and amendments'],
  'chamber': ['Chamber membership registration', 'Certificate of membership issuance', 'Annual renewal management', 'Trade certificate support'],
  'zatca-vat': ['VAT registration with ZATCA', 'Monthly/quarterly VAT return filing', 'Withholding tax compliance', 'E-invoicing (FATOORAH) setup'],
  'gosi-hr': ['GOSI employer registration', 'Employee enrollment and contribution setup', 'Nitaqat/Saudization compliance', 'Labor law advisory'],
  'bank-account': ['Bank selection and relationship setup', 'KYC documentation preparation', 'Account opening coordination', 'Online banking setup support'],
  'office-setup': ['Physical office sourcing in KSA cities', 'Virtual office solutions', 'Registered address services', 'Shared workspace arrangements'],
  'visa-iqama': ['Business visa application support', 'Work permit (Iqama) processing', 'Dependent visa assistance', 'Iqama renewal and transfer'],
  'compliance': ['CR and license annual renewal', 'Regulatory calendar management', 'Government correspondence handling', 'Compliance audit support'],
  'accounting': ['Monthly bookkeeping services', 'Financial statement preparation', 'Payroll processing', 'Audit facilitation'],
  'government-portals': ['Absher business portal setup', 'Muqeem platform support', 'Etimad platform navigation', 'MoL and Qiwa portal assistance'],
};

interface ServicesProps {
  onNavigate: (page: string) => void;
}

export default function Services({ onNavigate }: ServicesProps) {
  return (
    <div className="bg-[#060d1a] text-white pt-16">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#040b17] to-[#060d1a]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">Our Services</span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-black mb-6">Complete Business Setup Solutions for Saudi Arabia</h1>
          <p className="text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
            From company incorporation to ongoing compliance, Alifs delivers the full spectrum of services needed to launch and operate your business in the Kingdom.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = iconMap[service.icon] || Building2;
              const details = serviceDetails[service.id] || [];
              return (
                <div key={service.id} className="group p-7 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/20 hover:bg-white/[0.05] transition-all duration-300">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-500/20 transition-colors">
                      <Icon size={22} className="text-cyan-400" />
                    </div>
                    <h3 className="font-bold text-white">{service.title}</h3>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed mb-5">{service.description}</p>
                  {details.length > 0 && (
                    <ul className="space-y-2">
                      {details.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <CheckCircle size={13} className="text-cyan-400 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-500 text-xs">{d}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-20 bg-[#040b17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">Service Packages</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black">Choose Your Setup Package</h2>
            <p className="mt-4 text-slate-400">Flexible packages designed for every stage of your Saudi business journey.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Starter',
                desc: 'Perfect for initial market entry and registration.',
                includes: ['MISA License Support', 'Commercial Registration', 'Chamber of Commerce', 'CR Renewal (Year 1)'],
                cta: 'Get Quote',
                highlight: false,
              },
              {
                name: 'Business',
                desc: 'The complete setup package for new businesses.',
                includes: ['Everything in Starter', 'ZATCA / VAT Registration', 'GOSI Setup', 'Bank Account Assistance', 'Virtual Office (3 months)', 'Visa Support (2 employees)'],
                cta: 'Most Popular',
                highlight: true,
              },
              {
                name: 'Enterprise',
                desc: 'Full-service setup for complex operations.',
                includes: ['Everything in Business', 'Full HR & Payroll Setup', 'Physical Office Sourcing', 'Unlimited Visa Processing', 'Ongoing Compliance (1 Year)', 'Dedicated Account Manager'],
                cta: 'Contact Us',
                highlight: false,
              },
            ].map((pkg) => (
              <div key={pkg.name} className={`relative p-8 rounded-2xl border transition-all duration-300 ${
                pkg.highlight
                  ? 'bg-gradient-to-b from-cyan-500/10 to-sky-600/5 border-cyan-500/30 shadow-xl shadow-cyan-500/10'
                  : 'bg-white/[0.03] border-white/5 hover:border-cyan-500/15'
              }`}>
                {pkg.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-cyan-500 to-sky-600 text-white text-xs font-bold rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-black text-white mb-2">{pkg.name}</h3>
                <p className="text-slate-400 text-sm mb-6">{pkg.desc}</p>
                <ul className="space-y-3 mb-8">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle size={14} className="text-cyan-400 flex-shrink-0" />
                      <span className="text-slate-300 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => { onNavigate('get-started'); window.scrollTo({ top: 0 }); }}
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    pkg.highlight
                      ? 'bg-gradient-to-r from-cyan-500 to-sky-600 text-white hover:from-cyan-400 hover:to-sky-500 shadow-lg shadow-cyan-500/20'
                      : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
                  }`}
                >
                  {pkg.cta === 'Most Popular' ? 'Get Started' : pkg.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-black mb-5">Not Sure Which Services You Need?</h2>
          <p className="text-slate-400 text-lg mb-10">Our consultants will assess your requirements and recommend the right combination of services for your specific situation.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => { onNavigate('get-started'); window.scrollTo({ top: 0 }); }}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-sky-600 text-white font-semibold rounded-xl hover:from-cyan-400 hover:to-sky-500 transition-all duration-300 shadow-xl shadow-cyan-500/20 flex items-center gap-2"
            >
              Start Free Consultation <ArrowRight size={18} />
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-green-600/20 hover:bg-green-600/30 border border-green-500/30 text-green-400 font-semibold rounded-xl transition-all duration-300"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
