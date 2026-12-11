// Vite-плагін: під час збірки створює розмітку FAQPage (schema.org) зі сторінок FAQ.
// Береться з блоків <div class="details"><summary>Питання</summary>…відповідь…</div>,
// тож якщо ви змінюєте питання в faq.html — розмітка оновиться автоматично.
const clean = html =>
  html
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,;:!?])/g, '$1')
    .trim();

export default function faqSchema() {
  return {
    name: 'faq-schema',
    transformIndexHtml(html) {
      if (!html.includes('class="details"') || html.includes('"FAQPage"')) return html;
      const re = /<div class="details">\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/div>/g;
      const seen = new Set();
      const items = [];
      let m;
      while ((m = re.exec(html))) {
        const q = clean(m[1]);
        const a = clean(m[2]);
        if (!q || !a || seen.has(q)) continue;
        seen.add(q);
        items.push({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        });
      }
      if (!items.length) return html;
      const json = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items,
      }).replace(/</g, '\\u003c');
      return html.replace(
        '</head>',
        `<script type="application/ld+json">${json}</script>\n</head>`
      );
    },
  };
}
