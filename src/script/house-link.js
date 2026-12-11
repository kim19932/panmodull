import houseSlugs from './house-slugs.js';

// Адреса сторінки будинку: dom-modulowy-mh-17.html / dom-modulowy-mh-17_en.html
export function houseUrl(id) {
  const en = window.location.pathname.includes('_en');
  const slug = houseSlugs[id];
  if (!slug) return en ? `content_en.html?page=${id}` : `content.html?page=${id}`;
  return `${slug}${en ? '_en' : ''}.html`;
}

export function openPage(id) {
  window.location.href = houseUrl(id);
}
window.openPage = openPage;
