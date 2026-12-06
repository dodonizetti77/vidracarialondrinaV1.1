import { otimizada } from '../imagem';
import { Shield, Award, Users, Clock, Phone, MapPin, Star, CheckCircle2, TrendingUp, Sparkles, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import AnimatedSection from '../components/AnimatedSection';
import SEOHead from '../components/SEOHead';
import VideoPlayer from '../components/VideoPlayer';

type Slide = { src: string; posicao: string };

// Foto do card; com "slides", troca sozinha a cada 3 s com uma passagem suave.
function CardImagem({ imagem, titulo, slides }: { imagem: string; titulo: string; slides?: Slide[] }) {
  const [atual, setAtual] = useState(0);
  useEffect(() => {
    if (!slides || slides.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setAtual((i) => (i + 1) % slides.length), 3000);
    return () => clearInterval(t);
  }, [slides]);

  if (!slides || slides.length < 2) {
    return <img src={otimizada(imagem, 828)} alt={titulo} className="w-full h-full object-cover" loading="lazy" />;
  }
  return (
    <>
      {slides.map((sl, i) => (
        <img
          key={sl.src}
          src={otimizada(sl.src, 828)}
          alt={i === 0 ? titulo : ''}
          aria-hidden={i !== 0}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
          style={{ objectPosition: sl.posicao, opacity: i === atual ? 1 : 0 }}
        />
      ))}
    </>
  );
}

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const services = [
    {
      title: "Box para Banheiro",
      description: "Box de vidro temperado 8mm com acabamento premium e instalação profissional",
      image: "https://i.postimg.cc/MpJRMg4R/servicos-box-para-banheiro.png",
      features: ["Vidro temperado 8mm", "Perfis em alumínio premium", "Garantia de 5 anos"],
      link: "#orcamento"
    },
    {
      title: "Espelhos Sob Medida",
      description: "Espelhos convencionais e decorativos com lapidação e bisotê",
      image: "https://images.pexels.com/photos/41389824/pexels-photo-41389824.jpeg?auto=compress&cs=tinysrgb&w=800",
      slides: [
        { src: "https://images.pexels.com/photos/41389824/pexels-photo-41389824.jpeg?auto=compress&cs=tinysrgb&w=800", posicao: "50% 6%" },
        { src: "https://images.pexels.com/photos/29139295/pexels-photo-29139295.jpeg?auto=compress&cs=tinysrgb&w=800", posicao: "50% 40%" },
        { src: "https://images.pexels.com/photos/17336958/pexels-photo-17336958.jpeg?auto=compress&cs=tinysrgb&w=800", posicao: "50% 40%" },
      ],
      features: ["Espessuras variadas", "Acabamento bisotê", "Instalação segura"],
      link: "#orcamento"
    },
    {
      title: "Janelas de Vidro",
      description: "Janelas de vidro temperado para residências e empresas",
      image: "https://i.postimg.cc/y8hRFv4W/Vidracaria-Londrina-janelas.png",
      features: ["Vidro temperado", "Perfis modernos", "Isolamento térmico"],
      link: "#orcamento"
    },
    {
      title: "Guarda-Corpo",
      description: "Guarda-corpo em vidro temperado para sacadas, escadas e mezaninos",
      image: "https://i.postimg.cc/9QP9GJ5r/servicos-guarda-corpo.png",
      features: ["Segurança certificada", "Vidro laminado", "Instalação especializada"],
      link: "#orcamento"
    },
    {
      title: "Fachadas de Vidro",
      description: "Fachadas comerciais em vidro temperado e laminado",
      image: "https://i.postimg.cc/L8FfYG7g/pele-de-vidro-vidracaria-londrina.png",
      slides: [
        { src: "https://i.postimg.cc/L8FfYG7g/pele-de-vidro-vidracaria-londrina.png", posicao: "50% 50%" },
        { src: "https://images.pexels.com/photos/26238613/pexels-photo-26238613.jpeg?auto=compress&cs=tinysrgb&w=800", posicao: "50% 50%" },
      ],
      features: ["Estrutura em alumínio", "Vidros de segurança", "Projeto completo"],
      link: "#orcamento"
    },
    {
      title: "Escadas de Vidro",
      description: "Escadas e degraus em vidro temperado para ambientes sofisticados",
      image: "https://i.postimg.cc/cLGYgPjg/escada-de-vidro-Vidracaria-Londrina.png",
      features: ["Vidro temperado", "Design exclusivo", "Estrutura reforçada"],
      link: "#orcamento"
    }
  ];

  const differentials = [
    {
      icon: Clock,
      title: "20 Anos de Tradição",
      description: "Mais de duas décadas de experiência no mercado de vidraçaria",
      color: "from-primary-500 to-primary-600"
    },
    {
      icon: Shield,
      title: "Garantia de Qualidade",
      description: "Certificação em todos os produtos e serviços prestados",
      color: "from-navy-500 to-navy-600"
    },
    {
      icon: Award,
      title: "Materiais Premium",
      description: "Trabalhamos apenas com fornecedores certificados",
      color: "from-primary-600 to-primary-700"
    },
    {
      icon: Users,
      title: "Equipe Especializada",
      description: "Profissionais qualificados e treinados constantemente",
      color: "from-navy-600 to-navy-700"
    }
  ];


  const schemaOrg = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Vitral Vidros",
    "alternateName": ["Vidraçaria Londrina - Vitral Vidros", "Vidraçaria Vitral Plus"],
    "image": "https://i.postimg.cc/4mwnj2XC/LOGO-circle.png",
    "description": "Vidraçaria em Londrina especializada em box para banheiro, espelhos, fachadas de vidro, portas automáticas e guarda-corpo. Mais de 20 anos de experiência.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Av. São João, 3496 - Aritana",
      "addressLocality": "Londrina",
      "addressRegion": "PR",
      "postalCode": "86037-816",
      "addressCountry": "BR"
    },
    "telephone": "+55-43-3339-8958",
    "priceRange": "$$",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "08:00",
        "closes": "12:00"
      }
    ]
  };

  return (
    <div className="overflow-hidden">
      <SEOHead
        title="Vitral Vidros - Vidraçaria Londrina | Box, Espelhos e Fachadas de Vidro"
        description="Vidraçaria em Londrina com mais de 20 anos de experiência. Especializada em box para banheiro, espelhos sob medida, fachadas de vidro, portas automáticas e guarda-corpo. Parcelamento em até 18x sem juros."
        keywords="vidraçaria londrina, box para banheiro londrina, espelhos londrina, fachadas de vidro, vidro temperado, guarda-corpo vidro, portas automáticas, vitral vidros, vidraçaria, londrina pr"
        canonical="https://www.vidracarialondrina.com.br"
        ogImage="https://i.postimg.cc/4mwnj2XC/LOGO-circle.png"
        schema={schemaOrg}
      />
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 overflow-hidden pt-20">
        <div
          className="absolute inset-0 opacity-20 transition-opacity duration-1000"
          style={{
            backgroundImage: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(43, 160, 163, 0.2) 0%, transparent 50%)`
          }}
        />

        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-10 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        </div>

        <div className="hidden lg:block absolute top-28 right-8 z-20 w-72 xl:w-80">
          <div className="relative animate-slide-in-right">
            <p className="text-white text-base font-semibold mb-3 text-center">
              Precisa de um projeto inovador?
            </p>
            <div className="relative pointer-events-none rounded-2xl overflow-hidden transform hover:scale-105 transition-transform duration-500 shadow-2xl">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600 rounded-2xl blur-sm opacity-75 animate-pulse"></div>
              <div className="relative bg-navy-900 rounded-2xl p-1">
                <VideoPlayer position="slider" />
              </div>
            </div>
            <a
              href="https://wa.me/5543999227490"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center mt-4 text-white text-base font-semibold hover:text-primary-400 transition-colors bg-white/5 backdrop-blur-sm py-2 rounded-lg border border-white/20 hover:bg-white/10"
            >
              Entre em contato
            </a>
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12 lg:py-0">
          <div className="max-w-4xl mx-auto lg:mx-0 text-center lg:text-left">
            <div className="mb-6 sm:mb-8 opacity-0 animate-fade-in-up flex justify-center lg:justify-start" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
              <span className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-sm px-4 sm:px-6 py-2 sm:py-3 rounded-full border border-white/10 text-white shadow-xl z-10">
                <span className="text-xs sm:text-sm md:text-base font-medium">20 Anos Transformando Ambientes</span>
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight opacity-0 animate-fade-in-up px-4" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
              <span className="block mb-2">Soluções em Vidro</span>
              <span className="block bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600 bg-clip-text text-transparent animate-gradient">
                Para Seu Espaço
              </span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 mb-8 sm:mb-12 leading-relaxed max-w-3xl mx-auto opacity-0 animate-fade-in-up px-4" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
              Especialistas em vidros temperados, espelhos, box, portas e fachadas de vidro em Londrina
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 opacity-0 animate-fade-in-up px-4" style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}>
              <a
                href="https://wa.me/5543999227490"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-full overflow-hidden transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-primary-500/50 text-sm sm:text-base"
              >
                <span className="relative z-10 flex items-center">
                  Solicitar Orçamento
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>

              <a
                href="tel:+554333398958"
                className="inline-flex items-center justify-center w-full sm:w-auto space-x-2 px-6 sm:px-8 py-3 sm:py-4 bg-white/5 backdrop-blur-sm text-white font-medium rounded-full border border-white/20 hover:bg-white/10 hover:border-primary-400/50 transition-all duration-300 text-sm sm:text-base"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>(43) 3339-8958</span>
              </a>
            </div>

            <div className="lg:hidden mt-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '1s', animationFillMode: 'forwards' }}>
              <p className="text-white text-base font-semibold mb-3 text-center">
                Precisa de um projeto inovador?
              </p>
              <div className="relative max-w-sm mx-auto pointer-events-none rounded-2xl overflow-hidden shadow-2xl">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600 rounded-2xl blur-sm opacity-75 animate-pulse"></div>
                <div className="relative bg-navy-900 rounded-2xl p-1">
                  <VideoPlayer position="slider" />
                </div>
              </div>
              <a
                href="https://wa.me/5543999227490"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full max-w-sm mx-auto text-center mt-4 text-white text-base font-semibold hover:text-primary-400 transition-colors bg-white/5 backdrop-blur-sm py-3 rounded-lg border border-white/20 hover:bg-white/10"
              >
                Entre em contato
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-5 h-8 border-2 border-white/20 rounded-full flex items-start justify-center p-1.5">
            <div className="w-1 h-1 bg-white/60 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      <AnimatedSection>
        <section className="py-24 bg-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-30 -z-10" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-navy-100 rounded-full blur-3xl opacity-20 -z-10" />

          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <div className="inline-flex items-center space-x-2 bg-primary-50 px-6 py-2 rounded-full mb-6 border border-primary-200">
                <Star className="w-5 h-5 text-primary-600 fill-primary-600" />
                <span className="text-primary-700 font-semibold">Nossos Serviços</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold mb-6 text-navy-800">
                Soluções Completas em Vidro
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Especialistas em vidros temperados, espelhos, box, portas e fachadas de vidro em Londrina
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="relative h-72 overflow-hidden">
                    <CardImagem
                      imagem={service.image}
                      titulo={service.title}
                      slides={(service as { slides?: Slide[] }).slides}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/60 to-transparent opacity-70" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {service.title}
                      </h3>
                    </div>
                    <div className="absolute top-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                      <ArrowRight className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-primary-600 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="https://wa.me/5543999227490"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-full px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold rounded-xl transition-all duration-300 transform group-hover:scale-105 shadow-lg hover:shadow-xl"
                    >
                      Solicitar Orçamento
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>


      <AnimatedSection>
        <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-bold mb-6 text-navy-800">
                O Que Nossos Clientes Dizem
              </h2>
              <p className="text-xl text-gray-600">
                Avaliações reais de clientes satisfeitos em Londrina
              </p>
            </div>

            {/* Avaliações REAIS: levam ao perfil da empresa no Google (antes eram depoimentos inventados) */}
            <div className="max-w-xl mx-auto bg-white p-10 rounded-3xl shadow-xl border border-gray-100 text-center">
              <div className="flex justify-center mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-7 h-7 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-5xl font-bold text-navy-800 mb-2">4,6</p>
              <p className="text-lg text-gray-600 mb-8">Mais de 100 avaliações no Google</p>
              <a
                href="https://maps.google.com/?cid=1774367414900208342"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Ver avaliações no Google
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section className="py-24 bg-gradient-to-br from-primary-50 via-white to-primary-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                <div className="md:flex">
                  <div className="md:w-1/2 bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 p-12 text-white relative overflow-hidden">
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl animate-float" />
                      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
                    </div>
                    <div className="h-full flex flex-col justify-center relative z-10">
                      <TrendingUp className="w-16 h-16 mb-6" />
                      <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Parcelamento Facilitado
                      </h2>
                      <p className="text-xl text-primary-50 mb-6">
                        Realize seu projeto sem comprometer o orçamento
                      </p>
                      <div className="text-7xl md:text-8xl font-bold mb-2">18x</div>
                      <p className="text-2xl md:text-3xl font-semibold mb-2">SEM JUROS</p>
                      <p className="text-primary-100">
                        Válido para todos os nossos produtos e serviços
                      </p>
                    </div>
                  </div>
                  <div className="md:w-1/2 p-12 bg-gradient-to-br from-gray-50 to-white">
                    <h3 className="text-3xl font-bold text-navy-800 mb-6">
                      Solicite seu Orçamento
                    </h3>
                    <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                      Atendimento rápido e personalizado. Nossa equipe está pronta para transformar seu projeto em realidade.
                    </p>
                    <div className="space-y-4 mb-8">
                      <div className="flex items-start">
                        <Phone className="w-6 h-6 text-primary-600 mr-3 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-semibold text-navy-800">Telefone / WhatsApp</p>
                          <p className="text-gray-600">(43) 3339-8958 / (43) 9.9922-7490</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <MapPin className="w-6 h-6 text-primary-600 mr-3 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-semibold text-navy-800">Localização</p>
                          <p className="text-gray-600">Av São João, 3496 - Londrina, PR</p>
                        </div>
                      </div>
                    </div>
                    <a
                      href="https://wa.me/5543999227490"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-full px-8 py-4 bg-accent-500 hover:bg-accent-600 text-white font-bold rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300"
                    >
                      <Phone className="w-5 h-5 mr-2" />
                      Falar no WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </div>
  );
}
