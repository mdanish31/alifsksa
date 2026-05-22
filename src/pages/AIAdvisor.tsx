import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Zap, ChevronRight, Loader2 } from 'lucide-react';
import { aiFaqs, whatsappUrl } from '../data/content';
import { supabase } from '../lib/supabaseClient';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

// Simple fuzzy match for predefined answers
function findAnswer(question: string): string | null {
  const q = question.toLowerCase();
  for (const faq of aiFaqs) {
    const keywords = faq.question.toLowerCase().split(' ').filter((w) => w.length > 4);
    const matches = keywords.filter((kw) => q.includes(kw));
    if (matches.length >= 2) return faq.answer;
  }
  // Single keyword fallback
  const keywordMap: Record<string, string> = {
    'misa': aiFaqs[1].answer,
    'document': aiFaqs[2].answer,
    'how long': aiFaqs[3].answer,
    'timeline': aiFaqs[3].answer,
    'duration': aiFaqs[3].answer,
    '100%': aiFaqs[4].answer,
    'ownership': aiFaqs[4].answer,
    'bank': aiFaqs[5].answer,
    'account': aiFaqs[5].answer,
    'cost': aiFaqs[6].answer,
    'fee': aiFaqs[6].answer,
    'price': aiFaqs[6].answer,
    'structure': aiFaqs[7].answer,
    'llc': aiFaqs[7].answer,
    'branch': aiFaqs[7].answer,
    'start': aiFaqs[0].answer,
    'register': aiFaqs[0].answer,
    'setup': aiFaqs[0].answer,
    'gcc': 'GCC nationals are generally treated similarly to Saudi citizens and do not require a MISA foreign investment license. They can register a business directly through the Ministry of Commerce. Alifs can assist GCC nationals with all registration steps.',
  };
  for (const [key, answer] of Object.entries(keywordMap)) {
    if (q.includes(key)) return answer;
  }
  return null;
}

const FALLBACK = "Thank you for your question. For a precise answer tailored to your situation, I recommend speaking directly with one of our Alifs consultants. You can start a proposal or chat with us on WhatsApp for immediate assistance.";

interface AIAdvisorProps {
  onNavigate: (page: string) => void;
}

export default function AIAdvisor({ onNavigate }: AIAdvisorProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'assistant',
      content: "Hello! I'm the Alifs AI Business Advisor. I can answer your questions about setting up a company in Saudi Arabia — licensing, registration, timelines, ownership, and more. What would you like to know?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async (text?: string) => {
    const content = (text || input).trim();
    if (!content) return;
    setInput('');

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // Simulate thinking delay
    await new Promise((r) => setTimeout(r, 900 + Math.random() * 600));

    const answer = findAnswer(content) || FALLBACK;
    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: answer,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, botMsg]);
    setIsTyping(false);

    // Log to Supabase (fire-and-forget, non-blocking)
    supabase
      .from('ai_chat_logs')
      .insert([{ user_question: content, bot_answer: answer }])
      .then(({ error }) => {
        if (error) console.error('Supabase insert error:', error);
      });
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="bg-[#060d1a] text-white pt-16 min-h-screen">
      {/* Header */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#040b17] to-[#060d1a]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-cyan-500/5 rounded-full blur-[100px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-6">
            <Zap size={14} />
            AI-Powered Business Advisory
          </div>
          <h1 className="text-4xl sm:text-5xl font-black mb-4">Alifs AI Business Advisor</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Get instant answers to your Saudi company setup questions — available 24/7, powered by deep KSA business knowledge.
          </p>
        </div>
      </section>

      {/* Main Chat Area */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Chat */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl border border-white/5 bg-white/[0.02] overflow-hidden flex flex-col h-[600px]">
                {/* Chat Header */}
                <div className="flex items-center gap-3 px-5 py-4 border-b border-white/5 bg-white/[0.02]">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500/30 to-sky-600/30 border border-cyan-500/30 flex items-center justify-center">
                    <Bot size={18} className="text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">Alifs AI Advisor</div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                      <span className="text-xs text-slate-500">Online · Saudi Business Expert</span>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} gap-3`}>
                      {msg.role === 'assistant' && (
                        <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Bot size={15} className="text-cyan-400" />
                        </div>
                      )}
                      <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-cyan-500/20 text-white rounded-tr-sm'
                          : 'bg-white/[0.05] text-slate-200 rounded-tl-sm'
                      }`}>
                        {msg.content}
                      </div>
                      {msg.role === 'user' && (
                        <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <User size={15} className="text-slate-400" />
                        </div>
                      )}
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex justify-start gap-3">
                      <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0">
                        <Bot size={15} className="text-cyan-400" />
                      </div>
                      <div className="px-4 py-3 rounded-2xl rounded-tl-sm bg-white/[0.05] flex items-center gap-2">
                        <Loader2 size={14} className="text-cyan-400 animate-spin" />
                        <span className="text-slate-400 text-xs">Thinking...</span>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-4 border-t border-white/5">
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleKey}
                      placeholder="Ask about Saudi company setup..."
                      className="flex-1 bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/40 focus:bg-white/[0.06] transition-all"
                    />
                    <button
                      onClick={() => sendMessage()}
                      disabled={!input.trim() || isTyping}
                      className="w-11 h-11 bg-gradient-to-br from-cyan-500 to-sky-600 rounded-xl flex items-center justify-center hover:from-cyan-400 hover:to-sky-500 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
                    >
                      <Send size={16} className="text-white" />
                    </button>
                  </div>
                  <p className="text-slate-600 text-xs mt-2 text-center">Responses are based on general Saudi business regulations. For legal advice, consult a qualified professional.</p>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
                <h3 className="text-white font-bold mb-4">Suggested Questions</h3>
                <div className="space-y-2">
                  {aiFaqs.map((faq, i) => (
                    <button
                      key={i}
                      onClick={() => sendMessage(faq.question)}
                      className="w-full text-left flex items-center gap-2 px-3 py-2.5 rounded-lg bg-white/[0.02] hover:bg-cyan-500/10 border border-white/5 hover:border-cyan-500/20 transition-all duration-200 group"
                    >
                      <ChevronRight size={13} className="text-cyan-400 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                      <span className="text-slate-300 text-xs leading-snug">{faq.question}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* CTA Card */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-sky-600/5 border border-cyan-500/20">
                <h3 className="text-white font-bold mb-2">Need a Full Consultation?</h3>
                <p className="text-slate-400 text-xs mb-4 leading-relaxed">Our experts are ready to provide a personalized setup plan for your specific business.</p>
                <button
                  onClick={() => { onNavigate('get-started'); window.scrollTo({ top: 0 }); }}
                  className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-sky-600 text-white text-sm font-semibold rounded-lg hover:from-cyan-400 hover:to-sky-500 transition-all"
                >
                  Start Free Proposal
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 w-full py-2.5 bg-green-600/15 hover:bg-green-600/25 border border-green-500/20 text-green-400 text-sm font-semibold rounded-lg transition-all text-center block"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
