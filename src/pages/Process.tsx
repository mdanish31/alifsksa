import { ArrowRight, CheckCircle, Clock, FileText, Building, CreditCard, Users, Zap } from 'lucide-react';
import { processSteps, whatsappUrl } from '../data/content';

interface ProcessProps {
  onNavigate: (page: string) => void;
}

export default function Process({ onNavigate }: ProcessProps) {
  return (
    <div className="bg-[#060d1a] text-white pt-16">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#040b17] to-[#060d1a]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">Setup Process</span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-black mb-6">Your Roadmap to Business Registration in Saudi Arabia</h1>
          <p className="text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
            A clear, step-by-step breakdown of how Alifs transforms your business idea into a fully registered Saudi entity — typically within 3–6 weeks.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/[0.04] border border-white/5 rounded-full">
              <Clock size={14} className="text-cyan-400" />
              <span className="text-slate-300 text-sm">3–6 Week Average Timeline</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/[0.04] border border-white/5 rounded-full">
              <CheckCircle size={14} className="text-cyan-400" />
              <span className="text-slate-300 text-sm">Fully Managed Process</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/[0.04] border border-white/5 rounded-full">
              <Zap size={14} className="text-cyan-400" />
              <span className="text-slate-300 text-sm">100% Digital Updates</span>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/30 via-cyan-500/10 to-transparent" />
            <div className="space-y-10">
              {processSteps.map((step, index) => (
                <div key={step.step} className={`relative flex ${index % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'} items-center gap-8`}>
                  {/* Content */}
                  <div className={`flex-1 ${index % 2 === 0 ? 'sm:text-right sm:pr-8' : 'sm:text-left sm:pl-8'} pl-16 sm:pl-0`}>
                    <div className={`inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 text-cyan-400 text-xs rounded-full mb-3 ${index % 2 === 0 ? 'sm:ml-auto' : ''}`}>
                      <Clock size={11} />
                      {step.duration}
                    </div>
                    <h3 className="font-black text-xl text-white mb-3">{step.title}</h3>
                    <p className="text-slate-400 leading-relaxed">{step.description}</p>
                  </div>

                  {/* Step circle */}
                  <div className="absolute left-0 sm:static flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-sky-600/20 border border-cyan-500/30 flex items-center justify-center z-10">
                    <span className="text-cyan-400 font-black text-xl">{step.step}</span>
                  </div>

                  {/* Spacer */}
                  <div className="flex-1 hidden sm:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Document Checklist */}
      <section className="py-20 bg-[#040b17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">Requirements</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black">Documents You'll Typically Need</h2>
            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">The specific requirements vary by investor type and business structure. This is a general overview — Alifs will provide a customized checklist.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: FileText,
                title: 'Identity Documents',
                items: ['Valid passport (all shareholders)', 'National ID (for Saudi/GCC nationals)', 'Residence permit if applicable'],
              },
              {
                icon: Building,
                title: 'Corporate Documents',
                items: ['Board resolution to invest', 'Certificate of incorporation', 'Memorandum of Association', 'Audited financial statements'],
              },
              {
                icon: FileText,
                title: 'Business Documents',
                items: ['Detailed business plan', 'Proposed company name (3 options)', 'Shareholding structure chart', 'Notarized power of attorney'],
              },
              {
                icon: CreditCard,
                title: 'Financial Documents',
                items: ['Bank reference letter', 'Proof of capital availability', 'Source of funds declaration', 'Bank statements (6 months)'],
              },
            ].map((doc) => (
              <div key={doc.title} className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/15 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-4">
                  <doc.icon size={18} className="text-cyan-400" />
                </div>
                <h3 className="font-bold text-white mb-3">{doc.title}</h3>
                <ul className="space-y-2">
                  {doc.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle size={12} className="text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-400 text-xs leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Entity Comparison */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">Entity Types</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black">Choosing the Right Business Structure</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left py-4 px-5 text-slate-400 font-semibold text-sm">Structure</th>
                  <th className="text-left py-4 px-5 text-slate-400 font-semibold text-sm">Best For</th>
                  <th className="text-left py-4 px-5 text-slate-400 font-semibold text-sm">Foreign Ownership</th>
                  <th className="text-left py-4 px-5 text-slate-400 font-semibold text-sm">Liability</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'LLC', best: 'Most businesses, trading, services', ownership: 'Up to 100%', liability: 'Limited to capital' },
                  { name: 'Branch Office', best: 'Foreign companies extending operations', ownership: '100% (parent)', liability: 'Parent company liable' },
                  { name: 'Subsidiary', best: 'Large corporations, ring-fenced entities', ownership: 'Up to 100%', liability: 'Limited' },
                  { name: 'Sole Establishment', best: 'Individual investors, small business', ownership: 'Individual only', liability: 'Unlimited' },
                ].map((row, i) => (
                  <tr key={row.name} className={`border-b border-white/5 hover:bg-white/[0.02] transition-colors ${i % 2 === 0 ? 'bg-white/[0.015]' : ''}`}>
                    <td className="py-4 px-5 font-semibold text-cyan-400">{row.name}</td>
                    <td className="py-4 px-5 text-slate-300 text-sm">{row.best}</td>
                    <td className="py-4 px-5 text-slate-300 text-sm">{row.ownership}</td>
                    <td className="py-4 px-5 text-slate-300 text-sm">{row.liability}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#040b17]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-black mb-5">Ready to Begin Your Saudi Setup?</h2>
          <p className="text-slate-400 text-lg mb-10">Start your proposal and our team will reach out within 24 hours with a tailored setup plan.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => { onNavigate('get-started'); window.scrollTo({ top: 0 }); }}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-sky-600 text-white font-semibold rounded-xl hover:from-cyan-400 hover:to-sky-500 transition-all duration-300 shadow-xl shadow-cyan-500/20 flex items-center gap-2"
            >
              Start Free Proposal <ArrowRight size={18} />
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
