import { ArrowRight, CheckCircle, Globe, TrendingUp, Building2, Zap, Shield, Users } from 'lucide-react';
import { whatsappUrl } from '../data/content';

interface BusinessSetupProps {
  onNavigate: (page: string) => void;
}

export default function BusinessSetup({ onNavigate }: BusinessSetupProps) {
  return (
    <div className="bg-[#060d1a] text-white pt-16">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#040b17] to-[#060d1a]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">Business Setup in Saudi Arabia</span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-black mb-6">Your Complete Guide to Establishing a Business in the Kingdom</h1>
          <p className="text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Saudi Arabia has transformed into one of the world's most dynamic business environments. Discover what it takes to establish, register, and operate your business in the Kingdom of Saudi Arabia.
          </p>
        </div>
      </section>

      {/* KSA Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">The Opportunity</span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-black mb-5">Why Saudi Arabia Stands Apart</h2>
              <p className="text-slate-400 leading-relaxed mb-5">
                Saudi Arabia is the largest economy in the Middle East and among the top 20 globally. Powered by Vision 2030 — the Kingdom's ambitious economic transformation plan — Saudi Arabia is diversifying beyond oil into technology, tourism, entertainment, logistics, and advanced manufacturing.
              </p>
              <p className="text-slate-400 leading-relaxed mb-5">
                Foreign investment regulations have been dramatically liberalized. In most sectors, foreign investors can now own 100% of their Saudi entity without requiring a local partner or sponsor — a historic shift that has unlocked unprecedented market access for global entrepreneurs.
              </p>
              <p className="text-slate-400 leading-relaxed">
                With zero personal income tax, a strategic location connecting three continents, and a young, tech-savvy consumer base of 35 million, Saudi Arabia represents one of the most compelling emerging market opportunities of this decade.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: TrendingUp, label: 'GDP (2024)', value: 'USD 1.1T+', desc: '18th largest economy globally' },
                { icon: Users, label: 'Population', value: '35M+', desc: '70% under 35 years old' },
                { icon: Globe, label: 'FDI Inflow', value: 'SAR 100B+', desc: 'Annual foreign investment target' },
                { icon: Building2, label: 'New Licenses', value: '150,000+', desc: 'Businesses registered annually' },
                { icon: Zap, label: 'Ease of Business', value: 'Top 30', desc: 'World Bank rankings' },
                { icon: Shield, label: 'Tax Regime', value: 'Zero', desc: 'Personal income tax rate' },
              ].map((stat) => (
                <div key={stat.label} className="p-5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/15 transition-all duration-300">
                  <stat.icon size={18} className="text-cyan-400 mb-2" />
                  <div className="text-2xl font-black text-white">{stat.value}</div>
                  <div className="text-xs text-cyan-400 font-semibold mt-0.5">{stat.label}</div>
                  <div className="text-xs text-slate-500 mt-1">{stat.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ownership Types */}
      <section className="py-20 bg-[#040b17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">Investor Categories</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black">Who Can Set Up a Business in Saudi Arabia?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Foreign Individuals',
                desc: 'Non-Saudi, non-GCC nationals can establish and fully own a company in most sectors with a MISA foreign investment license.',
                badge: 'MISA License Required',
                items: ['LLC, Branch, or Subsidiary', '100% ownership in eligible sectors', 'MISA license prerequisite'],
              },
              {
                title: 'Foreign Companies',
                desc: 'International companies can establish a branch, subsidiary, or representative office to extend their operations into Saudi Arabia.',
                badge: 'MISA License Required',
                items: ['Branch or Subsidiary structure', 'Parent company documentation required', 'Multiple sector approvals available'],
              },
              {
                title: 'GCC Nationals',
                desc: 'Citizens of Gulf Cooperation Council countries (UAE, Kuwait, Bahrain, Oman, Qatar) enjoy simplified registration similar to Saudi nationals.',
                badge: 'Simplified Process',
                items: ['No MISA license needed', 'Register through MoC directly', 'National ID sufficient'],
              },
              {
                title: 'Saudi Residents',
                desc: 'Foreign nationals residing in Saudi Arabia on valid Iqama can establish businesses under specific conditions and residency categories.',
                badge: 'Iqama-Based',
                items: ['Premium residency categories available', 'Standard Iqama with employer NOC', 'Sector restrictions may apply'],
              },
            ].map((cat) => (
              <div key={cat.title} className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/15 transition-all duration-300">
                <span className="inline-block px-2 py-0.5 bg-cyan-500/10 text-cyan-400 text-xs rounded-full mb-4">{cat.badge}</span>
                <h3 className="font-black text-white mb-3">{cat.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{cat.desc}</p>
                <ul className="space-y-2">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle size={12} className="text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-500 text-xs">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Regulatory Bodies */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">Regulatory Landscape</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black">Key Government Authorities</h2>
            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">Understanding which authority governs each aspect of your business is essential for smooth operations in Saudi Arabia.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'MISA', fullName: 'Ministry of Investment of Saudi Arabia', role: 'Issues foreign investment licenses; primary gateway for foreign investors establishing businesses in the Kingdom.' },
              { name: 'MoC', fullName: 'Ministry of Commerce', role: 'Commercial Registration (CR) issuance; company name approval; business license management.' },
              { name: 'ZATCA', fullName: 'Zakat, Tax and Customs Authority', role: 'VAT registration and filing; Zakat assessment; e-invoicing (FATOORAH) compliance.' },
              { name: 'GOSI', fullName: 'General Organization for Social Insurance', role: 'Employee social insurance registration; Saudization (Nitaqat) compliance monitoring.' },
              { name: 'MoL', fullName: 'Ministry of Human Resources', role: 'Work permit issuance; labor law compliance; Qiwa platform for workforce management.' },
              { name: 'MoI', fullName: 'Ministry of Interior (Jawazat)', role: 'Iqama (residency permit) issuance and renewal; Muqeem platform for workforce status.' },
            ].map((body) => (
              <div key={body.name} className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/15 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4">
                  <span className="text-cyan-400 font-black text-xs">{body.name}</span>
                </div>
                <h3 className="font-bold text-white mb-1">{body.name}</h3>
                <div className="text-cyan-400 text-xs mb-3">{body.fullName}</div>
                <p className="text-slate-400 text-sm leading-relaxed">{body.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#040b17]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-black mb-5">Start Your Saudi Business Journey</h2>
          <p className="text-slate-400 text-lg mb-10">Let Alifs handle the complexity while you focus on building your business in the Kingdom.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => { onNavigate('get-started'); window.scrollTo({ top: 0 }); }}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-sky-600 text-white font-semibold rounded-xl hover:from-cyan-400 hover:to-sky-500 transition-all duration-300 shadow-xl shadow-cyan-500/20 flex items-center gap-2"
            >
              Get Started <ArrowRight size={18} />
            </button>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-green-600/20 hover:bg-green-600/30 border border-green-500/30 text-green-400 font-semibold rounded-xl transition-all duration-300">
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
