import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, Shield, Clock } from 'lucide-react';

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Soluções em Vidro de Alta Qualidade",
      subtitle: "Mais de 20 anos transformando ambientes com elegância e sofisticação",
      description: "Especialistas em box para banheiro, espelhos, fachadas e muito mais",
      image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1920",
      gradient: "from-cyan-600/90 to-blue-800/90"
    },
    {
      title: "Parcelamento em até 18x sem juros",
      subtitle: "Realize seu projeto dos sonhos com facilidade de pagamento",
      description: "Condições especiais para você investir em qualidade e beleza",
      image: "https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg?auto=compress&cs=tinysrgb&w=1920",
      gradient: "from-blue-600/90 to-teal-800/90"
    },
    {
      title: "Tecnologia e Inovação em Vidros",
      subtitle: "Vidro temperado, laminado e soluções termo-acústicas",
      description: "Os melhores materiais e acabamentos para seu projeto",
      image: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1920",
      gradient: "from-teal-600/90 to-cyan-800/90"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-screen w-full overflow-hidden" role="region" aria-label="Banner principal com carrossel de soluções">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 transform ${
            index === currentSlide
              ? 'opacity-100 scale-100'
              : 'opacity-0 scale-110'
          }`}
          role={index === currentSlide ? 'article' : 'none'}
          aria-hidden={index !== currentSlide}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})`, willChange: 'transform' }}
            role="img"
            aria-label={`Slide ${index + 1}: ${slide.title}`}
          />
          <div className={`absolute inset-0 bg-gradient-to-br ${slide.gradient}`} aria-hidden="true" />

          <div className="relative h-full flex items-center justify-center">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center text-white animate-fade-in">
                <div className="mb-6 inline-block">
                  <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-md px-6 py-3 rounded-full">
                    <Sparkles className="w-5 h-5 text-yellow-300" />
                    <span className="text-sm font-semibold">Referência em Vidraçaria</span>
                  </div>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold mb-6 text-shadow animate-slide-up leading-tight">
                  {slide.title}
                </h1>

                <p className="text-2xl md:text-3xl mb-4 text-shadow font-light">
                  {slide.subtitle}
                </p>

                <p className="text-lg md:text-xl mb-8 text-gray-100">
                  {slide.description}
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                  <a
                    href="https://wa.me/5543999227490"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
                  >
                    <span>Solicitar Orçamento</span>
                  </a>
                  <a
                    href="tel:+554333398958"
                    className="px-8 py-4 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white font-bold rounded-lg border-2 border-white shadow-2xl transform hover:scale-105 transition-all duration-300"
                  >
                    (43) 3339-8958
                  </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 transform hover:scale-105 transition-all duration-300">
                    <Shield className="w-10 h-10 text-yellow-300 mb-3 mx-auto" />
                    <h3 className="font-bold text-lg mb-2">Garantia de Qualidade</h3>
                    <p className="text-sm text-gray-200">Produtos certificados e instalação profissional</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 transform hover:scale-105 transition-all duration-300">
                    <Clock className="w-10 h-10 text-yellow-300 mb-3 mx-auto" />
                    <h3 className="font-bold text-lg mb-2">20+ Anos</h3>
                    <p className="text-sm text-gray-200">De experiência no mercado de vidros</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 transform hover:scale-105 transition-all duration-300">
                    <Sparkles className="w-10 h-10 text-yellow-300 mb-3 mx-auto" />
                    <h3 className="font-bold text-lg mb-2">18x sem juros</h3>
                    <p className="text-sm text-gray-200">Parcelamento facilitado para você</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 transform hover:scale-110 z-10"
        aria-label="Slide anterior"
        title="Ir para slide anterior"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 transform hover:scale-110 z-10"
        aria-label="Próximo slide"
        title="Ir para próximo slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-10" role="tablist" aria-label="Seletor de slides">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? 'w-12 h-3 bg-white'
                : 'w-3 h-3 bg-white/50 hover:bg-white/75'
            }`}
            role="tab"
            aria-selected={index === currentSlide}
            aria-label={`Ir para slide ${index + 1}`}
            title={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}