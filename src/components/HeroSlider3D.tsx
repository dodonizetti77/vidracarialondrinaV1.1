import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, Shield, Award, TrendingUp } from 'lucide-react';

export default function HeroSlider3D() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const slides = [
    {
      title: "Vidraçaria Londrina Especializada em Soluções de Vidro Premium",
      subtitle: "Mais de 20 anos transformando ambientes residenciais e comerciais em Londrina e região",
      description: "Box para banheiro, espelhos decorativos, fachadas de vidro temperado, portas automáticas e guarda-corpos",
      image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1920",
      overlayImage: "https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg?auto=compress&cs=tinysrgb&w=800",
      gradient: "from-navy-900/95 via-primary-800/90 to-primary-700/85",
      accentColor: "primary"
    },
    {
      title: "Parcelamento em até 18x sem juros - Facilite seu Projeto de Vidraçaria",
      subtitle: "Realize seu sonho com as melhores condições de pagamento de Londrina",
      description: "Investimento acessível em qualidade premium: box de vidro, espelhos, fachadas e divisórias",
      image: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1920",
      overlayImage: "https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=800",
      gradient: "from-accent-900/95 via-accent-800/90 to-accent-700/85",
      accentColor: "accent"
    },
    {
      title: "Vidro Temperado e Laminado com Tecnologia de Ponta em Londrina",
      subtitle: "Vidros certificados, seguros e com garantia de qualidade para sua segurança",
      description: "Vidro temperado 8mm a 19mm, vidro duplo termo-acústico, películas protetoras e tratamentos especiais",
      image: "https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=1920",
      overlayImage: "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=800",
      gradient: "from-primary-900/95 via-primary-800/90 to-navy-700/85",
      accentColor: "primary"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      if (!isTransitioning) {
        handleNext();
      }
    }, 7000);
    return () => clearInterval(timer);
  }, [isTransitioning]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePosition({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleNext = () => {
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsTransitioning(false), 1000);
  };

  const handlePrev = () => {
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setIsTransitioning(false), 1000);
  };

  const currentSlideData = slides[currentSlide];

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      <div className="absolute inset-0" style={{ perspective: '1000px' }}>
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
            style={{
              transform: index === currentSlide
                ? `translateZ(0) scale(1)`
                : `translateZ(-200px) scale(0.8)`,
              transformStyle: 'preserve-3d'
            }}
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[8000ms] ease-out"
              style={{
                backgroundImage: `url(${slide.image})`,
                transform: `scale(${index === currentSlide ? 1.1 : 1})
                           translateX(${mousePosition.x * 10}px)
                           translateY(${mousePosition.y * 10}px)`
              }}
            />

            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: `url(${slide.overlayImage})`,
                mixBlendMode: 'overlay',
                transform: `translateX(${-mousePosition.x * 30}px) translateY(${-mousePosition.y * 30}px) scale(1.2)`,
                filter: 'blur(2px)'
              }}
            />

            <div className={`absolute inset-0 bg-gradient-to-br ${slide.gradient}`} />

            <div
              className="absolute inset-0 opacity-20"
              style={{
                background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 0%, transparent 70%)',
                transform: `translate(${mousePosition.x * 50}px, ${mousePosition.y * 50}px)`
              }}
            />
          </div>
        ))}
      </div>

      <div className="relative h-full flex items-center justify-center z-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div
              className="text-center text-white space-y-8"
              style={{
                transform: `translateZ(100px) rotateX(${mousePosition.y * 2}deg) rotateY(${mousePosition.x * 2}deg)`,
                transformStyle: 'preserve-3d'
              }}
            >
              <div className="mb-8 inline-block animate-float">
                <div className={`flex items-center space-x-3 bg-${currentSlideData.accentColor}-500/30 backdrop-blur-xl px-8 py-4 rounded-full border-2 border-white/30 shadow-2xl`}>
                  <Sparkles className="w-6 h-6 text-yellow-300 animate-pulse" />
                  <span className="text-lg font-bold tracking-wide">Vidraçaria Londrina - Referência há 20 Anos</span>
                </div>
              </div>

              <h1
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-8 leading-tight"
                style={{
                  textShadow: '0 4px 20px rgba(0,0,0,0.5), 0 0 40px rgba(0,200,255,0.3)',
                  fontFamily: "'Playfair Display', serif",
                  transform: 'translateZ(50px)'
                }}
              >
                {currentSlideData.title}
              </h1>

              <p
                className="text-xl sm:text-2xl md:text-3xl mb-6 font-light text-cyan-50"
                style={{
                  textShadow: '0 2px 10px rgba(0,0,0,0.7)',
                  transform: 'translateZ(30px)'
                }}
              >
                {currentSlideData.subtitle}
              </p>

              <p
                className="text-base sm:text-lg md:text-xl mb-12 text-gray-200 max-w-4xl mx-auto leading-relaxed"
                style={{
                  textShadow: '0 2px 8px rgba(0,0,0,0.8)',
                  transform: 'translateZ(20px)'
                }}
              >
                {currentSlideData.description}
              </p>

              <div
                className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16"
                style={{ transform: 'translateZ(40px)' }}
              >
                <a
                  href="https://wa.me/5543999227490"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-10 py-5 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold rounded-xl shadow-2xl hover:shadow-green-500/50 transform hover:scale-110 hover:-translate-y-1 transition-all duration-300 flex items-center space-x-3 text-lg border-2 border-green-300/50"
                >
                  <span>Orçamento Grátis WhatsApp</span>
                  <svg className="w-6 h-6 group-hover:rotate-12 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                </a>
                <a
                  href="tel:+554333398958"
                  className="px-10 py-5 bg-white/20 backdrop-blur-xl hover:bg-white/30 text-white font-bold rounded-xl border-3 border-white/50 shadow-2xl transform hover:scale-110 hover:-translate-y-1 transition-all duration-300 text-lg"
                >
                  📞 (43) 3339-8958
                </a>
              </div>

              <div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto"
                style={{ transform: 'translateZ(30px)' }}
              >
                {[
                  { icon: Shield, title: "Garantia Total", subtitle: "Certificados e seguros", color: "blue" },
                  { icon: Award, title: "20+ Anos", subtitle: "Experiência comprovada", color: "cyan" },
                  { icon: TrendingUp, title: "5000+ Projetos", subtitle: "Clientes satisfeitos", color: "teal" },
                  { icon: Sparkles, title: "18x sem juros", subtitle: "Facilidade de pagamento", color: "emerald" }
                ].map((item, index) => (
                  <div
                    key={index}
                    className={`group bg-white/10 backdrop-blur-xl rounded-2xl p-6 transform hover:scale-110 hover:-translate-y-2 transition-all duration-300 border-2 border-white/20 hover:border-${item.color}-300/50 hover:bg-white/20 shadow-xl hover:shadow-2xl`}
                    style={{
                      transform: `translateZ(${20 + index * 5}px)`,
                      transformStyle: 'preserve-3d'
                    }}
                  >
                    <item.icon className={`w-12 h-12 text-${item.color}-300 mb-3 mx-auto group-hover:scale-125 transition-transform`} />
                    <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-300">{item.subtitle}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={handlePrev}
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-xl hover:bg-white/40 text-white p-4 rounded-full transition-all duration-300 transform hover:scale-125 hover:-translate-x-1 z-30 border-2 border-white/30 shadow-2xl"
        aria-label="Slide anterior"
      >
        <ChevronLeft className="w-7 h-7" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-xl hover:bg-white/40 text-white p-4 rounded-full transition-all duration-300 transform hover:scale-125 hover:translate-x-1 z-30 border-2 border-white/30 shadow-2xl"
        aria-label="Próximo slide"
      >
        <ChevronRight className="w-7 h-7" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-4 z-30">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setIsTransitioning(true);
              setCurrentSlide(index);
              setTimeout(() => setIsTransitioning(false), 1000);
            }}
            className={`transition-all duration-500 rounded-full border-2 border-white/50 ${
              index === currentSlide
                ? 'w-16 h-4 bg-white shadow-xl shadow-white/50'
                : 'w-4 h-4 bg-white/40 hover:bg-white/70 hover:scale-125'
            }`}
            aria-label={`Ir para slide ${index + 1}`}
          />
        ))}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/50 to-transparent z-10" />
    </div>
  );
}
