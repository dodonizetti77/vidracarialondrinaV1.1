import { CheckCircle2, MessageCircle, Ruler, FileText, Wrench } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import SEOHead from '../components/SEOHead';
import servicos from '../servicos.json';

const SITE = 'https://www.vidracarialondrina.com.br';
const WHATSAPP = '5543999227490';

export type Servico = {
  slug: string;
  nome: string;
  titulo: string;
  descricao: string;
  h1: string;
  intro: string;
  imagem: string;
  itens: string[];
  perguntas: string[][];
};

export const SERVICOS = servicos as Servico[];

// Passo a passo do atendimento (igual para todos os serviços)
const PASSOS = [
  { icone: MessageCircle, titulo: 'Chame no WhatsApp', texto: 'Mande uma foto do local e as medidas aproximadas.' },
  { icone: Ruler, titulo: 'Medição no local', texto: 'A gente vai até você e tira a medida certa.' },
  { icone: FileText, titulo: 'Orçamento grátis', texto: 'Você recebe o valor, com parcelamento em até 18x.' },
  { icone: Wrench, titulo: 'Instalação', texto: 'Nossa equipe instala e deixa tudo pronto.' },
];

export function servicoDoEndereco(caminho: string): Servico | undefined {
  const slug = caminho.replace(/^\/+|\/+$/g, '');
  return SERVICOS.find((s) => s.slug === slug);
}

interface Props {
  servico: Servico;
  onAbrirServico: (slug: string) => void;
}

export default function ServicoPagina({ servico, onAbrirServico }: Props) {
  const mensagem = encodeURIComponent(`Olá! Vim pelo site e quero um orçamento de ${servico.nome.toLowerCase()}.`);
  const outros = SERVICOS.filter((s) => s.slug !== servico.slug);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: servico.nome,
        description: servico.descricao,
        areaServed: { '@type': 'City', name: 'Londrina' },
        provider: { '@type': 'LocalBusiness', name: 'Vitral Vidros', telephone: '+55-43-3339-8958', url: SITE },
      },
      {
        '@type': 'FAQPage',
        mainEntity: servico.perguntas.map(([pergunta, resposta]) => ({
          '@type': 'Question',
          name: pergunta,
          acceptedAnswer: { '@type': 'Answer', text: resposta },
        })),
      },
    ],
  };

  return (
    <div className="pt-24 pb-16">
      <SEOHead
        title={servico.titulo}
        description={servico.descricao}
        keywords={`${servico.nome.toLowerCase()} londrina, vidraçaria londrina, vitral vidros`}
        canonical={`${SITE}/${servico.slug}`}
        ogImage={servico.imagem}
        schema={schema}
      />

      <section className="bg-gradient-to-br from-navy-800 via-navy-700 to-navy-800 text-white py-16">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{servico.h1}</h1>
          <p className="text-lg md:text-xl text-gray-200">{servico.intro}</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row gap-12 items-center max-w-6xl mx-auto">
          <img
            src={servico.imagem}
            alt={`${servico.nome} em Londrina - Vitral Vidros`}
            className="w-full lg:w-1/2 h-80 object-cover rounded-3xl shadow-2xl"
            loading="lazy"
          />
          <div className="lg:w-1/2 space-y-4">
            <h2 className="text-3xl font-bold text-gray-800">O que fazemos</h2>
            {servico.itens.map((item) => (
              <div key={item} className="flex items-start space-x-3">
                <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
            <a
              href={`https://wa.me/${WHATSAPP}?text=${mensagem}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-lg transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Pedir orçamento pelo WhatsApp
            </a>
            <p className="text-sm text-gray-500">Orçamento grátis · Parcelamento em até 18x</p>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-navy-800 via-navy-700 to-navy-800 text-white py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Como funciona</h2>
          <p className="text-center text-gray-300 mb-14">Do primeiro contato até a instalação, em 4 passos</p>
          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="hidden md:block absolute top-10 left-[12%] right-[12%] h-1 bg-gradient-to-r from-primary-400 via-cyan-300 to-green-400 rounded-full opacity-60" />
            {PASSOS.map((passo, i) => (
              <AnimatedSection key={passo.titulo} delay={i * 200}>
                <div className="relative text-center group">
                  <div className="relative mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-primary-500 to-cyan-500 flex items-center justify-center shadow-xl ring-8 ring-navy-800 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <passo.icone className="w-9 h-9 text-white" />
                    <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white text-navy-800 font-bold flex items-center justify-center shadow">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold">{passo.titulo}</h3>
                  <p className="mt-2 text-gray-300">{passo.texto}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <div className="text-center mt-14">
            <a
              href={`https://wa.me/${WHATSAPP}?text=${mensagem}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5" />
              Começar pelo passo 1
            </a>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Perguntas frequentes</h2>
          <div className="space-y-6">
            {servico.perguntas.map(([pergunta, resposta]) => (
              <div key={pergunta} className="bg-white p-6 rounded-2xl shadow">
                <h3 className="font-semibold text-gray-800 mb-2">{pergunta}</h3>
                <p className="text-gray-600">{resposta}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Outros serviços em Londrina</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {outros.map((s) => (
            <a
              key={s.slug}
              href={`/${s.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onAbrirServico(s.slug);
              }}
              className="px-5 py-2 rounded-full border border-primary-500 text-primary-700 hover:bg-primary-50"
            >
              {s.nome}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
