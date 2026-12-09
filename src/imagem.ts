// Fotos do postimg passam pelo otimizador de imagens da Vercel:
// chegam reduzidas (largura certa) e em WebP, bem mais leves. Ex.: a do box tinha 4096x4096.
// Configuração em vercel.json -> "images".
export function otimizada(url: string, largura: 640 | 828 | 1080 | 1200 = 1080): string {
  // Fotos guardadas no próprio site (/imagens/) também passam pelo otimizador.
  if (!/^(https:\/\/i\.postimg\.cc\/|\/imagens\/)/.test(url)) return url;
  if (typeof window !== 'undefined' && /localhost|127\.0\.0\.1/.test(window.location.hostname)) return url;
  return `/_vercel/image?url=${encodeURIComponent(url)}&w=${largura}&q=75`;
}
