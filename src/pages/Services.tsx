import { otimizada } from '../imagem';
import { Box, Maximize2, Building2, DoorOpen, Sparkles, Waves, Grid3x3, Film, Hammer, Table, Star, CheckCircle2, Phone, MessageCircle } from 'lucide-react';

// serviços que têm página própria
const PAGINAS: Record<string, string> = {
  'Box para Banheiro': '/box-banheiro-londrina',
  'Espelhos': '/espelhos-londrina',
  'Fachadas de Vidro': '/fachadas-vidro-londrina',
  'Vidro Temperado': '/vidro-temperado-londrina',
  'Guarda-Corpo de Vidro': '/guarda-corpo-vidro-londrina',
};

export default function Services() {
  const services = [
    {
      icon: Box,
      title: "Box para Banheiro",
      description: "Soluções modernas e elegantes para seu banheiro com vidro temperado de alta qualidade",
      details: [
        "Vidro temperado 8mm, 10mm e 12mm",
        "Perfis em alumínio anodizado",
        "Modelos de abrir, correr e sanfonado",
        "Acabamentos cromado, preto, bronze e branco",
        "Medição e instalação profissional",
        "Garantia de qualidade"
      ],
      color: "from-blue-500 to-cyan-500",
      image: "https://i.postimg.cc/dv4GjNCf/Box-para-Banheiro.jpg"
    },
    {
      icon: Maximize2,
      title: "Espelhos",
      description: "Espelhos convencionais e decorativos para todos os ambientes da sua casa ou empresa",
      details: [
        "Espelhos sob medida",
        "Bisotê e lapidação artística",
        "Espelhos bronze, fumê e incolor",
        "Colagem e fixação segura",
        "Espelhos de corpo inteiro",
        "Espelhos decorativos personalizados"
      ],
      color: "from-cyan-500 to-teal-500",
      image: "https://i.postimg.cc/vM35t2nr/Espelhos.jpg"
    },
    {
      icon: Building2,
      title: "Fachadas de Vidro",
      description: "Fachadas modernas em vidro temperado e laminado para projetos comerciais e residenciais",
      details: [
        "Vidro temperado e laminado",
        "Sistema spider glass",
        "Estruturas em alumínio reforçado",
        "Design arquitetônico exclusivo",
        "Isolamento térmico e acústico",
        "Projetos customizados"
      ],
      color: "from-teal-500 to-green-500",
      image: "https://i.postimg.cc/mR87yp9q/Fachadas-de-Vidro.jpg"
    },
    {
      icon: DoorOpen,
      title: "Portas Automáticas",
      description: "Portas de vidro com sistema de abertura automática e tecnologia de última geração",
      details: [
        "Sistema de abertura automático",
        "Sensores de presença inteligentes",
        "Vidro temperado de segurança",
        "Manutenção programada",
        "Controle remoto opcional",
        "Instalação completa"
      ],
      color: "from-green-500 to-emerald-500",
      image: "https://i.postimg.cc/q0j2xDKb/Portas-Automaticas.png"
    },
    {
      icon: Sparkles,
      title: "Vidro Temperado",
      description: "Vidros temperados com altíssima resistência mecânica e segurança certificada",
      details: [
        "5x mais resistente que vidro comum",
        "Segurança contra quebra",
        "Espessuras de 6mm a 19mm",
        "Incolor, fumê, bronze e verde",
        "Certificado de qualidade",
        "Corte sob medida"
      ],
      color: "from-emerald-500 to-cyan-500",
      image: "https://i.postimg.cc/DFB1PpsF/Vidro-Temperado.jpg"
    },
    {
      icon: Waves,
      title: "Vidro Duplo Termo-Acústico",
      description: "Sistema de vidro duplo para máximo conforto térmico e isolamento acústico",
      details: [
        "Redução de até 40% no consumo de energia",
        "Isolamento acústico superior",
        "Duas lâminas de vidro",
        "Câmara de ar interno",
        "Conforto ambiental",
        "Ideal para áreas urbanas"
      ],
      color: "from-cyan-500 to-blue-500",
      image: "https://i.postimg.cc/Nf2yg4pD/Vidro-Duplo-Termo-Acustico.jpg"
    },
    {
      icon: Grid3x3,
      title: "Divisórias de Vidro",
      description: "Divisórias elegantes para escritórios e ambientes corporativos",
      details: [
        "Vidro temperado translúcido",
        "Perfis em alumínio",
        "Modelos fixos e móveis",
        "Adesivos personalizados",
        "Instalação rápida",
        "Manutenção facilitada"
      ],
      color: "from-blue-500 to-violet-500",
      image: "https://i.postimg.cc/63sKfrdy/Divisorias-de-Vidro.jpg"
    },
    {
      icon: Film,
      title: "Películas para Vidros",
      description: "Películas de proteção solar, privacidade e segurança para vidros",
      details: [
        "Proteção UV até 99%",
        "Redução de calor",
        "Películas decorativas",
        "Películas de segurança",
        "Películas espelhadas",
        "Instalação profissional"
      ],
      color: "from-violet-500 to-purple-500",
      image: "https://i.postimg.cc/vM35t2nh/Peliculas-para-Vidros.jpg"
    },
    {
      icon: Hammer,
      title: "Guarda-Corpo de Vidro",
      description: "Guarda-corpos e corrimãos em vidro temperado para escadas e sacadas",
      details: [
        "Vidro temperado 10mm ou 12mm",
        "Sistema de fixação invisível",
        "Perfis em inox ou alumínio",
        "Design moderno e clean",
        "Alta resistência",
        "Certificado de segurança"
      ],
      color: "from-purple-500 to-pink-500",
      image: "https://i.postimg.cc/ZZTr3zWs/Guarda-Corpo-de-Vidro.jpg"
    },
    {
      icon: Table,
      title: "Tampos de Vidro",
      description: "Tampos de vidro temperado para mesas, balcões e bancadas",
      details: [
        "Vidro temperado resistente",
        "Bordas lapidadas",
        "Diversos formatos",
        "Espessuras variadas",
        "Acabamento premium",
        "Medidas personalizadas"
      ],
      color: "from-pink-500 to-rose-500",
      image: "https://i.postimg.cc/KFJtDpTs/Tampos-de-Vidro.jpg"
    },
    {
      icon: Sparkles,
      title: "Vidro Jateado",
      description: "Vidros com acabamento jateado para privacidade e elegância",
      details: [
        "Jateamento artístico",
        "Desenhos personalizados",
        "Privacidade visual",
        "Efeito fosco elegante",
        "Para portas e divisórias",
        "Sob medida"
      ],
      color: "from-rose-500 to-orange-500",
      image: "https://i.postimg.cc/rcQ5NZW6/Vidro-Jateado.jpg"
    },
    {
      icon: Star,
      title: "Vidro Laminado Refletivo",
      description: "Vidros laminados com película refletiva para proteção e design",
      details: [
        "Camadas de segurança",
        "Efeito espelhado",
        "Proteção solar",
        "Não estilhaça",
        "Diversas cores",
        "Para fachadas e janelas"
      ],
      color: "from-orange-500 to-amber-500",
      image: "https://i.postimg.cc/xYtL3pHQ/Vidro-Laminado-Refletivo.jpg"
    }
  ];

  return (
    <div className="pt-24 pb-16">
      <div className="bg-gradient-to-br from-navy-800 via-navy-700 to-navy-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full mb-6 border border-white/20">
            <Sparkles className="w-5 h-5 text-primary-400" />
            <span className="font-semibold">Serviços Completos</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Nossos Serviços
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Soluções completas em vidro para transformar seus projetos em realidade com qualidade e sofisticação
          </p>
        </div>
      </div>

      <div className="space-y-0">
        {services.map((service, index) => (
          <div
            key={index}
            className="relative py-20 transition-all duration-700 hover:py-24 bg-white"
          >
            <div className="container mx-auto px-4">
              <div
                className={`flex flex-col ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } gap-12 items-center animate-fade-in-up`}
              >
                <div className="lg:w-1/2">
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl group transform hover:-translate-y-2 transition-all duration-500">
                    <img
                      src={otimizada(service.image)}
                      alt={service.title}
                      className="w-full h-96 object-cover transform group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>

                <div className="lg:w-1/2 space-y-6">
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-800 transform hover:scale-105 transition-transform duration-300">
                    {service.title}
                  </h2>

                  <p className="text-xl text-gray-600 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="space-y-3">
                    {service.details.map((detail, idx) => (
                      <div key={idx} className="flex items-start space-x-3 transform hover:translate-x-2 transition-transform duration-300">
                        <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{detail}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href="https://wa.me/5543999227490"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-block px-8 py-4 bg-gradient-to-r ${service.color} text-white font-bold rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300`}
                  >
                    Solicitar Orçamento
                  </a>
                  {PAGINAS[service.title] && (
                    <a href={PAGINAS[service.title]} className="inline-block ml-4 px-6 py-4 font-semibold text-primary-700 hover:underline">
                      Saiba mais
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-gray-50 to-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 text-gray-800">
              Pronto para Transformar Seu Ambiente?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Entre em contato conosco e solicite um orçamento sem compromisso
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="tel:+554333398958"
                className="group relative overflow-hidden flex items-center justify-between px-8 py-4 bg-gradient-to-r from-cyan-50 to-blue-50 hover:from-cyan-100 hover:to-blue-100 rounded-xl border-2 border-cyan-200 hover:border-cyan-400 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
              >
                <div className="flex items-center space-x-3">
                  <Phone className="w-6 h-6 text-cyan-600" />
                  <span className="font-bold text-gray-800">(43) 3339-8958</span>
                </div>
              </a>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href="https://wa.me/554333398958"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative overflow-hidden flex items-center justify-between px-6 py-4 bg-gradient-to-r from-green-50 to-emerald-50 hover:from-green-100 hover:to-emerald-100 rounded-xl border-2 border-green-200 hover:border-green-400 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                >
                  <div className="flex items-center space-x-3">
                    <MessageCircle className="w-6 h-6 text-green-600" />
                    <div>
                      <p className="text-xs text-gray-500 font-medium">Falar com</p>
                      <p className="font-bold text-gray-800">Karina</p>
                    </div>
                  </div>
                </a>
                <a
                  href="https://wa.me/5543999227490"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative overflow-hidden flex items-center justify-between px-6 py-4 bg-gradient-to-r from-emerald-50 to-green-50 hover:from-emerald-100 hover:to-green-100 rounded-xl border-2 border-emerald-200 hover:border-emerald-400 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                >
                  <div className="flex items-center space-x-3">
                    <MessageCircle className="w-6 h-6 text-emerald-600" />
                    <div>
                      <p className="text-xs text-gray-500 font-medium">Falar com</p>
                      <p className="font-bold text-gray-800">Analu</p>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}