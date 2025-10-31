import { useState } from 'react';
import { Phone, Clock, MessageCircle, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `Olá! Gostaria de solicitar um orçamento.%0A%0ANome: ${formData.name}%0AEmail: ${formData.email}%0ATelefone: ${formData.phone}%0AServiço: ${formData.service}%0AMensagem: ${formData.message}`;
    window.open(`https://wa.me/5543999227490?text=${whatsappMessage}`, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="pt-24 pb-16">
      <div className="bg-gradient-to-br from-navy-800 via-navy-700 to-navy-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full mb-6 border border-white/20">
            <MessageCircle className="w-5 h-5 text-primary-400" />
            <span className="font-semibold">Fale Conosco</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Entre em Contato
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Estamos prontos para transformar seu projeto em realidade
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-8 text-gray-800">
              Solicite Seu Orçamento
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nome Completo *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors"
                  placeholder="Seu nome"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  E-mail *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors"
                  placeholder="seu@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Telefone *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors"
                  placeholder="(43) 99999-9999"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Serviço de Interesse *
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors"
                >
                  <option value="">Selecione um serviço</option>
                  <option value="Box para Banheiro">Box para Banheiro</option>
                  <option value="Espelhos">Espelhos</option>
                  <option value="Fachadas de Vidro">Fachadas de Vidro</option>
                  <option value="Portas Automáticas">Portas Automáticas</option>
                  <option value="Vidro Temperado">Vidro Temperado</option>
                  <option value="Vidro Termo-Acústico">Vidro Termo-Acústico</option>
                  <option value="Divisórias">Divisórias de Vidro</option>
                  <option value="Guarda-Corpo">Guarda-Corpo de Vidro</option>
                  <option value="Outros">Outros</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Mensagem *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors resize-none"
                  placeholder="Descreva seu projeto ou dúvida"
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                {submitted ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    <span>Enviado com Sucesso!</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Enviar via WhatsApp</span>
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-8 text-gray-800">
                Informações de Contato
              </h2>

              <div className="space-y-6">

                <div className="flex items-start space-x-4 p-6 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-800 mb-1">Telefone</h3>
                    <a href="tel:+554333398958" className="text-cyan-600 hover:text-cyan-700 font-semibold">
                      (43) 3339-8958
                    </a>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-xl text-gray-800 mb-4 flex items-center">
                    <MessageCircle className="w-6 h-6 text-green-600 mr-2" />
                    Atendimento via WhatsApp
                  </h3>
                  <div className="grid grid-cols-1 gap-4">
                    <a
                      href="https://wa.me/554333398958"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative overflow-hidden flex items-center justify-between p-5 bg-gradient-to-r from-green-50 to-emerald-50 hover:from-green-100 hover:to-emerald-100 rounded-2xl border-2 border-green-200 hover:border-green-400 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                          <MessageCircle className="w-7 h-7 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 font-medium">Falar com</p>
                          <p className="text-xl font-bold text-gray-800">Karina</p>
                          <p className="text-xs text-green-600 font-semibold">(43) 3339-8958</p>
                        </div>
                      </div>
                      <div className="text-green-600 group-hover:translate-x-2 transition-transform duration-300">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </a>

                    <a
                      href="https://wa.me/5543999227490"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative overflow-hidden flex items-center justify-between p-5 bg-gradient-to-r from-emerald-50 to-green-50 hover:from-emerald-100 hover:to-green-100 rounded-2xl border-2 border-emerald-200 hover:border-emerald-400 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                          <MessageCircle className="w-7 h-7 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 font-medium">Falar com</p>
                          <p className="text-xl font-bold text-gray-800">Analu</p>
                          <p className="text-xs text-emerald-600 font-semibold">(43) 9.9922-7490</p>
                        </div>
                      </div>
                      <div className="text-emerald-600 group-hover:translate-x-2 transition-transform duration-300">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-6 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-800 mb-1">Horário de Atendimento</h3>
                    <p className="text-gray-600">
                      Segunda a Sexta: 8h às 18h<br />
                      Sábado: 8h às 12h<br />
                      Domingo: Fechado
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-gray-50 to-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-gray-800">
              Vidraçaria em Londrina - Especialistas em Soluções em Vidro
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
              <p className="text-lg leading-relaxed">
                A <strong>Vitral Vidros</strong> é uma <strong>vidraçaria em Londrina</strong> com mais de 20 anos de experiência no mercado, oferecendo <strong>soluções completas em vidro</strong> para residências, comércios e empresas. Localizados na Av São João, atendemos toda a região de Londrina e cidades vizinhas com qualidade, segurança e profissionalismo.
              </p>
              <p className="text-lg leading-relaxed">
                Somos especializados em <strong>box para banheiro</strong>, <strong>espelhos sob medida</strong>, <strong>fachadas de vidro</strong>, <strong>portas automáticas</strong>, <strong>guarda-corpo de vidro</strong>, <strong>janelas de vidro temperado</strong>, <strong>divisórias corporativas</strong> e muito mais. Trabalhamos apenas com produtos certificados e oferecemos garantia em todos os nossos serviços.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
                  <h3 className="text-xl font-bold text-primary-600 mb-3">Nossos Serviços</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Box para banheiro em vidro temperado</li>
                    <li>• Espelhos decorativos e convencionais</li>
                    <li>• Fachadas de vidro para estabelecimentos</li>
                    <li>• Portas automáticas de vidro</li>
                    <li>• Guarda-corpo e corrimão de vidro</li>
                    <li>• Janelas de vidro temperado</li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
                  <h3 className="text-xl font-bold text-navy-600 mb-3">Nossos Diferenciais</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Mais de 20 anos de experiência</li>
                    <li>• Equipe especializada e treinada</li>
                    <li>• Materiais premium certificados</li>
                    <li>• Garantia de qualidade</li>
                    <li>• Parcelamento em até 18x sem juros</li>
                    <li>• Atendimento personalizado</li>
                  </ul>
                </div>
              </div>
              <p className="text-lg leading-relaxed">
                Seja para um projeto residencial ou comercial, a <strong>Vitral Vidros</strong> oferece <strong>orçamento gratuito</strong>, medição no local e instalação profissional. Entre em contato conosco pelo <strong>WhatsApp (43) 9.9922-7490</strong> ou pelo telefone <strong>(43) 3339-8958</strong> e transforme seu ambiente com a qualidade e segurança que só uma <strong>vidraçaria experiente em Londrina</strong> pode oferecer.
              </p>
              <div className="bg-primary-50 p-6 rounded-2xl border-2 border-primary-200 mt-8">
                <p className="text-center text-lg font-semibold text-primary-800">
                  Atendemos Londrina e região: Gleba Palhano, Lago Parque, Heimtal, Jardim Piza, Centro, Universitário e todos os bairros de Londrina-PR.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}