import { ArrowRight, Clock, Tag, BookOpen, TrendingUp, FileText, Globe } from 'lucide-react';
import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';

const articles = [
  {
    id: 1,
    title: 'Complete Guide to MISA Investment License in Saudi Arabia (2024)',
    excerpt: 'Everything foreign investors need to know about obtaining a MISA license — eligibility criteria, required documents, the application process, and common pitfalls to avoid.',
    category: 'Licensing',
    readTime: '8 min read',
    date: 'Nov 2024',
    icon: FileText,
    featured: true,
  },
  {
    id: 2,
    title: 'LLC vs Branch Office: Which Structure is Right for Your Saudi Business?',
    excerpt: "A detailed comparison of the two most popular foreign investor business structures in Saudi Arabia — exploring ownership, liability, tax implications, and setup requirements.",
    category: 'Company Structure',
    readTime: '6 min read',
    date: 'Nov 2024',
    icon: BookOpen,
    featured: true,
  },
  {
    id: 3,
    title: 'Saudi VAT Guide for Foreign-Owned Companies: ZATCA Compliance Explained',
    excerpt: 'Understanding VAT registration thresholds, filing obligations, and ZATCA e-invoicing requirements for businesses operating in the Kingdom of Saudi Arabia.',
    category: 'Tax & Compliance',
    readTime: '7 min read',
    date: 'Oct 2024',
    icon: TrendingUp,
    featured: true,
  },
  {
    id: 4,
    title: "Vision 2030 Sector Opportunities: Where Should Foreign Investors Focus?",
    excerpt: 'An in-depth look at the most promising investment sectors unlocked by Saudi Vision 2030 — from tourism and entertainment to technology, healthcare, and renewable energy.',
    category: 'Investment Insights',
    readTime: '9 min read',
    date: 'Oct 2024',
    icon: Globe,
    featured: false,
  },
  {
    id: 5,
    title: 'Opening a Corporate Bank Account in Saudi Arabia: A Step-by-Step Guide',
    excerpt: 'Navigating the KYC requirements, bank selection, and documentation process for foreign-owned companies seeking to open a corporate bank account in Saudi Arabia.',
    category: 'Banking',
    readTime: '5 min read',
    date: 'Sep 2024',
    icon: BookOpen,
    featured: false,
  },
  {
    id: 6,
    title: 'Saudization (Nitaqat) Requirements: What Employers Need to Know',
    excerpt: "An employer's guide to Saudi Arabia's Nitaqat program — understanding Saudization quotas, compliance tiers, and strategic approaches to workforce nationalization.",
    category: 'HR & Compliance',
    readTime: '7 min read',
    date: 'Sep 2024',
    icon: FileText,
    featured: false,
  },
  {
    id: 7,
    title: 'How to Register a Company in Riyadh: A City-Specific Guide',
    excerpt: "From the municipal license to CR registration, this guide covers the specific procedures, timelines, and office requirements for company setup in Saudi Arabia's capital.",
    category: 'City Guides',
    readTime: '6 min read',
    date: 'Aug 2024',
    icon: BookOpen,
    featured: false,
  },
  {
    id: 8,
    title: 'Understanding Iqama: Work Permits and Residency for Expatriates in KSA',
    excerpt: 'A comprehensive guide to obtaining and renewing Iqama (residency permit) for foreign employees and their dependents working in Saudi Arabia.',
    category: 'Visa & Iqama',
    readTime: '8 min read',
    date: 'Aug 2024',
    icon: Globe,
    featured: false,
  },
];

const categories = ['All', 'Licensing', 'Company Structure', 'Tax & Compliance', 'Investment Insights', 'Banking', 'HR & Compliance', 'City Guides', 'Visa & Iqama'];

export default function Knowledge() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [subLoading, setSubLoading] = useState(false);

  const filtered = activeCategory === 'All' ? articles : articles.filter((a) => a.category === activeCategory);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) return;
    setSubLoading(true);
    try {
      const { error } = await supabase.from('newsletter_subscribers').upsert(
        [{ email }],
        { onConflict: 'email' }
      );
      if (error) {
        console.error('Supabase insert error:', error);
        throw error;
      }
      setSubscribed(true);
    } catch (err) {
      console.error('Newsletter subscription failed:', err);
    } finally {
      setSubLoading(false);
    }
  };

  return (
    <div className="bg-[#060d1a] text-white pt-16">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#040b17] to-[#060d1a]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">Knowledge Center</span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-black mb-6">Insights for Saudi Business Investors</h1>
          <p className="text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
            In-depth guides, regulatory updates, and strategic insights to help you make informed decisions about your Saudi business setup.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-cyan-500/15 border border-cyan-500/30 text-cyan-400'
                    : 'bg-white/[0.03] border border-white/5 text-slate-400 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="py-12 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured */}
          {activeCategory === 'All' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
              {articles.filter((a) => a.featured).map((article, i) => {
                const Icon = article.icon;
                return (
                  <div key={article.id} className={`group rounded-2xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/20 overflow-hidden transition-all duration-300 cursor-pointer ${i === 0 ? 'lg:col-span-2' : ''}`}>
                    <div className={`bg-gradient-to-br from-cyan-500/10 to-sky-600/5 flex items-center justify-center ${i === 0 ? 'h-48' : 'h-32'}`}>
                      <Icon size={i === 0 ? 48 : 32} className="text-cyan-400/40" />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-2 py-0.5 bg-cyan-500/10 text-cyan-400 text-xs rounded-full">{article.category}</span>
                        <span className="text-slate-600 text-xs">{article.readTime}</span>
                        <span className="text-slate-600 text-xs">· {article.date}</span>
                      </div>
                      <h3 className={`font-black text-white mb-2 group-hover:text-cyan-300 transition-colors ${i === 0 ? 'text-xl' : 'text-base'}`}>{article.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{article.excerpt}</p>
                      <div className="mt-4 flex items-center gap-1 text-cyan-400 text-sm font-medium">
                        Read Article <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* All Articles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {(activeCategory === 'All' ? articles.filter((a) => !a.featured) : filtered).map((article) => {
              const Icon = article.icon;
              return (
                <div key={article.id} className="group rounded-xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/20 overflow-hidden transition-all duration-300 cursor-pointer hover:-translate-y-1">
                  <div className="bg-gradient-to-br from-cyan-500/8 to-sky-600/5 h-28 flex items-center justify-center">
                    <Icon size={28} className="text-cyan-400/30" />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-0.5 bg-cyan-500/10 text-cyan-400 text-xs rounded-full">{article.category}</span>
                    </div>
                    <h3 className="font-bold text-white text-sm mb-2 group-hover:text-cyan-300 transition-colors leading-snug">{article.title}</h3>
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">{article.excerpt}</p>
                    <div className="mt-3 flex items-center gap-2 text-slate-500 text-xs">
                      <Clock size={11} />
                      {article.readTime}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-[#040b17]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-black mb-3">Stay Updated on Saudi Business</h2>
          <p className="text-slate-400 mb-8">Get regulatory updates, investment insights, and expert guides delivered to your inbox.</p>
          {subscribed ? (
            <div className="flex items-center justify-center gap-2 text-cyan-400">
              <TrendingUp size={18} />
              <span className="font-semibold">You're subscribed! Welcome to the Alifs community.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 bg-white/[0.04] border border-white/10 text-white placeholder-slate-600 rounded-xl px-5 py-3 text-sm focus:outline-none focus:border-cyan-500/40 focus:bg-white/[0.06] transition-all"
              />
              <button
                type="submit"
                disabled={subLoading}
                className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-sky-600 text-white font-semibold rounded-xl hover:from-cyan-400 hover:to-sky-500 transition-all shadow-lg shadow-cyan-500/20 flex-shrink-0"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
