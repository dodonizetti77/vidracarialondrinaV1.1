import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const videos = [
  'IBQNlOx_BbI',
  'gXrNKaMTJbU'
];

interface VideoPlayerProps {
  position?: 'slider' | 'fixed';
}

export default function VideoPlayer({ position = 'fixed' }: VideoPlayerProps) {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  // só carrega o YouTube quando o vídeo aparece na tela (antes carregava 2 players logo de cara,
  // mesmo o que fica escondido no celular/computador). Até lá mostra a capa do vídeo, bem leve.
  const caixa = useRef<HTMLDivElement>(null);
  const [naTela, setNaTela] = useState(false);

  useEffect(() => {
    const el = caixa.current;
    if (!el || naTela) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNaTela(true);
          obs.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [naTela]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentVideoIndex((prev) => (prev + 1) % videos.length);
      setIsLoading(true);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleToggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  if (position === 'slider') {
    return (
      <div className="w-full mx-auto">
        <div className="relative bg-navy-900 rounded-lg shadow-xl overflow-hidden">
          <div ref={caixa} className="relative aspect-[9/16] bg-black">
            {naTela && isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-navy-900">
                <div className="animate-spin rounded-full h-8 w-8 border-3 border-primary-400 border-t-transparent"></div>
              </div>
            )}

            {!naTela && (
              <img
                src={`https://i.ytimg.com/vi/${videos[currentVideoIndex]}/hqdefault.jpg`}
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            )}
            {naTela && (<iframe
              ref={iframeRef}
              key={currentVideoIndex}
              src={`https://www.youtube.com/embed/${videos[currentVideoIndex]}?autoplay=1&mute=1&loop=1&playlist=${videos[currentVideoIndex]}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1`}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              onLoad={handleLoad}
              style={{ border: 'none' }}
            />)}
          </div>

          <div className="absolute bottom-3 left-3 flex space-x-1 z-20">
            {videos.map((_, index) => (
              <div
                key={index}
                className={`h-0.5 rounded-full transition-all duration-300 ${
                  index === currentVideoIndex
                    ? 'w-6 bg-primary-400'
                    : 'w-3 bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed right-4 md:right-8 top-32 z-40 w-64 md:w-80 group">
      <div className="relative bg-navy-900 rounded-2xl shadow-2xl overflow-hidden border-3 border-primary-400">
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-primary-500 to-primary-600 px-4 py-2 z-10">
          <p className="text-white text-xs md:text-sm font-bold text-center">
            Veja nossos trabalhos
          </p>
          <p className="text-white text-xs text-center opacity-90">
            Qualidade e elegância em cada projeto
          </p>
        </div>

        <div ref={caixa} className="relative pt-14 aspect-[9/16] bg-black">
          {naTela && isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-navy-900">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-400 border-t-transparent"></div>
            </div>
          )}

          {!naTela && (
              <img
                src={`https://i.ytimg.com/vi/${videos[currentVideoIndex]}/hqdefault.jpg`}
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            )}
            {naTela && (<iframe
            ref={iframeRef}
            key={currentVideoIndex}
            src={`https://www.youtube.com/embed/${videos[currentVideoIndex]}?autoplay=1&mute=${isMuted ? 1 : 0}&loop=1&playlist=${videos[currentVideoIndex]}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1`}
            className="absolute inset-0 w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            onLoad={handleLoad}
            style={{ border: 'none' }}
          />)}
        </div>

        <button
          onClick={handleToggleMute}
          className="absolute bottom-4 right-4 bg-black/60 hover:bg-black/80 backdrop-blur-sm p-2 rounded-full transition-all duration-300 z-20"
          aria-label={isMuted ? 'Ativar som' : 'Desativar som'}
        >
          {isMuted ? (
            <VolumeX className="w-5 h-5 text-white" />
          ) : (
            <Volume2 className="w-5 h-5 text-white" />
          )}
        </button>

        <div className="absolute bottom-4 left-4 flex space-x-1 z-20">
          {videos.map((_, index) => (
            <div
              key={index}
              className={`h-1 rounded-full transition-all duration-300 ${
                index === currentVideoIndex
                  ? 'w-8 bg-primary-400'
                  : 'w-4 bg-white/40'
              }`}
            />
          ))}
        </div>

        <div className="absolute bottom-14 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-4 py-3 z-10">
          <button
            onClick={() => window.open('https://wa.me/5543999227490', '_blank')}
            className="w-full bg-primary-500 hover:bg-primary-600 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 text-sm shadow-lg"
          >
            Quero um Orçamento
          </button>
        </div>
      </div>
    </div>
  );
}
