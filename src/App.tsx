import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';
import NeighborhoodSEO from './components/NeighborhoodSEO';
import WhatsAppWidget from './components/WhatsAppWidget';
import ServicoPagina, { servicoDoEndereco } from './pages/ServicoPagina';
import { ChevronUp } from 'lucide-react';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);
  // páginas de serviço têm endereço próprio (ex.: /box-banheiro-londrina)
  const [servico, setServico] = useState(() => servicoDoEndereco(window.location.pathname));

  useEffect(() => {
    const aoVoltar = () => {
      setServico(servicoDoEndereco(window.location.pathname));
      setCurrentPage('home');
    };
    window.addEventListener('popstate', aoVoltar);
    return () => window.removeEventListener('popstate', aoVoltar);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (page: string) => {
    if (window.location.pathname !== '/') window.history.pushState(null, '', '/');
    setServico(undefined);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const abrirServico = (slug: string) => {
    window.history.pushState(null, '', `/${slug}`);
    setServico(servicoDoEndereco(slug));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    if (servico) return <ServicoPagina servico={servico} onAbrirServico={abrirServico} />;
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'services':
        return <Services />;
      case 'about':
        return <About />;
      case 'portfolio':
        return <Portfolio />;
      case 'contact':
        return <Contact />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage={currentPage} onNavigate={handleNavigate}  onAbrirServico={abrirServico} />
      <main>{renderPage()}</main>
      <NeighborhoodSEO />
      <Footer />
      <WhatsAppWidget />

      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-28 w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 text-white rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 flex items-center justify-center z-40"
          aria-label="Voltar ao topo"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}

export default App;
