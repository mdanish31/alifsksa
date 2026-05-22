import { useState } from 'react';
import { Send, MapPin, Phone, Mail, Loader2, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { whatsappUrl, whatsappNumber } from '../data/content';

export default function Contact() {
  const [form, setForm] = useState({ full_name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [generalError, setGeneralError] = useState('');

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.full_name.trim()) e.full_name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required';
    if (!form.message.trim()) e.message = 'Message is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setGeneralError('');
    try {
      const { error } = await supabase.from('contact_messages').insert([
        {
          full_name: form.full_name,
          email: form.email,
          phone: form.phone,
          message: form.message,
        },
      ]);
      if (error) {
        console.error('Supabase insert error:', error);
        throw error;
      }
      setSubmitted(true);
    } catch (err) {
      setGeneralError('Something went wrong. Please try again or reach us via WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#060d1a] text-white pt-16">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#040b17] to-[#060d1a]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">Contact Us</span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-black mb-6">Let's Start a Conversation</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Whether you have a question about our services, need a quick consultation, or are ready to get started — we're here to help.
          </p>
        </div>
      </section>

      <section className="py-16 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                <h3 className="font-bold text-white mb-5">Get in Touch</h3>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                      <MapPin size={16} className="text-cyan-400" />
                    </div>
                    <div>
                      <div className="text-white text-sm font-semibold mb-1">Office</div>
                      <div className="text-slate-400 text-sm">Riyadh, Kingdom of Saudi Arabia</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                      <Phone size={16} className="text-cyan-400" />
                    </div>
                    <div>
                      <div className="text-white text-sm font-semibold mb-1">Phone / WhatsApp</div>
                      <a href={`tel:${whatsappNumber}`} className="text-slate-400 text-sm hover:text-cyan-400 transition-colors">{whatsappNumber}</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                      <Mail size={16} className="text-cyan-400" />
                    </div>
                    <div>
                      <div className="text-white text-sm font-semibold mb-1">Email</div>
                      <a href="mailto:info@alifs.sa" className="text-slate-400 text-sm hover:text-cyan-400 transition-colors">info@alifs.sa</a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                <h3 className="font-bold text-white mb-3">Working Hours</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Sunday – Thursday</span>
                    <span className="text-white">9:00 AM – 6:00 PM AST</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Friday – Saturday</span>
                    <span className="text-slate-500">Closed</span>
                  </div>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-5 rounded-2xl bg-green-600/10 border border-green-500/20 hover:bg-green-600/15 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-green-400">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">Chat on WhatsApp</div>
                  <div className="text-green-400 text-xs">Fastest response — typically under 1 hour</div>
                </div>
              </a>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/5">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center mx-auto mb-5">
                      <CheckCircle size={28} className="text-cyan-400" />
                    </div>
                    <h3 className="text-2xl font-black mb-3">Message Received!</h3>
                    <p className="text-slate-400 mb-6">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-green-600/15 border border-green-500/20 text-green-400 font-semibold rounded-xl hover:bg-green-600/25 transition-all"
                    >
                      Need Faster? Chat on WhatsApp
                    </a>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h3 className="text-xl font-black mb-2">Send Us a Message</h3>
                    {generalError && (
                      <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">{generalError}</div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="sm:col-span-2">
                        <label className="block text-slate-400 text-xs font-medium mb-1.5">Full Name *</label>
                        <input
                          type="text"
                          value={form.full_name}
                          onChange={(e) => setForm((f) => ({ ...f, full_name: e.target.value }))}
                          placeholder="Your full name"
                          className={`w-full bg-white/[0.04] border ${errors.full_name ? 'border-red-500/40' : 'border-white/10'} text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/40 focus:bg-white/[0.06] transition-all`}
                        />
                        {errors.full_name && <p className="text-red-400 text-xs mt-1">{errors.full_name}</p>}
                      </div>
                      <div>
                        <label className="block text-slate-400 text-xs font-medium mb-1.5">Email Address *</label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                          placeholder="you@company.com"
                          className={`w-full bg-white/[0.04] border ${errors.email ? 'border-red-500/40' : 'border-white/10'} text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/40 focus:bg-white/[0.06] transition-all`}
                        />
                        {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                      </div>
                      <div>
                        <label className="block text-slate-400 text-xs font-medium mb-1.5">Phone Number</label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                          placeholder="+1 234 567 8900"
                          className="w-full bg-white/[0.04] border border-white/10 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/40 focus:bg-white/[0.06] transition-all"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-slate-400 text-xs font-medium mb-1.5">Message *</label>
                        <textarea
                          rows={5}
                          value={form.message}
                          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                          placeholder="Tell us about your business setup requirements or any questions you have..."
                          className={`w-full bg-white/[0.04] border ${errors.message ? 'border-red-500/40' : 'border-white/10'} text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/40 focus:bg-white/[0.06] transition-all resize-none`}
                        />
                        {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 bg-gradient-to-r from-cyan-500 to-sky-600 text-white font-semibold rounded-xl hover:from-cyan-400 hover:to-sky-500 transition-all shadow-xl shadow-cyan-500/20 flex items-center justify-center gap-2 disabled:opacity-60"
                    >
                      {loading ? <Loader2 size={18} className="animate-spin" /> : <><Send size={16} /> Send Message</>}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
