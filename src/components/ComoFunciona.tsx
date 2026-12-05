import { ComponentType } from 'react';
import { MessageCircle } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

// 5 modelos da seção "Como funciona" para o dono escolher (um por página de serviço).
// Depois da escolha, fica só o modelo escolhido.

export type Passo = { icone: ComponentType<{ className?: string }>; titulo: string; texto: string };

interface Props {
  modelo: number;
  passos: Passo[];
  linkWhatsApp: string;
}

function Botao({ link, claro }: { link: string; claro?: boolean }) {
  return (
    <div className="text-center mt-14">
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 px-8 py-4 font-bold rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 ${
          claro ? 'bg-white text-navy-800 hover:bg-gray-100' : 'bg-green-600 hover:bg-green-700 text-white'
        }`}
      >
        <MessageCircle className="w-5 h-5" />
        Começar agora pelo WhatsApp
      </a>
    </div>
  );
}

function Titulo({ claro }: { claro?: boolean }) {
  return (
    <>
      <h2 className={`text-3xl md:text-4xl font-bold text-center mb-3 ${claro ? 'text-white' : 'text-gray-800'}`}>Como funciona</h2>
      <p className={`text-center mb-14 ${claro ? 'text-gray-300' : 'text-gray-500'}`}>Do primeiro contato até a instalação, em 4 passos</p>
    </>
  );
}

// Modelo 1 — Linha do tempo com ícones redondos (fundo escuro)
function Modelo1({ passos, linkWhatsApp }: Omit<Props, 'modelo'>) {
  return (
    <section className="bg-gradient-to-br from-navy-800 via-navy-700 to-navy-800 text-white py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <Titulo claro />
        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="hidden md:block absolute top-10 left-[12%] right-[12%] h-1 bg-gradient-to-r from-primary-400 via-cyan-300 to-green-400 rounded-full opacity-60" />
          {passos.map((p, i) => (
            <AnimatedSection key={p.titulo} delay={i * 200}>
              <div className="relative text-center group">
                <div className="relative mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-primary-500 to-cyan-500 flex items-center justify-center shadow-xl ring-8 ring-navy-800 transform group-hover:scale-110 transition-all duration-300">
                  <p.icone className="w-9 h-9 text-white" />
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white text-navy-800 font-bold flex items-center justify-center shadow">{i + 1}</span>
                </div>
                <h3 className="mt-6 text-xl font-bold">{p.titulo}</h3>
                <p className="mt-2 text-gray-300">{p.texto}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
        <Botao link={linkWhatsApp} claro />
      </div>
    </section>
  );
}

// Modelo 2 — Cartões de vidro fosco (efeito "vidro", combina com vidraçaria)
function Modelo2({ passos, linkWhatsApp }: Omit<Props, 'modelo'>) {
  return (
    <section className="relative overflow-hidden py-20 bg-gradient-to-br from-cyan-600 via-primary-600 to-navy-800">
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -right-10 w-96 h-96 bg-cyan-300/20 rounded-full blur-3xl" />
      <div className="relative container mx-auto px-4 max-w-6xl">
        <Titulo claro />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {passos.map((p, i) => (
            <AnimatedSection key={p.titulo} delay={i * 150}>
              <div className="h-full p-7 rounded-3xl bg-white/10 backdrop-blur-md border border-white/30 shadow-2xl text-white hover:bg-white/20 hover:-translate-y-2 transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  <p.icone className="w-10 h-10" />
                  <span className="text-5xl font-bold text-white/30">0{i + 1}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{p.titulo}</h3>
                <p className="text-white/80">{p.texto}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
        <Botao link={linkWhatsApp} claro />
      </div>
    </section>
  );
}

// Modelo 3 — Linha do tempo vertical, alternando lados
function Modelo3({ passos, linkWhatsApp }: Omit<Props, 'modelo'>) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <Titulo />
        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-green-500 md:-translate-x-1/2" />
          {passos.map((p, i) => (
            <AnimatedSection key={p.titulo} delay={i * 150}>
              <div className={`relative flex items-center mb-12 ${i % 2 ? 'md:flex-row-reverse' : ''}`}>
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white border-4 border-primary-500 flex items-center justify-center shadow-lg z-10">
                  <p.icone className="w-5 h-5 text-primary-600" />
                </div>
                <div className={`ml-20 md:ml-0 md:w-1/2 ${i % 2 ? 'md:pl-14' : 'md:pr-14 md:text-right'}`}>
                  <span className="text-sm font-semibold text-primary-600">PASSO {i + 1}</span>
                  <h3 className="text-xl font-bold text-gray-800 mt-1">{p.titulo}</h3>
                  <p className="text-gray-600 mt-1">{p.texto}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
        <Botao link={linkWhatsApp} />
      </div>
    </section>
  );
}

// Modelo 4 — Minimalista elegante: números grandes finos, sem caixas
function Modelo4({ passos, linkWhatsApp }: Omit<Props, 'modelo'>) {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <Titulo />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {passos.map((p, i) => (
            <AnimatedSection key={p.titulo} delay={i * 150}>
              <div className="border-t-2 border-gray-300 pt-6 hover:border-primary-500 transition-colors duration-500 group">
                <span className="block font-serif text-6xl text-gray-300 group-hover:text-primary-500 transition-colors duration-500">{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold tracking-wide uppercase text-gray-800">{p.titulo}</h3>
                <p className="mt-2 text-gray-500 leading-relaxed">{p.texto}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
        <Botao link={linkWhatsApp} />
      </div>
    </section>
  );
}

// Modelo 5 — Cartões brancos com borda colorida e seta entre eles
function Modelo5({ passos, linkWhatsApp }: Omit<Props, 'modelo'>) {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-primary-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <Titulo />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-stretch">
          {passos.map((p, i) => (
            <AnimatedSection key={p.titulo} delay={i * 150} className="relative">
              <div className="h-full p-[2px] rounded-2xl bg-gradient-to-br from-primary-400 via-cyan-400 to-green-400 hover:shadow-2xl transition-shadow duration-300">
                <div className="h-full bg-white rounded-2xl p-6 text-center">
                  <div className="mx-auto w-14 h-14 rounded-xl bg-primary-50 flex items-center justify-center mb-4">
                    <p.icone className="w-7 h-7 text-primary-600" />
                  </div>
                  <span className="text-xs font-bold text-primary-600 tracking-widest">PASSO {i + 1}</span>
                  <h3 className="text-lg font-bold text-gray-800 mt-1">{p.titulo}</h3>
                  <p className="text-gray-600 mt-2 text-sm">{p.texto}</p>
                </div>
              </div>
              {i < passos.length - 1 && (
                <span className="hidden md:flex absolute top-1/2 -right-5 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white shadow items-center justify-center text-primary-600 font-bold">→</span>
              )}
            </AnimatedSection>
          ))}
        </div>
        <Botao link={linkWhatsApp} />
      </div>
    </section>
  );
}

const MODELOS = [Modelo1, Modelo2, Modelo3, Modelo4, Modelo5];

export default function ComoFunciona({ modelo, passos, linkWhatsApp }: Props) {
  const Escolhido = MODELOS[(modelo - 1 + MODELOS.length) % MODELOS.length] || Modelo1;
  return <Escolhido passos={passos} linkWhatsApp={linkWhatsApp} />;
}
