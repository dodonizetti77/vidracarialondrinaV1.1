import { useState, useEffect, useRef } from 'react';
import { Menu, X, Phone, MessageCircle, ChevronDown } from 'lucide-react';
import { SERVICOS } from '../pages/ServicoPagina';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onAbrirServico?: (slug: string) => void;
}

export default function Header({ currentPage, onNavigate, onAbrirServico }: HeaderProps) {
  // submenu de Serviços (lista as páginas de cada serviço)
  const [subAberto, setSubAberto] = useState(false);
  const [subMobile, setSubMobile] = useState(false);
  const caixaSub = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!subAberto) return;
    const fora = (e: MouseEvent) => {
      if (caixaSub.current && !caixaSub.current.contains(e.target as Node)) setSubAberto(false);
    };
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setSubAberto(false);
    document.addEventListener('mousedown', fora);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', fora);
      document.removeEventListener('keydown', esc);
    };
  }, [subAberto]);

  const abrirServico = (slug: string) => {
    setSubAberto(false);
    setSubMobile(false);
    setIsMobileMenuOpen(false);
    if (onAbrirServico) onAbrirServico(slug);
    else window.location.href = `/${slug}`;
  };

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { id: 'home', label: 'Início' },
    { id: 'services', label: 'Serviços' },
    { id: 'about', label: 'Sobre Nós' },
    { id: 'portfolio', label: 'Portfólio' },
    { id: 'contact', label: 'Contato' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || currentPage !== 'home'
          ? 'bg-white shadow-lg py-4'
          : 'bg-navy-900/80 backdrop-blur-md py-6 shadow-xl'
      }`}
      role="banner"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <button
            className="flex items-center space-x-3 cursor-pointer group bg-transparent border-none p-0 hover:opacity-80 transition-opacity duration-300"
            onClick={() => onNavigate('home')}
            aria-label="Vitral Vidros - Ir para página inicial"
            title="Vitral Vidros"
          >
            <img
              src="https://i.postimg.cc/4mwnj2XC/LOGO-circle.png"
              alt="Vitral Vidros - Logo"
              className="w-14 h-14 object-contain transform group-hover:scale-110 transition-transform duration-300"
              width={56}
              height={56}
              loading="eager"
              decoding="async"
            />
            <div>
              <p className={`text-2xl font-bold ${isScrolled || currentPage !== 'home' ? 'text-gray-800' : 'text-white text-shadow'}`}>
                Vitral Vidros
              </p>
              <p className={`text-xs ${isScrolled || currentPage !== 'home' ? 'text-gray-600' : 'text-gray-100'}`}>
                Vidraçaria Londrina
              </p>
            </div>
          </button>

          <nav className="hidden lg:flex items-center space-x-8" role="navigation" aria-label="Menu principal">
            {menuItems.map((item) => item.id === 'services' ? (
              <div key={item.id} className="relative" ref={caixaSub}>
                <button
                  onClick={() => setSubAberto((v) => !v)}
                  aria-haspopup="true"
                  aria-expanded={subAberto}
                  className={`flex items-center gap-1 text-sm font-medium transition-colors duration-300 ${
                    (isScrolled || currentPage !== 'home') ? 'text-gray-700 hover:text-primary-600' : 'text-gray-100 hover:text-white'
                  } ${currentPage === 'services' ? ((isScrolled || currentPage !== 'home') ? '!text-primary-600' : '!text-white') : ''}`}
                >
                  {item.label}
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${subAberto ? 'rotate-180' : ''}`} />
                </button>
                {subAberto && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-64 bg-white rounded-xl shadow-2xl ring-1 ring-black/5 py-2 z-50">
                    <a
                      href="/servicos"
                      onClick={(e) => { e.preventDefault(); setSubAberto(false); onNavigate('services'); }}
                      className="block px-4 py-2.5 text-sm font-semibold text-gray-800 hover:bg-primary-50 hover:text-primary-700"
                    >
                      Todos os serviços
                    </a>
                    <div className="my-1 border-t border-gray-100" />
                    {SERVICOS.map((sv) => (
                      <a
                        key={sv.slug}
                        href={`/${sv.slug}`}
                        onClick={(e) => { e.preventDefault(); abrirServico(sv.slug); }}
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-700"
                      >
                        {sv.nome}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-sm font-medium transition-all duration-300 relative group ${
                  currentPage === item.id
                    ? (isScrolled || currentPage !== 'home')
                      ? 'text-primary-600'
                      : 'text-white'
                    : (isScrolled || currentPage !== 'home')
                    ? 'text-gray-700 hover:text-primary-600'
                    : 'text-gray-100 hover:text-white'
                }`}
                aria-current={currentPage === item.id ? 'page' : undefined}
                title={`Ir para seção ${item.label}`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 transition-all duration-300 group-hover:w-full ${
                    currentPage === item.id ? 'w-full' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            ))}
          </nav>

          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:+554333398958"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                (isScrolled || currentPage !== 'home')
                  ? 'bg-primary-500 text-white hover:bg-primary-600'
                  : 'bg-white text-primary-600 hover:bg-gray-100'
              } shadow-lg hover:shadow-xl transform hover:scale-105`}
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm font-semibold">(43) 3339-8958</span>
            </a>
            <a
              href="https://wa.me/5543999227490"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm font-semibold">WhatsApp</span>
            </a>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg ${
              (isScrolled || currentPage !== 'home') ? 'text-gray-800' : 'text-white'
            }`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 py-4 bg-white rounded-lg shadow-xl animate-slide-up">
            {menuItems.map((item) => item.id === 'services' ? (
              <div key={item.id}>
                <button
                  onClick={() => setSubMobile((v) => !v)}
                  aria-expanded={subMobile}
                  className="flex items-center justify-between w-full text-left px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  {item.label}
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${subMobile ? 'rotate-180' : ''}`} />
                </button>
                {subMobile && (
                  <div className="pl-4 pb-2 bg-gray-50">
                    <button
                      onClick={() => { onNavigate('services'); setIsMobileMenuOpen(false); setSubMobile(false); }}
                      className="block w-full text-left px-4 py-2.5 text-sm font-semibold text-gray-800"
                    >
                      Todos os serviços
                    </button>
                    {SERVICOS.map((sv) => (
                      <button
                        key={sv.slug}
                        onClick={() => abrirServico(sv.slug)}
                        className="block w-full text-left px-4 py-2.5 text-sm text-gray-700"
                      >
                        {sv.nome}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 text-sm font-medium transition-colors ${
                  currentPage === item.id
                    ? 'text-primary-600 bg-primary-50'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="mt-4 px-4 space-y-2">
              <a
                href="tel:+554333398958"
                className="flex items-center justify-center space-x-2 w-full px-4 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm font-semibold">(43) 3339-8958</span>
              </a>
              <a
                href="https://wa.me/5543999227490"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 w-full px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="text-sm font-semibold">WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}