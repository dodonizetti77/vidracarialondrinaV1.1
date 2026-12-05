import { ComponentType, CSSProperties, useEffect, useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';

// "Como funciona" com rolagem: a foto do serviço começa atrás de um vidro embaçado
// e fica cristalina conforme a pessoa rola; os 4 passos trocam ao lado.
// Leve: só mexe em opacidade e transform (o desfoque é uma camada fixa que some).
// Quem pede menos movimento no aparelho vê uma lista simples.

export type Passo = { icone: ComponentType<{ className?: string }>; titulo: string; texto: string };

interface Props {
  passos: Passo[];
  imagem: string;
  alt: string;
  linkWhatsApp: string;
}

const pede_menos_movimento = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function BotaoWhatsApp({ link }: { link: string }) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-navy-800 font-semibold shadow-lg hover:bg-cyan-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-300 transition-colors"
    >
      <MessageCircle className="w-5 h-5 text-green-600" />
      Pedir orçamento pelo WhatsApp
    </a>
  );
}

function ListaSimples({ passos, imagem, alt, linkWhatsApp }: Props) {
  return (
    <section className="bg-navy-800 text-white py-20">
      <div className="container mx-auto px-4 max-w-5xl grid md:grid-cols-2 gap-12 items-center">
        <img src={imagem} alt={alt} className="w-full h-80 object-cover rounded-2xl" loading="lazy" />
        <div>
          <h2 className="font-serif text-4xl mb-8">Como funciona</h2>
          <ol className="space-y-6">
            {passos.map((p, i) => (
              <li key={p.titulo} className="flex gap-4">
                <span className="font-serif text-3xl text-cyan-300 w-8">{i + 1}</span>
                <div>
                  <h3 className="text-lg font-semibold">{p.titulo}</h3>
                  <p className="text-gray-300">{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <BotaoWhatsApp link={linkWhatsApp} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ComoFunciona(props: Props) {
  const { passos, imagem, alt, linkWhatsApp } = props;
  const caixa = useRef<HTMLDivElement>(null);
  const [ativo, setAtivo] = useState(0);
  const [simples] = useState(pede_menos_movimento);

  useEffect(() => {
    if (simples) return;
    let quadro = 0;
    const atualizar = () => {
      quadro = 0;
      const el = caixa.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const percurso = r.height - window.innerHeight;
      const p = percurso > 0 ? Math.min(1, Math.max(0, -r.top / percurso)) : 0;
      el.style.setProperty('--p', p.toFixed(4));
      setAtivo(Math.min(passos.length - 1, Math.floor(p * passos.length)));
    };
    const aoRolar = () => {
      if (!quadro) quadro = requestAnimationFrame(atualizar);
    };
    atualizar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    window.addEventListener('resize', aoRolar);
    return () => {
      window.removeEventListener('scroll', aoRolar);
      window.removeEventListener('resize', aoRolar);
      cancelAnimationFrame(quadro);
    };
  }, [simples, passos.length]);

  if (simples) return <ListaSimples {...props} />;

  const altura = { height: `${passos.length * 85 + 60}vh`, '--p': 0 } as CSSProperties;

  return (
    <section ref={caixa} className="relative bg-navy-800 text-white" style={altura} aria-label="Como funciona">
      <div className="sticky top-0 h-screen overflow-hidden pt-24 pb-8">
        <div className="container mx-auto px-4 max-w-6xl h-full flex flex-col md:flex-row md:items-center gap-8 md:gap-16">
          {/* Texto e progresso */}
          <div className="md:w-5/12 order-2 md:order-1">
            <h2 className="font-serif text-3xl md:text-5xl leading-tight mb-6 md:mb-10">Como funciona</h2>

            <div className="flex gap-6">
              <div className="relative w-[3px] rounded-full bg-white/15" aria-hidden="true">
                <div
                  className="absolute inset-x-0 top-0 rounded-full bg-gradient-to-b from-cyan-300 to-green-400"
                  style={{ height: 'calc(var(--p) * 100%)' }}
                />
              </div>

              <div className="relative flex-1 min-h-[11rem]">
                {passos.map((p, i) => (
                  <div
                    key={p.titulo}
                    className="absolute inset-0 transition-all duration-500 ease-out"
                    style={{
                      opacity: i === ativo ? 1 : 0,
                      transform: `translateY(${i === ativo ? 0 : i < ativo ? -16 : 16}px)`,
                    }}
                    aria-hidden={i !== ativo}
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-serif text-6xl md:text-7xl text-cyan-300 leading-none">{i + 1}</span>
                      <span className="text-white/50 text-sm">de {passos.length}</span>
                    </div>
                    <h3 className="mt-3 text-2xl md:text-3xl font-semibold">{p.titulo}</h3>
                    <p className="mt-2 text-gray-300 text-lg max-w-sm">{p.texto}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 md:mt-10">
              <BotaoWhatsApp link={linkWhatsApp} />
            </div>
          </div>

          {/* Foto atrás do vidro */}
          <div className="md:w-7/12 order-1 md:order-2 h-[38vh] md:h-[70vh] relative rounded-[2rem] overflow-hidden shadow-2xl ring-1 ring-white/20">
            <img
              src={imagem}
              alt={alt}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover will-change-transform"
              style={{ transform: 'scale(calc(1.18 - var(--p) * 0.18))' }}
            />
            {/* vidro embaçado: mesma foto desfocada por cima, que some com a rolagem */}
            <img
              src={imagem}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover blur-xl scale-110"
              style={{ opacity: 'calc(1 - var(--p) * 1.6)' }}
            />
            <div
              className="absolute inset-0 bg-white/25"
              style={{ opacity: 'calc(1 - var(--p) * 1.6)' }}
              aria-hidden="true"
            />
            {/* reflexo do vidro passando */}
            <div
              className="absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent skew-x-[-20deg] pointer-events-none"
              style={{ transform: 'translateX(calc(var(--p) * 400%)) skewX(-20deg)' }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
