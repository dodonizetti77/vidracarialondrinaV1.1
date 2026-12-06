// Roda depois do "vite build".
// Gera um HTML pronto para cada serviço (dist/<slug>/index.html) e o sitemap.xml.
// Assim o Google e as IAs (ChatGPT, Claude...) leem o texto e o título certos
// sem precisar rodar o JavaScript. Quando o React carrega, ele substitui esse conteúdo.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = process.argv[2] || join(raiz, 'dist');
const SITE = 'https://www.vidracarialondrina.com.br';
const WHATSAPP = '5543999227490';
const hoje = new Date().toISOString().slice(0, 10);

const servicos = JSON.parse(readFileSync(join(raiz, 'src', 'servicos.json'), 'utf8'));
const base = readFileSync(join(dist, 'index.html'), 'utf8');

const esc = (t) =>
  String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function trocarMeta(html, s) {
  const url = `${SITE}/${s.slug}`;
  const troca = [
    [/<title>[\s\S]*?<\/title>/, `<title>${esc(s.titulo)}</title>`],
    [/(<meta name="description" content=")[^"]*(")/, `$1${esc(s.descricao)}$2`],
    [/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`],
    [/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`],
    [/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(s.titulo)}$2`],
    [/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(s.descricao)}$2`],
    [/(<meta property="og:image" content=")[^"]*(")/, `$1${s.imagem}$2`],
    [/(<meta property="twitter:title" content=")[^"]*(")/, `$1${esc(s.titulo)}$2`],
    [/(<meta property="twitter:description" content=")[^"]*(")/, `$1${esc(s.descricao)}$2`],
  ];
  for (const [regra, novo] of troca) {
    if (!regra.test(html)) throw new Error(`Não achei no index.html: ${regra}`);
    html = html.replace(regra, novo);
  }
  return html;
}

function schema(s) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: s.nome,
        description: s.descricao,
        areaServed: { '@type': 'City', name: 'Londrina' },
        provider: { '@type': 'LocalBusiness', name: 'Vitral Vidros', telephone: '+55-43-3339-8958', url: SITE },
      },
      {
        '@type': 'FAQPage',
        mainEntity: s.perguntas.map(([p, r]) => ({ '@type': 'Question', name: p, acceptedAnswer: { '@type': 'Answer', text: r } })),
      },
    ],
  };
}

function conteudo(s) {
  const msg = encodeURIComponent(`Olá! Vim pelo site e quero um orçamento de ${s.nome.toLowerCase()}.`);
  const outros = servicos.filter((o) => o.slug !== s.slug).map((o) => `<li><a href="/${o.slug}">${esc(o.nome)} em Londrina</a></li>`);
  return `<main>
<h1>${esc(s.h1)}</h1>
<p>${esc(s.intro)}</p>
<h2>O que fazemos</h2>
<ul>${s.itens.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
<p><a href="https://wa.me/${WHATSAPP}?text=${msg}">Pedir orçamento pelo WhatsApp</a> · Orçamento grátis · Parcelamento em até 18x</p>
${(s.sobre||[]).length ? `<h2>Sobre o serviço</h2>${s.sobre.map((t) => `<p>${esc(t)}</p>`).join('')}` : ''}
${(s.modelos||[]).length ? `<h2>Modelos e opções</h2><ul>${s.modelos.map(([n, d]) => `<li><strong>${esc(n)}</strong>: ${esc(d)}</li>`).join('')}</ul>` : ''}
<h2>Como funciona</h2>
<ol><li>Chame no WhatsApp: mande uma foto do local e as medidas aproximadas.</li><li>Medição no local: a gente vai até você e tira a medida certa.</li><li>Orçamento grátis, com parcelamento em até 18x.</li><li>Instalação pela nossa equipe.</li></ol>
${(s.cuidados||[]).length ? `<h2>Cuidados e limpeza</h2><ul>${s.cuidados.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
<h2>Perguntas frequentes</h2>
${s.perguntas.map(([p, r]) => `<h3>${esc(p)}</h3><p>${esc(r)}</p>`).join('\n')}
<h2>Outros serviços</h2>
<ul>${outros.join('')}</ul>
<p>Vitral Vidros · Av. São João, 3496 - Aritana, Londrina - PR · (43) 3339-8958</p>
</main>`;
}

function conteudoInicio() {
  return `<main>
<h1>Vidraçaria em Londrina - Vitral Vidros</h1>
<p>Box para banheiro, espelhos, guarda-corpo, fachadas e vidro temperado sob medida em Londrina. Orçamento grátis e parcelamento em até 18x.</p>
<ul>${servicos.map((s) => `<li><a href="/${s.slug}">${esc(s.nome)} em Londrina</a></li>`).join('')}</ul>
<p>Av. São João, 3496 - Aritana, Londrina - PR · (43) 3339-8958 · WhatsApp (43) 99922-7490</p>
</main>`;
}

// O texto pronto fica no HTML (o Google e as IAs leem), mas invisível para quem
// visita até o React carregar e trocar pelo site de verdade. Sem isso aparecia
// um "texto cru" por meio segundo. Se o JavaScript estiver desligado, o texto aparece.
const ESCONDER = `<style id="esconder-texto-pronto">#root>.texto-pronto{visibility:hidden}</style>
<noscript><style>#root>.texto-pronto{visibility:visible}</style></noscript>`;

const comConteudo = (html, corpo) => {
  if (!html.includes('<div id="root"></div>')) throw new Error('Não achei <div id="root"></div>');
  html = html.replace('</head>', `${ESCONDER}\n</head>`);
  corpo = corpo.replace('<main>', '<main class="texto-pronto">');
  return html.replace('<div id="root"></div>', `<div id="root">${corpo}</div>`);
};

for (const s of servicos) {
  let html = trocarMeta(base, s);
  html = html.replace('</head>', `<script type="application/ld+json" id="schema-pagina">${JSON.stringify(schema(s))}</script>\n</head>`);
  html = comConteudo(html, conteudo(s));
  const pasta = join(dist, s.slug);
  mkdirSync(pasta, { recursive: true });
  writeFileSync(join(pasta, 'index.html'), html);
  console.log(`página criada: /${s.slug}`);
}

writeFileSync(join(dist, 'index.html'), comConteudo(base, conteudoInicio()));

const urls = ['', ...servicos.map((s) => s.slug)]
  .map((slug) => `  <url>\n    <loc>${SITE}/${slug}</loc>\n    <lastmod>${hoje}</lastmod>\n  </url>`)
  .join('\n');
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
console.log(`sitemap.xml com ${servicos.length + 1} páginas`);
