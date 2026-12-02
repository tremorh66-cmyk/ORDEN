
import './style.css';

const app = document.querySelector('#app');

app.innerHTML = `
<header class="header" id="top">
  <a href="#top" class="logo">
    <img src="/images/orden-mark.webp" alt="ОРДЕН" class="logo-mark">
    <span>ОРДЕН</span>
  </a>

  <nav>
    <a href="#about">О СТУДИИ</a>
    <a href="#master">МАСТЕРА</a>
    <a href="#works">ПОРТФОЛИО</a>
    <a href="#calendar">КАЛЕНДАРЬ</a>
    <a href="#merch">МЕРЧ</a>
    <a href="#faq">FAQ</a>
  </nav>

  <a href="#contact" class="header-btn">ЗАПИСАТЬСЯ ↗</a>
  <button class="burger" aria-label="Открыть меню">☰</button>
</header>

<section class="hero">
  <div class="hero-top">
    <span>TATTOO COMMUNITY / EST. 2026</span>
    <span>ORDEN — 001</span>
  </div>

  <img class="hero-photo" src="/images/daniil.webp" alt="Даниил Хасанов">

  <div class="hero-content">
    <p>ТВОЁ ТЕЛО — ТВОЯ ИСТОРИЯ</p>
    <h1>НЕ ДЛЯ <em>ВСЕХ.</em></h1>
  </div>

  <div class="hero-bottom">
    <p>Татуировка — это не украшение.<br>Это знак, который остаётся с тобой.</p>
    <a href="#works" class="circle-btn">НАШИ<br>РАБОТЫ ↓</a>
  </div>

  <div class="hero-logo">
    <img src="/images/orden-mark.webp" alt="Знак ОРДЕНА">
    <span>ОРДЕН / ДАНИИЛ ХАСАНОВ</span>
  </div>
</section>

<section class="manifest section" id="about">
  <div class="eyebrow">
    <span>01 — О СТУДИИ</span>
    <span>НАША ФИЛОСОФИЯ</span>
  </div>

  <h2>МЫ НЕ СОЗДАЁМ<br><em>УКРАШЕНИЯ.</em></h2>

  <div class="manifest-bottom">
    <p>
      ОРДЕН — это пространство людей,
      объединённых искусством татуировки.
      Здесь идея превращается в знак,
      а знак становится частью тебя.
    </p>
    <span>✳</span>
    <small>СМЫСЛ. ФОРМА. ХАРАКТЕР.</small>
  </div>
</section>

<section class="master section" id="master">
  <div class="eyebrow">
    <span>02 — МАСТЕРА</span>
    <span>ЛИЦА ОРДЕНА</span>
  </div>

  <div class="master-grid">
    <div class="master-image">
      <img src="/images/daniil.webp" alt="Даниил Хасанов">
    </div>

    <div class="master-info">
      <small>ОСНОВАТЕЛЬ / ВОЖАК</small>
      <h2>ДАНИИЛ<br><em>ХАСАНОВ</em></h2>
      <p>
        Основатель ОРДЕНА и татуировщик.
        Работаю с идеями, в которых есть характер.
        Не повторяю чужое — создаю индивидуальные
        проекты с собственной историей.
      </p>
      <a href="#contact">ОБСУДИТЬ ПРОЕКТ ↗</a>
    </div>
  </div>
</section>

<section class="works section" id="works">
  <div class="eyebrow">
    <span>03 — ПОРТФОЛИО</span>
    <span>НАШИ РАБОТЫ / 001—006</span>
  </div>

  <div class="works-heading">
    <h2>СЛЕД<br><em>ОСТАЁТСЯ.</em></h2>

    <div class="carousel-controls">
      <button class="carousel-btn" id="prev" aria-label="Предыдущая работа">←</button>
      <button class="carousel-btn" id="next" aria-label="Следующая работа">→</button>
    </div>
  </div>

  <div class="carousel-window">
    <div class="carousel-track" id="portfolio">

      <article class="portfolio-card">
        <div class="portfolio-image art art-one">
          <span>✳</span>
        </div>
        <div class="portfolio-caption">
          <span>01 / BLACKWORK</span>
          <span>АВТОРСКИЙ ПРОЕКТ ↗</span>
        </div>
      </article>

      <article class="portfolio-card">
        <div class="portfolio-image art art-two">
          <span>ОРДЕН</span>
        </div>
        <div class="portfolio-caption">
          <span>02 / ORNAMENTAL</span>
          <span>АВТОРСКИЙ ПРОЕКТ ↗</span>
        </div>
      </article>

      <article class="portfolio-card">
        <div class="portfolio-image art art-three">
          <span>✕</span>
        </div>
        <div class="portfolio-caption">
          <span>03 / CUSTOM</span>
          <span>АВТОРСКИЙ ПРОЕКТ ↗</span>
        </div>
      </article>

      <article class="portfolio-card">
        <div class="portfolio-image art art-four">
          <span>VOID</span>
        </div>
        <div class="portfolio-caption">
          <span>04 / DARK ART</span>
          <span>АВТОРСКИЙ ПРОЕКТ ↗</span>
        </div>
      </article>

      <article class="portfolio-card">
        <div class="portfolio-image art art-five">
          <span>☠</span>
        </div>
        <div class="portfolio-caption">
          <span>05 / GRAPHIC</span>
          <span>АВТОРСКИЙ ПРОЕКТ ↗</span>
        </div>
      </article>

      <article class="portfolio-card">
        <div class="portfolio-image art art-six">
          <span>001</span>
        </div>
        <div class="portfolio-caption">
          <span>06 / EXPERIMENTAL</span>
          <span>АВТОРСКИЙ ПРОЕКТ ↗</span>
        </div>
      </article>

    </div>
  </div>

  <div class="carousel-progress">
    <span id="slide-count">01 / 06</span>
    <div class="progress-line"><span id="progress"></span></div>
    <span>ORDEN ARCHIVE</span>
  </div>
  <p class="note">ПОРТФОЛИО ПОКА СОДЕРЖИТ ВИЗУАЛЬНЫЕ ЗАГЛУШКИ.</p>
</section>

<section class="calendar section" id="calendar">
  <div class="eyebrow">
    <span>04 — КАЛЕНДАРЬ</span>
    <span>ЗАПИСЬ НА СЕАНС</span>
  </div>

  <div class="calendar-grid">
    <div>
      <h2>ТВОЁ<br><em>ВРЕМЯ.</em></h2>
      <p>Выбери желаемую дату и оставь заявку.
      Мы свяжемся с тобой для подтверждения записи.</p>
    </div>

    <div class="calendar-box">
      <span class="calendar-label">ЗАПРОС НА ЗАПИСЬ</span>
      <label>ЖЕЛАЕМАЯ ДАТА
        <input type="date" id="booking-date">
      </label>
      <label>ПРЕДПОЧТИТЕЛЬНОЕ ВРЕМЯ
        <select id="booking-time">
          <option value="Не выбрано">Не имеет значения</option>
          <option>Утро</option>
          <option>День</option>
          <option>Вечер</option>
        </select>
      </label>
      <a href="#contact" class="calendar-submit">ПРОДОЛЖИТЬ ↗</a>
      <small>ДАТА НЕ ЯВЛЯЕТСЯ ПОДТВЕРЖДЁННОЙ БРОНЬЮ.</small>
    </div>
  </div>
</section>

<section class="merch section" id="merch">
  <div class="eyebrow">
    <span>05 — МЕРЧ</span>
    <span>ORDEN GOODS</span>
  </div>

  <h2>НОСИ СВОЙ<br><em>ЗНАК.</em></h2>

  <div class="merch-grid">
    <article class="merch-card">
      <div class="merch-visual">
        <span>ОРДЕН</span>
        <img src="/images/orden-mark.webp" alt="">
      </div>
      <div class="merch-caption">
        <b>ORDEN T-SHIRT</b>
        <span>01 / CLOTHING</span>
      </div>
    </article>

    <article class="merch-card">
      <div class="merch-visual merch-dark">
        <img src="/images/orden-mark.webp" alt="">
      </div>
      <div class="merch-caption">
        <b>ORDEN HOODIE</b>
        <span>02 / CLOTHING</span>
      </div>
    </article>

    <article class="merch-card">
      <div class="merch-visual merch-red">
        <span>O.</span>
      </div>
      <div class="merch-caption">
        <b>ORDEN ACCESSORIES</b>
        <span>03 / ACCESSORIES</span>
      </div>
    </article>
  </div>
  <p class="note">СКОРО. КОЛЛЕКЦИЯ В РАЗРАБОТКЕ.</p>
</section>

<section class="faq section" id="faq">
  <div class="eyebrow">
    <span>06 — FAQ</span>
    <span>ЧАСТЫЕ ВОПРОСЫ</span>
  </div>

  <h2>ПЕРЕД<br><em>ВСТРЕЧЕЙ.</em></h2>

  <div class="faq-list">
    <details>
      <summary>КАК ЗАПИСАТЬСЯ НА ТАТУИРОВКУ?<span>+</span></summary>
      <p>Оставь заявку на сайте. Мы свяжемся с тобой, обсудим идею и согласуем дату.</p>
    </details>

    <details>
      <summary>МОЖНО ЛИ ПРИЙТИ СО СВОИМ ЭСКИЗОМ?<span>+</span></summary>
      <p>Да. Пришли референсы и расскажи, что хочешь изменить или сохранить.</p>
    </details>

    <details>
      <summary>СКОЛЬКО СТОИТ ТАТУИРОВКА?<span>+</span></summary>
      <p>Стоимость зависит от размера, сложности и времени работы. Обсудим индивидуально.</p>
    </details>

    <details>
      <summary>КАК ПОДГОТОВИТЬСЯ К СЕАНСУ?<span>+</span></summary>
      <p>После согласования записи мы расскажем о подготовке и уходе.</p>
    </details>

    <details>
      <summary>МОЖНО ЛИ ПЕРЕКРЫТЬ СТАРУЮ ТАТУИРОВКУ?<span>+</span></summary>
      <p>Да, возможность перекрытия оценивается индивидуально по фотографии и состоянию татуировки.</p>
    </details>
  </div>
</section>

<section class="contact section" id="contact">
  <div class="eyebrow">
    <span>07 — СВЯЗЬ</span>
    <span>ТВОЙ ХОД</span>
  </div>

  <div class="contact-grid">
    <div>
      <h2>ЕСТЬ<br><em>ИДЕЯ?</em></h2>
      <p>Расскажи, что хочешь набить.
      Обсудим идею, размер и дальнейшие шаги.</p>
    </div>

    <form id="booking">
      <label>ТВОЁ ИМЯ
        <input name="name" placeholder="Как к тебе обращаться?" required>
      </label>

      <label>КОНТАКТ
        <input name="contact" placeholder="Telegram / телефон" required>
      </label>

      <label>ТВОЯ ИДЕЯ
        <textarea name="idea" rows="3" placeholder="Расскажи о проекте"></textarea>
      </label>

      <button type="submit">ОТПРАВИТЬ ЗАЯВКУ ↗</button>
      <small id="status">ДЕМО-ФОРМА. ОТПРАВКА ПОКА НЕ ПОДКЛЮЧЕНА.</small>
    </form>
  </div>
</section>

<footer>
  <a href="#top" class="logo">
    <img src="/images/orden-mark.webp" alt="" class="logo-mark">
    <span>ОРДЕН</span>
  </a>
  <span>ТАТУ-СТУДИЯ ДАНИИЛА ХАСАНОВА</span>
  <a href="#top">НАВЕРХ ↑</a>
  <small>© ОРДЕН 2026</small>
</footer>
`;

// Мобильное меню
const burger = document.querySelector('.burger');
const nav = document.querySelector('nav');

burger.addEventListener('click', () => {
  nav.classList.toggle('open');
  burger.textContent = nav.classList.contains('open') ? '✕' : '☰';
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    burger.textContent = '☰';
  });
});

// Плавное появление элементов при прокрутке
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(
  '.section, .master-image, .master-info, .portfolio-card, .merch-card, .faq-list details'
).forEach(element => {
  element.classList.add('reveal');
  observer.observe(element);
});

// Карусель портфолио
const track = document.querySelector('#portfolio');
const cards = [...track.querySelectorAll('.portfolio-card')];
const prev = document.querySelector('#prev');
const next = document.querySelector('#next');
const counter = document.querySelector('#slide-count');
const progress = document.querySelector('#progress');

let currentSlide = 0;

function updateCarousel() {
  const cardWidth = cards[0].getBoundingClientRect().width;
  const gap = parseFloat(getComputedStyle(track).gap) || 0;

  track.style.transform =
    `translateX(-${currentSlide * (cardWidth + gap)}px)`;

  counter.textContent =
    `${String(currentSlide + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;

  progress.style.width =
    `${((currentSlide + 1) / cards.length) * 100}%`;

  prev.disabled = currentSlide === 0;
  next.disabled = currentSlide === cards.length - 1;
}

prev.addEventListener('click', () => {
  currentSlide = Math.max(0, currentSlide - 1);
  updateCarousel();
});

next.addEventListener('click', () => {
  currentSlide = Math.min(cards.length - 1, currentSlide + 1);
  updateCarousel();
});

window.addEventListener('resize', updateCarousel);

// Свайп на телефоне
let touchStart = 0;

track.addEventListener('touchstart', e => {
  touchStart = e.touches[0].clientX;
}, { passive: true });

track.addEventListener('touchend', e => {
  const distance = touchStart - e.changedTouches[0].clientX;

  if (Math.abs(distance) > 50) {
    currentSlide = Math.max(
      0,
      Math.min(cards.length - 1, currentSlide + (distance > 0 ? 1 : -1))
    );
    updateCarousel();
  }
}, { passive: true });

updateCarousel();

// Дата в календаре
const dateInput = document.querySelector('#booking-date');
const today = new Date();
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split('T')[0];

dateInput.min = localToday;

document.querySelector('.calendar-submit').addEventListener('click', () => {
  const date = dateInput.value;
  const time = document.querySelector('#booking-time').value;

  if (date) {
    document.querySelector('#booking textarea').value =
      `Желаемая дата: ${date}\nВремя: ${time}`;
  }
});

// Демо-форма
document.querySelector('#booking').addEventListener('submit', e => {
  e.preventDefault();

  document.querySelector('#status').textContent =
    'ЗАЯВКА ЗАПОЛНЕНА. ОТПРАВКА БУДЕТ ПОДКЛЮЧЕНА ПОЗЖЕ.';

  e.target.querySelector('button').textContent = 'ГОТОВО ✓';
});
