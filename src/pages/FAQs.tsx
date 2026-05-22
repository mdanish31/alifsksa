import { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { faqs, whatsappUrl } from '../data/content';

const extraFaqs = [
  {
    question: 'What is the difference between a branch and a subsidiary in Saudi Arabia?',
    answer: 'A branch office is a legal extension of the parent foreign company — the parent is directly liable for all branch obligations. A subsidiary is a separate legal entity (typically an LLC) incorporated in Saudi Arabia, providing liability protection to the parent. Subsidiaries can have a different name and shareholders, while branches must operate under the parent company\'s name.',
  },
  {
    question: 'Is a physical office required to register a company in Saudi Arabia?',
    answer: 'Yes, a registered business address is required for company registration in Saudi Arabia. Alifs provides virtual office solutions that fulfill this requirement in major Saudi cities including Riyadh, Jeddah, and Dammam — allowing you to register your company without committing to a long-term office lease.',
  },
  {
    question: 'What is Nitaqat and how does it affect my business?',
    answer: 'Nitaqat (Saudization) is a system requiring private sector companies to employ a minimum percentage of Saudi nationals. The quota varies by industry and company size, categorizing businesses into Platinum, Green, Yellow, and Red tiers. Meeting Nitaqat requirements is essential for visa issuance and license renewals. Alifs provides guidance on compliance strategies.',
  },
  {
    question: 'Can I run a Saudi company remotely from abroad?',
    answer: 'Yes, it is possible to manage a Saudi company remotely, though on-ground presence or a local manager is often advisable. Alifs can assist with appointing a Saudi general manager and ensuring proper authorization structures via power of attorney. Many administrative tasks are handled through government e-portals accessible internationally.',
  },
  {
    question: 'What are the ongoing annual compliance requirements?',
    answer: 'Annual requirements include: Commercial Registration (CR) renewal, MISA license renewal, Chamber of Commerce membership renewal, ZATCA VAT return filings, GOSI contribution submissions, and financial statement preparation. Alifs offers annual compliance packages to manage all of these on your behalf.',
  },
  {
    question: 'How does Alifs charge for its services?',
    answer: 'Alifs operates on a transparent fixed-fee basis. We provide a clear scope of work and fee proposal before engagement — no hidden charges. Fees vary by service package, company structure, and required government fees. Government fees are charged at cost. Contact us for a customized quote.',
  },
];

const allFaqs = [...faqs, ...extraFaqs];

const faqCategories = [
  { label: 'All', range: [0, allFaqs.length] },
  { label: 'Ownership & Licensing', range: [0, 3] },
  { label: 'Registration & Documents', range: [3, 6] },
  { label: 'Compliance & Operations', range: [6, 10] },
  { label: 'Fees & Process', range: [10, 14] },
];

interface FAQsProps {
  onNavigate: (page: string) => void;
}

export default function FAQs({ onNavigate }: FAQsProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState('All');

  const displayed = activeCategory === 'All'
    ? allFaqs
    : allFaqs.slice(
        faqCategories.find((c) => c.label === activeCategory)?.range[0] ?? 0,
        faqCategories.find((c) => c.label === activeCategory)?.range[1] ?? allFaqs.length
      );

  return (
    <div className="bg-[#060d1a] text-white pt-16">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#040b17] to-[#060d1a]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">FAQs</span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-black mb-6">Frequently Asked Questions</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Everything you need to know about starting and operating a business in Saudi Arabia. Can't find your answer? Contact our team.
          </p>
        </div>
      </section>

      <section className="py-16 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-hide">
            {faqCategories.map((cat) => (
              <button
                key={cat.label}
                onClick={() => setActiveCategory(cat.label)}
                className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat.label
                    ? 'bg-cyan-500/15 border border-cyan-500/30 text-cyan-400'
                    : 'bg-white/[0.03] border border-white/5 text-slate-400 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* FAQ List */}
          <div className="space-y-2">
            {displayed.map((faq, index) => (
              <div key={index} className="rounded-xl border border-white/5 overflow-hidden hover:border-white/8 transition-colors">
                <button
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-white/[0.02] transition-colors"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span className="text-white font-medium pr-4 leading-snug">{faq.question}</span>
                  <ChevronDown
                    size={18}
                    className={`text-cyan-400 flex-shrink-0 transition-transform duration-300 ${openFaq === index ? 'rotate-180' : ''}`}
                  />
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openFaq === index ? 'max-h-96' : 'max-h-0'}`}>
                  <div className="px-5 pb-5">
                    <p className="text-slate-400 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Still have questions? */}
          <div className="mt-16 p-8 rounded-2xl bg-gradient-to-br from-cyan-500/8 to-sky-600/5 border border-cyan-500/15 text-center">
            <h3 className="text-2xl font-black mb-3">Still Have Questions?</h3>
            <p className="text-slate-400 mb-6">Our consultants are available to answer your specific questions and provide a free initial assessment.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => { onNavigate('contact'); window.scrollTo({ top: 0 }); }}
                className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-sky-600 text-white font-semibold rounded-xl hover:from-cyan-400 hover:to-sky-500 transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-2"
              >
                Contact Our Team <ArrowRight size={16} />
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-green-600/15 hover:bg-green-600/25 border border-green-500/20 text-green-400 font-semibold rounded-xl transition-all"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
