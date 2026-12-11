// Форма заявки (Web3Forms). Поки ключ не вставлено у partials/footer*.html,
// форма відкриває поштовий клієнт з уже заповненим листом на info@panmodul.eu.
const PLACEHOLDER_KEY = 'YOUR_WEB3FORMS_KEY';

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = form.querySelector('.form-status');
  const button = form.querySelector('button[type="submit"]');
  form.elements.page.value = window.location.href;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    status.className = 'form-status full';
    status.textContent = '';

    // Перевірка обов'язкових полів
    let valid = true;
    form.querySelectorAll('[required]').forEach(el => {
      const bad = el.type === 'checkbox' ? !el.checked : !el.value.trim();
      el.classList.toggle('invalid', bad);
      if (bad) valid = false;
    });
    const phone = form.elements.phone.value.replace(/[^\d]/g, '');
    if (phone.length < 7) {
      form.elements.phone.classList.add('invalid');
      valid = false;
    }
    if (!valid) return;
    if (form.elements.botcheck.checked) return; // бот

    const data = Object.fromEntries(new FormData(form));
    delete data.botcheck;

    if (data.access_key === PLACEHOLDER_KEY) {
      const body = `${data.name}\n${data.phone}\n${data.email || ''}\n\n${data.message || ''}\n\n${data.page}`;
      window.location.href = `mailto:info@panmodul.eu?subject=${encodeURIComponent(
        data.subject
      )}&body=${encodeURIComponent(body)}`;
      return;
    }

    button.disabled = true;
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      status.textContent = form.dataset.ok;
      status.classList.add('ok');
      form.reset();
      if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead');
    } catch (err) {
      status.textContent = form.dataset.err;
      status.classList.add('err');
    } finally {
      button.disabled = false;
    }
  });

  form.querySelectorAll('input, textarea').forEach(el =>
    el.addEventListener('input', () => el.classList.remove('invalid'))
  );
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initContactForm);
} else {
  initContactForm();
}
