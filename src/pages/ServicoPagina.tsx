import { useEffect } from 'react';
import { CheckCircle2, MessageCircle, Ruler, FileText, Wrench } from 'lucide-react';
import ComoFunciona from '../components/ComoFunciona';
import type { Passo, Efeito } from '../components/ComoFunciona';
import SEOHead from '../components/SEOHead';
import servicos from '../servicos.json';
import { otimizada } from '../imagem';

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
  efeito?: Efeito;
  sobre?: string[];
  modelos?: string[][];
  cuidados?: string[];
};

// imagem otimizada para a tela (o JSON guarda o link original, usado no compartilhamento)
export const SERVICOS = (servicos as Servico[]).map((s) => ({ ...s, imagem: otimizada(s.imagem, 1200) }));

// Passo a passo do atendimento (igual para todos os serviços)
const PASSOS: Passo[] = [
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

// A caixa que está no meio da tela ganha a borda colorida ("você está lendo aqui").
function useCaixaLendo(chave: string) {
  useEffect(() => {
    const caixas = document.querySelectorAll<HTMLElement>('.caixa');
    const obs = new IntersectionObserver(
      (itens) => itens.forEach((e) => e.target.classList.toggle('ativa', e.isIntersecting)),
      { rootMargin: '-42% 0px -42% 0px' },
    );
    caixas.forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, [chave]);
}

export default function ServicoPagina({ servico, onAbrirServico }: Props) {
  useCaixaLendo(servico.slug);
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

      <ComoFunciona
        efeito={servico.efeito}
        imagem={servico.imagem}
        alt={`${servico.nome} em Londrina - Vitral Vidros`}
        passos={PASSOS}
        linkWhatsApp={`https://wa.me/${WHATSAPP}?text=${mensagem}`}
      />

      {servico.sobre && (
        <section className="bg-slate-100 py-16">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Sobre o serviço</h2>
            <div className="space-y-5">
              {servico.sobre.map((par) => (
                <p key={par.slice(0, 30)} className="caixa text-lg text-gray-700 leading-relaxed">
                  {par}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      {servico.modelos && (
        <section className="bg-white py-16">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Modelos e opções</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {servico.modelos.map(([nome, desc]) => (
                <div key={nome} className="caixa caixa-clara">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{nome}</h3>
                  <p className="text-gray-600">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {servico.cuidados && (
        <section className="bg-slate-100 py-16">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Cuidados e limpeza</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {servico.cuidados.map((c) => (
                <div key={c} className="caixa flex items-start gap-3 text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-primary-500 flex-shrink-0 mt-1" />
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-white py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Perguntas frequentes</h2>
          <div className="space-y-6">
            {servico.perguntas.map(([pergunta, resposta]) => (
              <div key={pergunta} className="caixa caixa-clara">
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
