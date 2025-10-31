import { Award, Users, Target, Heart, TrendingUp, Shield, CheckCircle } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Heart,
      title: "Compromisso",
      description: "Compromisso total com a satisfação e segurança de nossos clientes"
    },
    {
      icon: Award,
      title: "Qualidade",
      description: "Produtos certificados e serviços executados com excelência"
    },
    {
      icon: Users,
      title: "Atendimento",
      description: "Consultoria personalizada e suporte em todas as etapas"
    },
    {
      icon: Shield,
      title: "Confiança",
      description: "Transparência e honestidade em cada negociação"
    }
  ];

  const milestones = [
    {
      year: "2003",
      title: "Fundação",
      description: "Início das atividades focadas em vidraçaria residencial"
    },
    {
      year: "2008",
      title: "Expansão",
      description: "Ampliação para projetos comerciais e corporativos"
    },
    {
      year: "2015",
      title: "Modernização",
      description: "Investimento em tecnologia e novos equipamentos"
    },
    {
      year: "2023",
      title: "Consolidação",
      description: "Referência em Londrina com mais de 5.000 projetos executados"
    }
  ];

  const achievements = [
    { number: "20+", label: "Anos de Experiência" },
    { number: "5000+", label: "Projetos Concluídos" },
    { number: "98%", label: "Clientes Satisfeitos" },
    { number: "50+", label: "Colaboradores" }
  ];

  return (
    <div className="pt-24">
      <div className="bg-gradient-to-br from-navy-800 via-navy-700 to-navy-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full mb-6 border border-white/20">
            <Users className="w-5 h-5 text-primary-400" />
            <span className="font-semibold">Nossa História</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Sobre a Vitral Vidros
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Mais de duas décadas transformando ambientes com soluções inovadoras em vidro
          </p>
        </div>
      </div>

      <div className="bg-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                Excelência em Cada Projeto
              </h2>
              <p className="text-xl text-gray-600">
                Resultados que comprovam nossa dedicação e qualidade
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {achievements.map((item, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-primary-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-center border border-primary-100"
                >
                  <div className="text-5xl md:text-6xl font-bold text-primary-600 mb-4">
                    {item.number}
                  </div>
                  <p className="text-gray-700 font-semibold">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-20">
              <Target className="w-8 h-8 mx-auto mb-6 text-gray-900" />
              <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-8">
                Nossa Missão
              </h2>
              <p className="text-xl md:text-2xl text-gray-700 leading-relaxed font-light">
                Oferecer soluções completas em vidros com qualidade superior, atendimento personalizado e tecnologia de ponta, transformando projetos em realidade e superando expectativas em Londrina e região.
              </p>
            </div>
          </div>

          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border-2 border-gray-900 rounded-full group-hover:bg-gray-900 transition-colors duration-300">
                <Shield className="w-8 h-8 text-gray-900 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-2xl font-light mb-4 text-gray-900">
                Nossa Visão
              </h3>
              <p className="text-gray-600 leading-relaxed font-light">
                Ser reconhecida como a melhor e mais completa vidraçaria do Paraná, referência em qualidade, inovação e excelência.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border-2 border-gray-900 rounded-full group-hover:bg-gray-900 transition-colors duration-300">
                <TrendingUp className="w-8 h-8 text-gray-900 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-2xl font-light mb-4 text-gray-900">
                Nosso Propósito
              </h3>
              <p className="text-gray-600 leading-relaxed font-light">
                Transformar ambientes com inovação, tecnologia e compromisso com cada cliente.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">

        <div className="mb-20">
          <h2 className="text-4xl font-bold mb-12 text-gray-800 text-center">
            Nossos Valores
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-20">
          <h2 className="text-4xl font-bold mb-12 text-gray-800 text-center">
            Nossa Trajetória
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary-500 to-primary-600" />
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex items-center mb-12 ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  <div className="w-5/12" />
                  <div className="w-2/12 flex justify-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg z-10">
                      {milestone.year}
                    </div>
                  </div>
                  <div className="w-5/12">
                    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                      <h3 className="text-xl font-bold mb-2 text-gray-800">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-3xl p-12">
          <h2 className="text-4xl font-bold mb-8 text-gray-800 text-center">
            Por Que Somos Diferentes?
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {[
              "Equipe altamente qualificada com treinamento contínuo",
              "Produtos certificados e com garantia de qualidade",
              "Atendimento personalizado do início ao fim do projeto",
              "Tecnologia de ponta em equipamentos e processos",
              "Parcelamento facilitado em até 18x sem juros",
              "Pontualidade e compromisso com prazos",
              "Suporte pós-venda e manutenção especializada",
              "Parceria com os melhores fornecedores do mercado"
            ].map((item, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-lg text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-navy-800 via-navy-700 to-navy-800 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <TrendingUp className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-6">
            Faça Parte da Nossa História
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Junte-se aos milhares de clientes satisfeitos que confiaram em nossos serviços
          </p>
          <a
            href="https://wa.me/5543999227490"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            Solicitar Orçamento
          </a>
        </div>
      </div>
    </div>
  );
}