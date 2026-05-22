import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import About from './pages/About';
import BusinessSetup from './pages/BusinessSetup';
import Services from './pages/Services';
import Process from './pages/Process';
import AIAdvisor from './pages/AIAdvisor';
import GetStarted from './pages/GetStarted';
import Knowledge from './pages/Knowledge';
import FAQs from './pages/FAQs';
import Contact from './pages/Contact';

type Page =
  | 'home'
  | 'about'
  | 'business-setup'
  | 'services'
  | 'process'
  | 'ai-advisor'
  | 'get-started'
  | 'knowledge'
  | 'faqs'
  | 'contact';

function renderPage(page: Page, onNavigate: (p: string) => void) {
  switch (page) {
    case 'home': return <Home onNavigate={onNavigate} />;
    case 'about': return <About onNavigate={onNavigate} />;
    case 'business-setup': return <BusinessSetup onNavigate={onNavigate} />;
    case 'services': return <Services onNavigate={onNavigate} />;
    case 'process': return <Process onNavigate={onNavigate} />;
    case 'ai-advisor': return <AIAdvisor onNavigate={onNavigate} />;
    case 'get-started': return <GetStarted />;
    case 'knowledge': return <Knowledge />;
    case 'faqs': return <FAQs onNavigate={onNavigate} />;
    case 'contact': return <Contact />;
    default: return <Home onNavigate={onNavigate} />;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
  };

  return (
    <div className="min-h-screen bg-[#060d1a] font-sans antialiased">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      <main>
        {renderPage(currentPage, handleNavigate)}
      </main>
      <Footer onNavigate={handleNavigate} />
      <WhatsAppButton />
    </div>
  );
}
