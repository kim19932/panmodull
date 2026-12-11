import './contact.js';
import './consent.js';
document.addEventListener('DOMContentLoaded', function () {
  let navbar = document.getElementById('navbar');
  let dropdownMenu = document.querySelector('.dropdown-menu');

  if (!navbar) {
    console.error('Елемент #navbar не знайдено!');
    return;
  }

  // Функція для оновлення прозорості на основі прокрутки
  function updateScrollOpacity() {
    let scrollTop = window.scrollY;
    let opacity = Math.min(scrollTop / 300, 0.8); // Обмежуємо прозорість до 0.8

    navbar.style.backgroundColor = `rgba(0, 0, 0, ${opacity})`;
    if (window.innerWidth > 768) {
      dropdownMenu.style.backgroundColor = `rgba(0, 0, 0, ${opacity})`;
    } else {
      dropdownMenu.style.backgroundColor = ''; // Видаляємо зміну для мобільних
    }
  }

  // Викликаємо функцію при завантаженні сторінки для врахування поточного прокрутки
  updateScrollOpacity();

  // Обробник скролу
  window.addEventListener('scroll', updateScrollOpacity);
});

document.addEventListener('DOMContentLoaded', function () {
  const links = document.querySelectorAll('a[href*="#"]');

  links.forEach(link => {
    link.addEventListener('click', function (event) {
      const targetId = this.getAttribute('href').split('#')[1];
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        event.preventDefault();
        const offset = 120; // Висота відступу (змінюй під себе)
        const elementPosition =
          targetElement.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: elementPosition - offset,
          behavior: 'smooth',
        });
      }
    });
  });
});
document.addEventListener('DOMContentLoaded', function () {
  const navbar = document.getElementById('navbar');
  const menu = document.querySelector('.nav-links');
  const menuItems = document.querySelectorAll('.nav-links .nav-option');
  const toggleButton = document.createElement('button');

  toggleButton.textContent = '☰';
  toggleButton.classList.add('menu-toggle');

  if (navbar) {
    navbar.appendChild(toggleButton);
  } else {
    console.error('Navbar element not found!');
  }

  toggleButton.addEventListener('click', function () {
    if (menu.classList.contains('open')) {
      menu.classList.remove('open');
    } else {
      menu.classList.add('open');
      menuItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(100px)';
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'translateX(0)';
        }, 100 * index);
      });
    }
  });
});
document.addEventListener('DOMContentLoaded', function () {
  const navbar = document.getElementById('navbar');
  const dropdownToggle = document.querySelector('.dropdown-link'); // Посилання, яке відкриває дропдаун
  const dropdownMenu = document.querySelector('.dropdown-menu');

  if (!navbar || !dropdownToggle || !dropdownMenu) {
    console.error('Не знайдено необхідних елементів!');
    return;
  }

  function updateScrollOpacity() {
    let scrollTop = window.scrollY;
    let opacity = Math.min(scrollTop / 300, 0.8);

    navbar.classList.toggle('scrolled', opacity > 0);
    dropdownMenu.classList.toggle('scrolled', opacity > 0);
  }

  updateScrollOpacity();
  window.addEventListener('scroll', updateScrollOpacity);

  // Обробник кліку на dropdown-link (тільки він запобігає переходу)
  dropdownToggle.addEventListener('click', function (event) {
    event.preventDefault(); // Запобігає переходу тільки для "PROJEKTY"
    dropdownMenu.classList.toggle('open');
  });

  // Дозволяємо вкладеним посиланням працювати нормально
  dropdownMenu.addEventListener('click', function (event) {
    event.stopPropagation(); // Запобігає закриттю при кліку на внутрішні посилання
  });

  // Закриття дропдауну при кліку поза ним
  document.addEventListener('click', function (event) {
    if (
      !dropdownToggle.contains(event.target) &&
      !dropdownMenu.contains(event.target)
    ) {
      dropdownMenu.classList.remove('open');
    }
  });
});
// Перемикання мови. Спочатку беремо адресу з <link rel="alternate" hreflang="..."> у <head>
// (так працює для будь-якої сторінки), інакше — правило index <-> index_en.
function switchLanguage(toEnglish) {
  const path = window.location.pathname;
  const dir = path.substring(0, path.lastIndexOf('/') + 1);
  let page = path.substring(dir.length).replace(/\.html$/, '') || 'index';
  const isEnglish = document.documentElement.lang === 'en' || page.endsWith('_en');
  if (toEnglish === isEnglish) return; // Вже потрібна мова

  const alt = document.querySelector(
    `link[rel="alternate"][hreflang="${toEnglish ? 'en' : 'pl'}"]`
  );
  if (alt) {
    const target = new URL(alt.getAttribute('href'), window.location.href);
    window.location.href = target.pathname + (target.search || window.location.search);
    return;
  }
  if (toEnglish && !page.endsWith('_en')) {
    // Сторінка лише польською (напр. статті) — ведемо на англійську головну
    window.location.href = dir + 'index_en.html';
    return;
  }
  const basePage = page.endsWith('_en') ? page.slice(0, -3) : page;
  const target = toEnglish ? basePage + '_en' : basePage;
  window.location.href = dir + target + '.html' + window.location.search + window.location.hash;
}

document
  .querySelector('.language button:first-child')
  .addEventListener('click', function () {
    switchLanguage(false);
  });

document
  .querySelector('.language button:last-child')
  .addEventListener('click', function () {
    switchLanguage(true);
  });
document
  .querySelector('.language-phone button:first-child')
  .addEventListener('click', function () {
    switchLanguage(false);
  });

document
  .querySelector('.language-phone button:last-child')
  .addEventListener('click', function () {
    switchLanguage(true);
  });

if (window.location.pathname.endsWith('.html')) {
  var newPath = window.location.pathname.replace('.html', '');
  var newUrl = newPath + window.location.search + window.location.hash;
  window.history.replaceState(null, '', newUrl);
}
document.addEventListener('DOMContentLoaded', function () {
  const navLinks = document.querySelector('.nav-links'); // Контейнер меню
  const navOptions = document.querySelectorAll('.close'); // Всі посилання в меню за ID

  navOptions.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open'); // Закриваємо меню при кліку на посилання
    });
  });
});
