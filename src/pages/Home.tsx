import { ArrowRight, CheckCircle, Building2, FileCheck, ScrollText, Landmark, Receipt, Users, CreditCard, MapPin, ShieldCheck, BarChart3, Globe, Cpu, Package, Briefcase, Factory, Building, ShoppingCart, UtensilsCrossed, Heart, GraduationCap, Truck, Hotel, Tv, ChevronDown, Star, TrendingUp, Zap } from 'lucide-react';
import { services, processSteps, industries, faqs, whatsappUrl } from '../data/content';
import { useState } from 'react';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Building2, FileCheck, ScrollText, Landmark, Receipt, Users, CreditCard, MapPin,
  ShieldCheck, BarChart3, Globe, Cpu, Package, Briefcase, Factory, Building,
  ShoppingCart, UtensilsCrossed, Heart, GraduationCap, Truck, Hotel, Tv,
  Passport: Briefcase,
};

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNavigate = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#060d1a] text-white">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#040b17] via-[#060d1a] to-[#060d1a]" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-cyan-500/5 rounded-full blur-[120px]" />
          <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-sky-600/5 rounded-full blur-[100px]" />
          {/* Grid */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'linear-gradient(rgba(100,200,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(100,200,255,1) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-8">
              <Zap size={14} />
              <span>Saudi Arabia's Premier Business Setup Consultancy</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.08] mb-6">
              Start Your Business<br />
              in <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-500">Saudi Arabia</span><br />
              with Confidence
            </h1>
            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Alifs simplifies company formation, MISA licensing, and business compliance in KSA — so you can focus on growth, not paperwork.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => handleNavigate('get-started')}
                className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-sky-600 text-white font-semibold rounded-xl hover:from-cyan-400 hover:to-sky-500 transition-all duration-300 shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 flex items-center gap-2"
              >
                Get Started Free
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-4 bg-green-600/20 hover:bg-green-600/30 border border-green-500/30 text-green-400 font-semibold rounded-xl transition-all duration-300 flex items-center gap-2 hover:-translate-y-0.5"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chat on WhatsApp
              </a>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[
                { value: '500+', label: 'Companies Registered' },
                { value: '35+', label: 'Nationalities Served' },
                { value: '3–6 Wks', label: 'Average Setup Time' },
                { value: '100%', label: 'Foreign Ownership' },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-4 rounded-xl bg-white/[0.03] border border-white/5">
                  <div className="text-2xl sm:text-3xl font-black text-cyan-400">{stat.value}</div>
                  <div className="text-xs sm:text-sm text-slate-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown size={24} className="text-slate-600" />
        </div>
      </section>

      {/* Why Saudi Arabia */}
      <section className="py-24 bg-[#040b17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">Why Invest in KSA</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black">The World's Most Exciting Business Destination</h2>
            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">Saudi Arabia's Vision 2030 is transforming the Kingdom into a global investment hub with unprecedented opportunities.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: TrendingUp, title: 'Vision 2030', desc: 'SAR 3 trillion National Investment Plan driving economic diversification across sectors.' },
              { icon: Building2, title: '100% Foreign Ownership', desc: 'Own your business fully without a local sponsor in most approved sectors.' },
              { icon: Globe, title: "World's 18th Largest Economy", desc: 'Access a market of 35M+ consumers and a strategic gateway to MENA, Africa, and Asia.' },
              { icon: Zap, title: 'Zero Personal Income Tax', desc: 'No personal income tax for individuals, making it attractive for investors and executives.' },
              { icon: ShieldCheck, title: 'Pro-Business Reforms', desc: 'Streamlined business regulations, e-government services, and investor protection frameworks.' },
              { icon: MapPin, title: 'Strategic Location', desc: 'Hub connecting three continents with world-class logistics, ports, and airports.' },
            ].map((item) => (
              <div key={item.title} className="group p-6 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/20 hover:bg-white/[0.05] transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4 group-hover:bg-cyan-500/15 transition-colors">
                  <item.icon size={22} className="text-cyan-400" />
                </div>
                <h3 className="font-bold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">What We Do</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black">End-to-End Business Setup Services</h2>
            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">From initial registration to ongoing compliance — Alifs handles every step of your Saudi business journey.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {services.slice(0, 8).map((service) => {
              const Icon = iconMap[service.icon] || Building2;
              return (
                <div key={service.id} className="group p-5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/20 hover:bg-white/[0.05] transition-all duration-300 cursor-pointer"
                  onClick={() => handleNavigate('services')}>
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center mb-3 group-hover:bg-cyan-500/20 transition-colors">
                    <Icon size={18} className="text-cyan-400" />
                  </div>
                  <h3 className="font-semibold text-white text-sm mb-1">{service.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-10">
            <button
              onClick={() => handleNavigate('services')}
              className="px-6 py-3 border border-cyan-500/30 text-cyan-400 text-sm font-semibold rounded-xl hover:bg-cyan-500/10 transition-all duration-200"
            >
              View All Services
              <ArrowRight size={16} className="inline ml-2" />
            </button>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-[#040b17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">Our Process</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black">Company Formation in 6 Steps</h2>
            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">A streamlined, transparent process designed to get your business operational as fast as possible.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((step, index) => (
              <div key={step.step} className="relative p-6 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/15 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-sky-600/20 border border-cyan-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-cyan-400 font-black text-lg">{step.step}</span>
                  </div>
                  <div>
                    <div className="inline-block px-2 py-0.5 bg-cyan-500/10 text-cyan-400 text-xs rounded-full mb-2">{step.duration}</div>
                    <h3 className="font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-6 -right-3 z-10">
                    <ArrowRight size={16} className="text-cyan-500/30" />
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button onClick={() => handleNavigate('process')} className="px-6 py-3 border border-cyan-500/30 text-cyan-400 text-sm font-semibold rounded-xl hover:bg-cyan-500/10 transition-all duration-200">
              Learn More About Our Process <ArrowRight size={16} className="inline ml-2" />
            </button>
          </div>
        </div>
      </section>

      {/* AI Advisor CTA */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-cyan-500/10 via-sky-600/5 to-[#060d1a] border border-cyan-500/15 overflow-hidden p-10 lg:p-16">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[80px]" />
            <div className="relative flex flex-col lg:flex-row items-center gap-10">
              <div className="flex-1 text-center lg:text-left">
                <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">AI-Powered</span>
                <h2 className="mt-3 text-3xl sm:text-4xl font-black mb-5">Meet the Alifs AI Business Advisor</h2>
                <p className="text-slate-400 leading-relaxed mb-8 max-w-lg">
                  Get instant answers to your Saudi company setup questions. Our AI advisor guides you through licensing requirements, structures, timelines, and costs — available 24/7.
                </p>
                <button
                  onClick={() => handleNavigate('ai-advisor')}
                  className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-sky-600 text-white font-semibold rounded-xl hover:from-cyan-400 hover:to-sky-500 transition-all duration-300 shadow-xl shadow-cyan-500/20 inline-flex items-center gap-2"
                >
                  Try AI Advisor
                  <ArrowRight size={18} />
                </button>
              </div>
              <div className="flex-shrink-0 w-full lg:w-96">
                <div className="bg-[#040b17]/80 backdrop-blur-sm rounded-2xl border border-white/10 p-5 space-y-3">
                  {[
                    { q: 'Can I own 100% of my Saudi company?', a: 'Yes! Saudi Arabia allows full foreign ownership in most sectors under MISA regulations...' },
                    { q: 'How long does registration take?', a: 'Typically 3–6 weeks. With Alifs handling the process, we aim for the fastest timeline...' },
                  ].map((item, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-end">
                        <div className="bg-cyan-500/20 text-cyan-300 text-xs px-3 py-2 rounded-xl rounded-tr-sm max-w-[80%]">{item.q}</div>
                      </div>
                      <div className="flex">
                        <div className="bg-white/5 text-slate-300 text-xs px-3 py-2 rounded-xl rounded-tl-sm max-w-[85%]">{item.a}</div>
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center gap-2 pt-2">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                    <span className="text-xs text-slate-500">Alifs AI is typing...</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-24 bg-[#040b17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">Industries</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black">Sectors We Support</h2>
            <p className="mt-4 text-slate-400">We specialize in setting up businesses across a wide range of industries in Saudi Arabia.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {industries.map((industry) => {
              const Icon = iconMap[industry.icon] || Briefcase;
              return (
                <div key={industry.name} className="group p-4 rounded-xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/20 hover:bg-white/[0.05] transition-all duration-300 text-center cursor-default">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-cyan-500/20 transition-colors">
                    <Icon size={18} className="text-cyan-400" />
                  </div>
                  <span className="text-slate-300 text-xs font-medium leading-tight">{industry.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">Why Alifs</span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-black mb-5">Everything You Need to Launch Successfully</h2>
              <p className="text-slate-400 leading-relaxed mb-8">
                We provide a comprehensive, hands-on approach to business setup in Saudi Arabia — from pre-incorporation strategy to post-registration compliance and growth support.
              </p>
              <div className="space-y-3">
                {[
                  '100% foreign ownership guidance across eligible sectors',
                  'MISA investment license application and follow-up',
                  'Full commercial and chamber registration',
                  'VAT / ZATCA registration and ongoing tax compliance',
                  'GOSI, Saudization (Nitaqat), and HR setup',
                  'Business bank account facilitation',
                  'Office and virtual office solutions across KSA',
                  'Visa, work permit, and Iqama processing',
                ].map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <CheckCircle size={16} className="text-cyan-400 flex-shrink-0" />
                    <span className="text-slate-300 text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => handleNavigate('get-started')}
                className="mt-8 px-8 py-4 bg-gradient-to-r from-cyan-500 to-sky-600 text-white font-semibold rounded-xl hover:from-cyan-400 hover:to-sky-500 transition-all duration-300 shadow-xl shadow-cyan-500/20 inline-flex items-center gap-2"
              >
                Start Your Setup
                <ArrowRight size={18} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-5">
              {[
                { value: '3–6', unit: 'Weeks', desc: 'Average company formation timeline' },
                { value: '12+', unit: 'Services', desc: 'Comprehensive business setup solutions' },
                { value: '35+', unit: 'Nations', desc: 'Investor nationalities we serve' },
                { value: '5★', unit: 'Rated', desc: 'Client satisfaction across all engagements' },
              ].map((card) => (
                <div key={card.desc} className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 text-center">
                  <div className="text-3xl font-black text-cyan-400">{card.value}</div>
                  <div className="text-sm font-bold text-white mt-0.5">{card.unit}</div>
                  <div className="text-xs text-slate-500 mt-2 leading-snug">{card.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[#040b17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">Testimonials</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black">Trusted by Investors Worldwide</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Ahmad Al-Rashidi', role: 'CEO, TechFlow UAE', text: 'Alifs made our Saudi expansion seamless. They handled our MISA license and company registration in under 4 weeks. Highly professional team.', stars: 5 },
              { name: 'Sarah Müller', role: 'COO, Berlin Consulting Group', text: 'Navigating Saudi regulations seemed daunting. Alifs guided us step by step and we had our LLC fully operational within 5 weeks of engagement.', stars: 5 },
              { name: 'David Chen', role: 'Founder, SingTech Solutions', text: 'The AI advisor was a great starting point, and the follow-up from the Alifs team was exceptional. Our bank account was opened faster than expected.', stars: 5 },
            ].map((testimonial) => (
              <div key={testimonial.name} className="p-6 rounded-2xl bg-white/[0.03] border border-white/5">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.stars }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" className="text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-5">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500/30 to-sky-600/30 border border-cyan-500/20 flex items-center justify-center">
                    <span className="text-cyan-400 font-bold text-sm">{testimonial.name[0]}</span>
                  </div>
                  <div>
                    <div className="text-white text-sm font-semibold">{testimonial.name}</div>
                    <div className="text-slate-500 text-xs">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">FAQs</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.slice(0, 4).map((faq, index) => (
              <div key={index} className="border border-white/5 rounded-xl overflow-hidden">
                <button
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-white/[0.02] transition-colors"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span className="text-white font-medium text-sm pr-4">{faq.question}</span>
                  <ChevronDown size={18} className={`text-cyan-400 flex-shrink-0 transition-transform duration-200 ${openFaq === index ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === index && (
                  <div className="px-5 pb-5">
                    <p className="text-slate-400 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button onClick={() => handleNavigate('faqs')} className="px-6 py-3 border border-cyan-500/30 text-cyan-400 text-sm font-semibold rounded-xl hover:bg-cyan-500/10 transition-all duration-200">
              View All FAQs <ArrowRight size={16} className="inline ml-2" />
            </button>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 bg-[#040b17]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-black mb-5">Ready to Launch Your Business in Saudi Arabia?</h2>
          <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
            Book a free consultation with our experts today. We'll assess your requirements and chart a clear path to business registration in KSA.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => handleNavigate('get-started')}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-sky-600 text-white font-semibold rounded-xl hover:from-cyan-400 hover:to-sky-500 transition-all duration-300 shadow-xl shadow-cyan-500/20 flex items-center gap-2"
            >
              Start Your Proposal
              <ArrowRight size={18} />
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-green-600/20 hover:bg-green-600/30 border border-green-500/30 text-green-400 font-semibold rounded-xl transition-all duration-300 flex items-center gap-2"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
