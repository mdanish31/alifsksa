import { ArrowRight, Target, Eye, Heart, Award, Users, Globe } from 'lucide-react';
import { whatsappUrl } from '../data/content';

interface AboutProps {
  onNavigate: (page: string) => void;
}

export default function About({ onNavigate }: AboutProps) {
  return (
    <div className="bg-[#060d1a] text-white pt-16">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#040b17] to-[#060d1a]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">About Alifs</span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-black mb-6">Your Trusted Gateway to<br />Saudi Business Success</h1>
          <p className="text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Alifs is a premier private business setup consultancy dedicated to helping foreign investors, GCC nationals, and global entrepreneurs establish and grow their businesses in the Kingdom of Saudi Arabia.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">Our Story</span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-black mb-6">Built for the New Era of Saudi Business</h2>
              <p className="text-slate-400 leading-relaxed mb-5">
                Saudi Arabia's Vision 2030 has opened extraordinary doors for global investors. Yet navigating the Kingdom's regulatory landscape — from MISA licensing to commercial registration, ZATCA compliance to GOSI enrollment — remains a complex undertaking for those unfamiliar with local frameworks.
              </p>
              <p className="text-slate-400 leading-relaxed mb-5">
                Alifs was founded with a singular mission: to eliminate those barriers. Our team of experienced Saudi-based consultants, legal experts, and business advisors brings deep local knowledge combined with international business acumen.
              </p>
              <p className="text-slate-400 leading-relaxed">
                We've guided hundreds of companies from over 35 nationalities through their Saudi market entry — from initial strategy through to full operational setup — delivering results with speed, accuracy, and transparency.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-5">
              {[
                { icon: Target, title: 'Our Mission', desc: 'To make Saudi Arabia accessible for every serious investor by delivering expert, end-to-end business formation support.' },
                { icon: Eye, title: 'Our Vision', desc: "To be Saudi Arabia's most trusted and technology-forward business setup platform serving global entrepreneurs." },
                { icon: Heart, title: 'Our Values', desc: 'Integrity, transparency, speed, and client-centricity in every interaction and every engagement.' },
                { icon: Award, title: 'Our Promise', desc: 'Accurate guidance, clear timelines, and dedicated support from your first inquiry to your first operational day.' },
              ].map((item) => (
                <div key={item.title} className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/15 transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-3">
                    <item.icon size={18} className="text-cyan-400" />
                  </div>
                  <h3 className="font-bold text-white mb-2 text-sm">{item.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-[#040b17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">Our Expertise</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black">Specialists in Saudi Market Entry</h2>
            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">Our multidisciplinary team brings together decades of combined experience across Saudi regulatory, legal, and business domains.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { area: 'Regulatory & Compliance', expertise: 'MISA, MoC, ZATCA, GOSI', icon: Award, desc: 'Deep expertise in Saudi government regulatory requirements, approval processes, and compliance frameworks.' },
              { area: 'Corporate Legal', expertise: 'Company Law, Contracts', icon: Users, desc: 'Drafting Articles of Association, shareholder agreements, and corporate governance documentation.' },
              { area: 'Tax & Finance', expertise: 'VAT, Zakat, Accounting', icon: Globe, desc: 'Saudi VAT registration, Zakat computation, financial statement preparation, and audit support.' },
            ].map((item) => (
              <div key={item.area} className="p-8 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/20 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-5">
                  <item.icon size={22} className="text-cyan-400" />
                </div>
                <h3 className="font-bold text-white mb-1">{item.area}</h3>
                <div className="text-xs text-cyan-400 mb-3">{item.expertise}</div>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">The Alifs Difference</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black">Why Businesses Choose Alifs</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { num: '01', title: 'Saudi-Based Team', desc: 'Our consultants operate directly from Saudi Arabia, with on-ground access to government authorities and banks.' },
              { num: '02', title: 'End-to-End Support', desc: 'From pre-incorporation strategy to post-registration compliance — we never hand you off mid-process.' },
              { num: '03', title: 'Transparent Pricing', desc: 'No hidden fees. Clear scope, fixed timelines, and itemized pricing before engagement.' },
              { num: '04', title: 'Technology-Enabled', desc: 'AI-powered advisory tools, digital document management, and real-time status updates throughout.' },
            ].map((item) => (
              <div key={item.num} className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/15 transition-all duration-300">
                <div className="text-4xl font-black text-cyan-500/20 mb-4">{item.num}</div>
                <h3 className="font-bold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#040b17]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-black mb-5">Let's Build Your Saudi Business Together</h2>
          <p className="text-slate-400 text-lg mb-10">Schedule a free consultation and discover how Alifs can accelerate your Saudi market entry.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => { onNavigate('get-started'); window.scrollTo({ top: 0 }); }}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-sky-600 text-white font-semibold rounded-xl hover:from-cyan-400 hover:to-sky-500 transition-all duration-300 shadow-xl shadow-cyan-500/20 flex items-center gap-2"
            >
              Get Started <ArrowRight size={18} />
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
