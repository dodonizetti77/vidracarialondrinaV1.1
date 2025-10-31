import { MapPin, Phone, Mail, Clock, Facebook, Instagram, MessageCircle, Star } from 'lucide-react';

export default function Footer() {
  const googleReviews = [
    {
      name: "Maria Silva",
      rating: 5,
      comment: "Excelente atendimento! O box do meu banheiro ficou perfeito. Recomendo muito!",
      date: "Há 2 semanas"
    },
    {
      name: "João Santos",
      rating: 5,
      comment: "Profissionais muito competentes. Instalaram espelhos na minha casa com muita qualidade.",
      date: "Há 1 mês"
    },
    {
      name: "Ana Paula",
      rating: 5,
      comment: "Melhor vidraçaria de Londrina! Preço justo e trabalho impecável.",
      date: "Há 3 semanas"
    },
    {
      name: "Carlos Eduardo",
      rating: 5,
      comment: "Fachada de vidro ficou linda! Equipe pontual e muito cuidadosa.",
      date: "Há 1 semana"
    }
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white" role="contentinfo">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                <div className="text-white font-bold text-xl">VL</div>
              </div>
              <div>
                <h3 className="text-xl font-bold">Vitral Vidros</h3>
                <p className="text-sm text-gray-400">Vidraçaria Londrina</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Há mais de 20 anos oferecendo as melhores soluções em vidros para Londrina e região.
              Qualidade, compromisso e inovação em cada projeto.
            </p>
            <div className="flex space-x-3">
              <a
                href="https://www.facebook.com/Vitralvidros2012"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/vidracarialondrina_vitral/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/5543999227490"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-cyan-400">Serviços</h4>
            <ul className="space-y-2 text-sm">
              {[
                'Box para Banheiro',
                'Espelhos Decorativos',
                'Fachadas de Vidro',
                'Portas Automáticas',
                'Vidro Temperado',
                'Guarda-Corpo de Vidro',
                'Divisórias de Vidro',
                'Películas para Vidros'
              ].map((service, index) => (
                <li key={index} className="text-gray-300 hover:text-cyan-400 transition-colors cursor-pointer">
                  • {service}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-cyan-400">Contato</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3 text-gray-300">
                <MapPin className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>Av São João, 3496<br />Londrina, Paraná</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <a href="tel:+554333398958" className="text-gray-300 hover:text-cyan-400 transition-colors">
                  (43) 3339-8958
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <MessageCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <div className="space-y-1">
                  <a href="https://wa.me/5543999227490" className="text-gray-300 hover:text-green-400 transition-colors block">
                    (43) 9.9922-7490
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3 text-gray-300">
                <Clock className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>
                  Seg - Sex: 8h às 18h<br />
                  Sáb: 8h às 12h
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-cyan-400">Diferenciais</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start space-x-2">
                <Star className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span>Mais de 20 anos de experiência</span>
              </li>
              <li className="flex items-start space-x-2">
                <Star className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span>Parcelamento em até 18x sem juros</span>
              </li>
              <li className="flex items-start space-x-2">
                <Star className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span>Equipe especializada e qualificada</span>
              </li>
              <li className="flex items-start space-x-2">
                <Star className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span>Garantia de qualidade</span>
              </li>
              <li className="flex items-start space-x-2">
                <Star className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span>Atendimento personalizado</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <h4 className="text-lg font-bold mb-6 text-center text-cyan-400">Avaliações Google</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {googleReviews.map((review, index) => (
              <div
                key={index}
                className="bg-gray-800 rounded-lg p-4 hover:bg-gray-750 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <div className="flex items-center justify-between mb-2">
                  <h5 className="font-semibold text-sm">{review.name}</h5>
                  <div className="flex">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-gray-300 mb-2">{review.comment}</p>
                <p className="text-xs text-gray-500">{review.date}</p>
              </div>
            ))}
          </div>
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-2 bg-gray-800 px-6 py-3 rounded-full">
              <Star className="w-5 h-5 text-yellow-400 fill-current" />
              <span className="font-bold text-lg">4.8</span>
              <span className="text-gray-400">/ 5.0</span>
              <span className="text-gray-400 ml-2">(150+ avaliações)</span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="mb-8">
            <h4 className="text-lg font-bold mb-4 text-center text-cyan-400">Nossa Localização</h4>
            <div className="rounded-xl overflow-hidden shadow-2xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3654.0765!2d-51.1669!3d-23.3171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ecd0e0c0c0c0c1%3A0x0!2sAv.%20S%C3%A3o%20Jo%C3%A3o%2C%203496%20-%20Londrina%2C%20PR!5e0!3m2!1spt-BR!2sbr!4v1234567890"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              ></iframe>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col items-center justify-center gap-4 text-center">
            <p className="text-gray-400 text-sm">
              © 2013 / {new Date().getFullYear()} Vitral Vidros - Vidraçaria Londrina. Todos os direitos reservados.
            </p>
            <a
              href="https://www.rexweb.com.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors duration-300 group"
            >
              <span className="text-sm">Criado por RexWeb</span>
              <img
                src="https://i.postimg.cc/B6TqkhWp/logo-rexweb.png"
                alt="RexWeb Logo"
                className="h-8 w-auto transition-transform duration-300 group-hover:scale-110"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}