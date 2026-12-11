import houseSlugs from './house-slugs.js';

function getPolishMonthWord(number) {
  number = Number(number);
  if (window.location.href.includes('_en')) return number === 1 ? 'month' : 'months';
  if (number === 1) {
    return 'miesiąc';
  } else if (number >= 2 && number <= 4) {
    return 'miesiące';
  } else {
    return 'miesięcy';
  }
}

// SEO для картки будинку: свій title, description і canonical для кожного ?page=N,
// щоб Google не склеював усі будинки в одну сторінку.
function setMeta(selector, attr, value, create) {
  let el = document.head.querySelector(selector);
  if (!el && create) {
    el = document.createElement(create.tag);
    Object.entries(create.attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  if (el) el.setAttribute(attr, value);
}

function updateSeo(pageData, pageId, isEnglish) {
  const site = 'https://www.panmodul.eu/';
  const slug = houseSlugs[pageId];
  const plUrl = slug ? `${site}${slug}` : `${site}content?page=${pageId}`;
  const enUrl = slug ? `${site}${slug}_en` : `${site}content_en?page=${pageId}`;
  const url = isEnglish ? enUrl : plUrl;

  const plain = html =>
    String(html || '')
      .replace(/<br\s*\/?>/gi, '. ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .replace(/\s+([.,;:!?])/g, '$1')
      .replace(/\.{2,}/g, '.')
      .trim();
  const info = plain(pageData['short-info']);
  const text = plain(pageData.descriptions && pageData.descriptions[4]);
  let desc = [info, text].filter(Boolean).join('. ');
  if (desc.length > 160) desc = desc.slice(0, 157).replace(/\s+\S*$/, '') + '…';

  const title = `${pageData.title} | Panmodul`;
  document.title = title;
  setMeta('meta[name="description"]', 'content', desc);
  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', desc);
  setMeta('meta[property="og:url"]', 'content', url);
  setMeta('meta[property="og:image"]', 'content', `${site}img/modular/${pageId}.jpg`);
  setMeta('link[rel="canonical"]', 'href', url);
  setMeta('link[hreflang="pl"]', 'href', plUrl);
  setMeta('link[hreflang="en"]', 'href', enUrl);
  setMeta('link[hreflang="x-default"]', 'href', plUrl);
}

async function loadData() {
  // Визначення змінних для div
  try {
    const isEnglish = window.location.href.includes('_en');
    const jsonFile = isEnglish ? 'updated_data_en.json' : 'updated_data.json';
    const response = await fetch(jsonFile); // Завантаження JSON
    const data = await response.json();

    // Отримуємо номер сторінки з URL
    const params = new URLSearchParams(window.location.search);
    const staticId = Number(document.body.dataset.page);
    const pageId = staticId || Number(params.get('page')) || 1;

    // Старі адреси content?page=N перенаправляємо на нові сторінки будинків
    if (!staticId && houseSlugs[pageId]) {
      window.location.replace(
        `${houseSlugs[pageId]}${isEnglish ? '_en' : ''}.html${window.location.hash}`
      );
      return;
    }
    const wrapperDetails = document.querySelectorAll('.wrapper-details'); // Отримуємо всі елементи

    if (wrapperDetails.length >= 2) {
      // Переконуємось, що є два елементи
      if ([44, 45, 46, 3, 4].includes(pageId)) {
        wrapperDetails[0].style.display = 'none';
        wrapperDetails[1].style.display = 'flex';
      } else {
        wrapperDetails[1].style.display = 'none';
        wrapperDetails[0].style.display = 'flex';
        wrapperDetails[2].style.display = 'none';
      }
    } else {
      console.warn(
        '⛔ Очікувалося два .wrapper-details, але знайдено:',
        wrapperDetails.length
      );
    }

    // Блоки специфікації без вмісту не показуємо
    wrapperDetails.forEach(w => {
      if (!w.querySelector('p')) w.style.display = 'none';
    });

    // Знаходимо відповідний запис у JSON за index
    const pageData = data.find(item => item.index === pageId);

    if (pageData) {
      // Оновлення заголовків
      document.getElementById('title').innerText = pageData.title.toUpperCase();
      document.getElementById('title2').innerText = pageData.title;
      updateSeo(pageData, pageId, isEnglish);

      // Alt-тексти для всіх фото будинку (SEO + доступність)
      const photoWord = isEnglish ? 'photo' : 'zdjęcie';
      document.querySelectorAll('main img, body img').forEach((img, i) => {
        if (!img.getAttribute('alt')) {
          img.setAttribute('alt', `${pageData.title} — ${photoWord} ${i + 1}`);
        }
      });

      // Оновлення основного зображення
      const images = document.getElementsByClassName('image1');
      const imagePath = `img/modular/${pageId}.jpg`;
      const altImagePath = `img/modular_alt/${pageId}_alt.jpg`;
      const altImagePath2 = `img/modular_alt2/${pageId}.jpg`;
      for (let img of images) {
        img.src = imagePath;
      }

      document.getElementById('image2').src = altImagePath;
      document.getElementById('image3').src = altImagePath2;

      for (let i = 4; i <= 12; i++) {
        const imgElement = document.getElementById(`image${i}`);
        if (imgElement) {
          const imgSrc = `img/modular_alt_frame/${pageId}_${i}.jpg`;
          const imgTest = new Image();
          imgTest.src = imgSrc;
          imgTest.onload = () => (imgElement.src = imgSrc);
          imgTest.onerror = () => (imgElement.style.display = 'none');
        }
      }
      // Оновлення тексту опису
      document.getElementById('text').innerHTML = pageData.descriptions[4];

      // Оновлення таблиці характеристик
      const tableBody = document.getElementById('table-body');
      tableBody.innerHTML = ''; // Очищення таблиці

      const properties_list = isEnglish
        ? [
            'Area',
            'Living area',
            'Module size',
            'Height',
            'Bedrooms',
            'Terrace',
            'Construction time',
          ]
        : [
            'Powierzchnia',
            'Powierzchnia mieszkalna',
            'Rozmiar modułu',
            'Wysokość',
            'Sypialnie',
            'Taras',
            'Czas budowy',
          ];

      const units = isEnglish
        ? ['m²', 'm²', 'm', 'm', '', 'm²', 'months']
        : ['m²', 'm²', 'm', 'm', '', 'm²', 'miesiące'];

      pageData.characteristics.forEach((item, index) => {
        if (index < properties_list.length) {
          const row = document.createElement('tr');

          const firstColumn = document.createElement('td');
          firstColumn.innerText = properties_list[index];
          row.appendChild(firstColumn);

          const secondColumn = document.createElement('td');
          // Перевірка для часу на будівництво
          if (index === 6) {
            const months = item; // item містить число місяців
            secondColumn.innerText = `${months} ${getPolishMonthWord(
              months
            )}`.trim();
          } else {
            secondColumn.innerText = item
              ? `${item} ${units[index]}`.trim()
              : '—';
          }
          row.appendChild(secondColumn);

          tableBody.appendChild(row);
        }
      });

      // Оновлення details для першого блоку

      // console.log('✅ Дані успішно завантажені!');
    } else {
      // console.warn('⛔️ Дані для цієї сторінки не знайдено.');
    }
  } catch (error) {
    console.error('❌ Помилка завантаження JSON:', error);
  }
}

export function changeMainImage(src) {
  const mainImage = document.getElementById('main-image');
  if (mainImage) {
    mainImage.src = src;
  }
}
window.changeMainImage = changeMainImage;

document.addEventListener('DOMContentLoaded', loadData);

document.querySelectorAll('.details-container summary').forEach(summary => {
  summary.addEventListener('click', function () {
    const parentContainer = this.closest('.details-container');

    // Закриваємо всі відкриті details в межах поточного details-container
    parentContainer.querySelectorAll('.details[open]').forEach(openDetail => {
      if (openDetail !== this.parentElement) {
        openDetail.removeAttribute('open');
      }
    });

    // Перемикаємо відкриття поточного елемента
    const parent = summary.parentElement;
    if (parent.hasAttribute('open')) {
      parent.removeAttribute('open');
    } else {
      parent.setAttribute('open', 'true');
    }
  });
});
document.addEventListener('DOMContentLoaded', function () {
  const imageGrid = document.querySelector('.scroll-images');
  const images = document.querySelectorAll('img');

  function updateImageOpacity() {
    const gridRect = imageGrid.getBoundingClientRect();
    const gridCenter = gridRect.left + gridRect.width / 2;

    images.forEach(image => {
      const rect = image.getBoundingClientRect();
      const imageCenter = rect.left + rect.width / 2;
      const distance = Math.abs(gridCenter - imageCenter);
      const maxDistance = gridRect.width / 2;

      // Обчислення прозорості залежно від відстані
      let opacity = Math.max(0.3, 1 - distance / maxDistance);
      if (window.matchMedia('(max-width: 769px)').matches) {
        image.style.opacity = opacity;
      }
    });
  }

  imageGrid.addEventListener('scroll', updateImageOpacity);
  window.addEventListener('resize', updateImageOpacity);

  updateImageOpacity();
});
window.onload = function () {
  window.scrollGallery = function (direction) {
    const container = document.querySelector('.scroll-images');
    const scrollAmount = container.clientWidth * 0.5; // Прокрутка на 50% ширини
    container.scrollBy({
      left: direction * scrollAmount,
      behavior: 'smooth',
    });
  };
};
