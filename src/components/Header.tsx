import { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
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
              <h1 className={`text-2xl font-bold ${isScrolled || currentPage !== 'home' ? 'text-gray-800' : 'text-white text-shadow'}`}>
                Vitral Vidros
              </h1>
              <p className={`text-xs ${isScrolled || currentPage !== 'home' ? 'text-gray-600' : 'text-gray-100'}`}>
                Vidraçaria Londrina
              </p>
            </div>
          </button>

          <nav className="hidden lg:flex items-center space-x-8" role="navigation" aria-label="Menu principal">
            {menuItems.map((item) => (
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
            {menuItems.map((item) => (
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