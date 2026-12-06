import { ComponentType, CSSProperties, useEffect, useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';

// "Como funciona" com rolagem: a foto do serviço começa atrás de um vidro embaçado
// e fica cristalina conforme a pessoa rola; os 4 passos trocam ao lado.
// Leve: só mexe em opacidade e transform (o desfoque é uma camada fixa que some).
// Quem pede menos movimento no aparelho vê uma lista simples.

export type Passo = { icone: ComponentType<{ className?: string }>; titulo: string; texto: string };

export type Efeito = 'vapor' | 'espelho' | 'guarda-corpo' | 'fachada' | 'tempera';

interface Props {
  efeito?: Efeito;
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

// Reflexo de luz passando (usado em vários efeitos)
function Reflexo() {
  return (
    <div
      className="absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent pointer-events-none"
      style={{ transform: 'translateX(calc(var(--p) * 400%)) skewX(-20deg)' }}
      aria-hidden="true"
    />
  );
}

function FotoBase({ imagem, alt }: { imagem: string; alt: string }) {
  return (
    <img
      src={imagem}
      alt={alt}
      loading="lazy"
      decoding="async"
      className="absolute inset-0 w-full h-full object-cover will-change-transform"
      style={{ transform: 'scale(calc(1.18 - var(--p) * 0.18))' }}
    />
  );
}

function Visual({ efeito, imagem, alt }: { efeito: Efeito; imagem: string; alt: string }) {
  // Box: vapor no vidro que vai sumindo
  if (efeito === 'vapor') {
    return (
      <>
        <FotoBase imagem={imagem} alt={alt} />
        <img src={imagem} alt="" aria-hidden="true" loading="lazy" decoding="async"
          className="absolute inset-0 w-full h-full object-cover blur-xl scale-110"
          style={{ opacity: 'calc(1 - var(--p) * 1.6)' }} />
        <div className="absolute inset-0 bg-white/25" style={{ opacity: 'calc(1 - var(--p) * 1.6)' }} aria-hidden="true" />
        <Reflexo />
      </>
    );
  }

  // Espelhos: a câmera anda em direção a um espelho redondo (leve 3D), "entra" nele
  // e o reflexo se abre em círculo mostrando a foto da Vitral. Foto da sala: Pexels (uso livre).
  if (efeito === 'espelho') {
    const sala = 'https://images.pexels.com/photos/17336958/pexels-photo-17336958.jpeg?auto=compress&cs=tinysrgb&w=1400';
    const abertura = 'calc(max(0, var(--p) - 0.3) * 230%)';
    return (
      <div className="absolute inset-0" style={{ perspective: '900px' }}>
        <img src={sala} alt="" aria-hidden="true" loading="lazy" decoding="async"
          className="absolute inset-0 w-full h-full object-cover will-change-transform"
          style={{
            transformOrigin: '50% 45%',
            transform: 'rotateY(calc((1 - min(1, var(--p) * 2)) * 10deg)) scale(calc(1 + min(var(--p), 0.7) * 6))',
          }} />
        <img src={imagem} alt={alt} loading="lazy" decoding="async"
          className="absolute inset-0 w-full h-full object-cover will-change-transform"
          style={{
            clipPath: `ellipse(${abertura} ${abertura} at 50% 45%)`,
            transform: 'scale(calc(1.35 - max(0, var(--p) - 0.3) * 0.5))',
          }} />
        <Reflexo />
      </div>
    );
  }

  // Guarda-corpo: câmera "caminha" pela varanda, passa para a vista de lado e termina na foto da Vitral
  // (fotos do Pexels, uso livre)
  if (efeito === 'guarda-corpo') {
    const pexels = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;
    return (
      <>
        <img src={pexels(6933770)} alt="" aria-hidden="true" loading="lazy" decoding="async"
          className="absolute inset-0 w-full h-full object-cover will-change-transform"
          style={{ transformOrigin: '62% 52%', transform: 'scale(calc(1 + var(--p) * 2.2))', opacity: 'calc(1 - (var(--p) - 0.3) * 7)' }} />
        <img src={pexels(39053287)} alt="" aria-hidden="true" loading="lazy" decoding="async"
          className="absolute inset-0 w-full h-full object-cover will-change-transform"
          style={{ transform: 'scale(1.25) translateX(calc((var(--p) - 0.3) * -14%))', opacity: 'calc(min((var(--p) - 0.28) * 7, (0.72 - var(--p)) * 7))' }} />
        <img src={imagem} alt={alt} loading="lazy" decoding="async"
          className="absolute inset-0 w-full h-full object-cover will-change-transform"
          style={{ transform: 'scale(calc(1.2 - max(0, var(--p) - 0.68) * 0.6))', opacity: 'calc((var(--p) - 0.66) * 7)' }} />
        <Reflexo />
      </>
    );
  }

  // Fachadas: grade de vidros espelhados que clareiam em diagonal
  if (efeito === 'fachada') {
    const colunas = 4;
    const linhas = 3;
    return (
      <>
        <FotoBase imagem={imagem} alt={alt} />
        <div className="absolute inset-0 grid grid-cols-4 grid-rows-3" aria-hidden="true">
          {Array.from({ length: colunas * linhas }, (_, k) => {
            const atraso = (((k % colunas) + Math.floor(k / colunas)) / (colunas + linhas - 2)) * 0.7;
            return (
              <div key={k}
                className="border border-white/25 bg-gradient-to-br from-navy-700/90 via-cyan-700/60 to-sky-300/50"
                style={{ opacity: `calc(1 - (var(--p) - ${atraso.toFixed(3)}) * 5)` }} />
            );
          })}
        </div>
        <Reflexo />
      </>
    );
  }

  // Vidro temperado: sai do forno avermelhado, esfria para azul e fica cristalino
  return (
    <>
      <FotoBase imagem={imagem} alt={alt} />
      <div className="absolute inset-0 bg-gradient-to-t from-orange-600 via-amber-500 to-red-500 mix-blend-color"
        style={{ opacity: 'calc(1 - var(--p) * 2.2)' }} aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-orange-500/70 to-transparent mix-blend-screen"
        style={{ opacity: 'calc(1 - var(--p) * 2.2)' }} aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/50 to-sky-200/30"
        style={{ opacity: 'calc(min(var(--p) * 3, (1 - var(--p)) * 2.5) * 0.7)' }} aria-hidden="true" />
      <Reflexo />
    </>
  );
}

export default function ComoFunciona(props: Props) {
  const { efeito = 'vapor', passos, imagem, alt, linkWhatsApp } = props;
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
            <Visual efeito={efeito} imagem={imagem} alt={alt} />
          </div>
        </div>
      </div>
    </section>
  );
}
