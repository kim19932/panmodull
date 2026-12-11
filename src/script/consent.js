// Банер згоди на cookies (RODO) + Google Analytics 4, який вмикається лише після згоди.
import { GA_MEASUREMENT_ID } from './site-config.js';

const KEY = 'cookie-consent'; // 'granted' | 'denied'
const en = document.documentElement.lang === 'en';
const T = en
  ? {
      text: 'We use analytics cookies (Google Analytics) to understand how visitors use the site. You can accept or reject them.',
      more: 'Privacy policy',
      href: 'polityka-prywatnosci_en.html',
      yes: 'Accept',
      no: 'Reject',
    }
  : {
      text: 'Używamy plików cookies analitycznych (Google Analytics), aby zrozumieć, jak odwiedzający korzystają ze strony. Możesz je zaakceptować lub odrzucić.',
      more: 'Polityka prywatności',
      href: 'polityka-prywatnosci.html',
      yes: 'Akceptuję',
      no: 'Odrzucam',
    };

function getChoice() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}
function setChoice(v) {
  try {
    localStorage.setItem(KEY, v);
  } catch {}
}

function loadAnalytics() {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(s);
}

function showBanner() {
  if (document.querySelector('.cookie-banner')) return;
  const el = document.createElement('div');
  el.className = 'cookie-banner';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-live', 'polite');
  el.innerHTML = `
    <p>${T.text} <a href="${T.href}">${T.more}</a></p>
    <div class="cookie-actions">
      <button type="button" data-v="denied">${T.no}</button>
      <button type="button" data-v="granted" class="primary">${T.yes}</button>
    </div>`;
  el.addEventListener('click', e => {
    const v = e.target.dataset && e.target.dataset.v;
    if (!v) return;
    setChoice(v);
    el.remove();
    if (v === 'granted') loadAnalytics();
    else if (getChoice() === 'denied' && window.gtag) window.location.reload();
  });
  document.body.appendChild(el);
}

// Можна викликати з посилання "Ustawienia cookies": <a href="#" onclick="openCookieSettings()">
window.openCookieSettings = function () {
  if (!GA_MEASUREMENT_ID) return false;
  showBanner();
  return false;
};

function init() {
  if (!GA_MEASUREMENT_ID) return; // аналітика вимкнена
  const choice = getChoice();
  if (choice === 'granted') loadAnalytics();
  else if (choice !== 'denied') showBanner();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
