/**
 * Rastreamento do WhatsApp (Piloto Automático de ADS).
 *
 * O que faz:
 *  1. Guarda o GCLID (de qual anúncio a pessoa veio) por 90 dias no navegador.
 *  2. Conta TODO clique para o WhatsApp do site, em um lugar só:
 *     - links <a href="https://wa.me/..."> (Header, Footer, Home, widget...)
 *     - botões que abrem o WhatsApp com window.open (Contato, VideoPlayer)
 *  3. Manda o clique como CONVERSÃO para o Google Ads e como evento para o GA4.
 *
 * Enquanto os IDs abaixo estiverem vazios, nada é enviado ao Google
 * e o site funciona exatamente como antes.
 * Se algo der errado aqui, o erro vai para o console e o site segue normal.
 */

// ==== PREENCHER (depois de criar a conversão "Clique no WhatsApp" no Google Ads) ====
const GOOGLE_ADS_ID = 'AW-10987112049';
const CONVERSAO_WHATSAPP = 'SOs8CLqqj8YdEPGMiPco'; // conversão "Clique no WhatsApp" (criada 05/12/2026)
const GA4_ID = 'G-R970F4CD1M'; // Google Analytics da Vitral (fluxo do site)
// ===================================================================================

const CHAVE_GCLID = 'vitral_gclid';
const NOVENTA_DIAS = 90 * 24 * 60 * 60 * 1000;

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: Gtag;
  }
}

function avisar(onde: string, erro: unknown) {
  console.warn(`[rastreamento] ${onde}:`, erro);
}

function ehWhatsApp(url: string | null | undefined): boolean {
  return !!url && /(^|\/\/)(wa\.me|api\.whatsapp\.com)\//i.test(url);
}

function guardarGclid() {
  try {
    const gclid = new URLSearchParams(window.location.search).get('gclid');
    if (gclid) {
      localStorage.setItem(CHAVE_GCLID, JSON.stringify({ gclid, quando: Date.now() }));
    }
  } catch (erro) {
    avisar('guardarGclid', erro);
  }
}

export function lerGclid(): string | null {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_GCLID) || 'null');
    if (salvo && Date.now() - salvo.quando < NOVENTA_DIAS) return salvo.gclid;
  } catch (erro) {
    avisar('lerGclid', erro);
  }
  return null;
}

function carregarGoogle(idPrincipal: string) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${idPrincipal}`;
  document.head.appendChild(script);
}

function registrarCliqueWhatsApp(destino: string) {
  try {
    const dados = {
      pagina: window.location.pathname,
      link: destino.split('?')[0],
      veio_do_anuncio: lerGclid() ? 'sim' : 'nao',
    };
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'clique_whatsapp', ...dados });

    if (!window.gtag) return;
    if (GOOGLE_ADS_ID && CONVERSAO_WHATSAPP) {
      window.gtag('event', 'conversion', {
        send_to: `${GOOGLE_ADS_ID}/${CONVERSAO_WHATSAPP}`,
        transport_type: 'beacon',
      });
    }
    if (GA4_ID) {
      window.gtag('event', 'clique_whatsapp', { ...dados, transport_type: 'beacon' });
    }
  } catch (erro) {
    avisar('registrarCliqueWhatsApp', erro);
  }
}

export function iniciarRastreamento() {
  try {
    guardarGclid();

    const ids = [GOOGLE_ADS_ID, GA4_ID].filter(Boolean);
    if (ids.length) {
      carregarGoogle(ids[0]);
      ids.forEach((id) => window.gtag?.('config', id));
    }

    // 1) links <a href="wa.me/..."> — um ouvinte só para o site inteiro
    document.addEventListener(
      'click',
      (evento) => {
        const alvo = evento.target as Element | null;
        const link = alvo?.closest?.('a[href]') as HTMLAnchorElement | null;
        if (link && ehWhatsApp(link.href)) registrarCliqueWhatsApp(link.href);
      },
      true,
    );

    // 2) botões que abrem o WhatsApp com window.open
    const abrirOriginal = window.open.bind(window);
    window.open = ((url?: string | URL, ...resto: unknown[]) => {
      const texto = url ? String(url) : '';
      if (ehWhatsApp(texto)) registrarCliqueWhatsApp(texto);
      return (abrirOriginal as (...a: unknown[]) => Window | null)(url, ...resto);
    }) as typeof window.open;
  } catch (erro) {
    avisar('iniciarRastreamento', erro);
  }
}
