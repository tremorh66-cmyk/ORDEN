import './style.css';

const app = document.querySelector('#app');

app.innerHTML = `
<header class="header" id="top">
  <a href="#top" class="logo" aria-label="ОРДЕН — на главную">
    <img src="/images/logo.webp" alt="" data-optional-image>
    <span>ОРДЕН</span>
  </a>
  <nav aria-label="Основная навигация">
    <a href="#about">О СТУДИИ</a>
    <a href="#master">МАСТЕР</a>
    <a href="#works">ПОРТФОЛИО</a>
    <a href="#calendar">КАЛЕНДАРЬ</a>
    <a href="#merch">МЕРЧ</a>
    <a href="#faq">FAQ</a>
  </nav>
  <a href="#contact" class="header-btn">ОБСУДИТЬ ПРОЕКТ ↗</a>
  <button class="burger" type="button" aria-label="Открыть меню" aria-expanded="false">☰</button>
</header>

<main>
  <section class="hero">
    <div class="hero-top"><span>ТАТУ-СТУДИЯ / АВТОРСКИЕ ПРОЕКТЫ</span><span>EST. 2026</span></div>
    <img class="hero-photo" src="/images/daniil.webp" alt="Даниил Хасанов" data-optional-image>
    <div class="hero-content"><p>ТВОЁ ТЕЛО — ТВОЯ ИСТОРИЯ</p><h1>НЕ ДЛЯ<em>ВСЕХ.</em></h1></div>
    <div class="hero-bottom"><p>Татуировка — это не украшение.<br>Это знак, который остаётся с тобой.</p><a href="#works" class="circle-btn">СМОТРЕТЬ<br>РАБОТЫ ↓</a></div>
    <div class="hero-logo"><img src="/images/logo.webp" alt="" data-optional-image><span>ОРДЕН / ДАНИИЛ ХАСАНОВ</span></div>
    <div class="hero-index">ORDEN · TATTOO STUDIO · 2026</div>
  </section>

  <section class="manifest section" id="about">
    <div class="eyebrow"><span>01 — МАНИФЕСТ</span><span>ОРДЕН / ФИЛОСОФИЯ</span></div>
    <h2>МЫ НЕ СОЗДАЁМ<br><em>УКРАШЕНИЯ.</em></h2>
    <div class="manifest-bottom"><p>Мы создаём знаки, которые становятся частью человека. Каждый проект начинается с разговора, идеи и доверия.</p><span aria-hidden="true">✳</span><small>СМЫСЛ. ФОРМА. ХАРАКТЕР.</small></div>
  </section>

  <section class="master section" id="master">
    <div class="eyebrow"><span>02 — ВОЖАК</span><span>ОСНОВАТЕЛЬ / ТАТУИРОВЩИК</span></div>
    <div class="master-grid">
      <div class="master-image"><img src="/images/daniil.webp" alt="Даниил Хасанов, основатель и татуировщик ОРДЕНА" data-optional-image><span class="image-caption">D. KHASANOV / FOUNDER</span></div>
      <div class="master-info"><small>ЗА КАЖДЫМ ЗНАКОМ — ЧЕЛОВЕК</small><h2>ДАНИИЛ<br><em>ХАСАНОВ</em></h2><p>Основатель ОРДЕНА и татуировщик. Работаю с идеями, в которых есть характер. Не повторяю чужое — ищу точную форму для твоей истории.</p><a href="#contact">ОБСУДИТЬ ПРОЕКТ ↗</a><div class="master-mark">О</div></div>
    </div>
  </section>

  <section class="services section">
    <div class="eyebrow"><span>03 — НАПРАВЛЕНИЯ</span><span>ЧТО МЫ ДЕЛАЕМ</span></div>
    <a href="#contact" class="service"><span>01</span><b>АВТОРСКАЯ ТАТУИРОВКА</b><small>Индивидуальные эскизы и проекты</small><i>↗</i></a>
    <a href="#contact" class="service"><span>02</span><b>ПЕРЕКРЫТИЕ / ОБНОВЛЕНИЕ</b><small>Новая история поверх старой</small><i>↗</i></a>
    <a href="#contact" class="service"><span>03</span><b>КОНСУЛЬТАЦИЯ</b><small>Обсудим идею и масштаб</small><i>↗</i></a>
  </section>

  <section class="works section" id="works">
    <div class="eyebrow"><span>04 — ИЗБРАННОЕ</span><span>ПОРТФОЛИО</span></div>
    <div class="works-heading"><h2>СЛЕД<br><em>ОСТАЁТСЯ.</em></h2><div class="carousel-controls"><span class="carousel-count" aria-live="polite">01 / 06</span><button class="carousel-arrow" type="button" data-direction="prev" aria-label="Предыдущие работы">←</button><button class="carousel-arrow" type="button" data-direction="next" aria-label="Следующие работы">→</button></div></div>
    <div class="gallery" aria-label="Карусель работ" tabindex="0">
      <article class="art art-one"><span>✳</span><small>BLACKWORK / 01</small></article>
      <article class="art art-two"><span>ОРДЕН</span><small>ORNAMENTAL / 02</small></article>
      <article class="art art-three"><span>✕</span><small>CUSTOM / 03</small></article>
      <article class="art art-four"><span>Ⅰ</span><small>LINEWORK / 04</small></article>
      <article class="art art-five"><span>✳</span><small>BLACKWORK / 05</small></article>
      <article class="art art-six"><span>О</span><small>CUSTOM / 06</small></article>
    </div>
    <p class="note"><span>✳</span> ВРЕМЕННЫЕ ПЛЕЙСХОЛДЕРЫ — ЗАМЕНИМ НА ФОТО РЕАЛЬНЫХ РАБОТ.</p>
  </section>

  <section class="calendar section" id="calendar">
    <div class="eyebrow"><span>05 — КАЛЕНДАРЬ</span><span>ЗАПИСЬ НА СЕАНС</span></div>
    <div class="calendar-grid"><div><h2>ВЫБЕРИ<br><em>СВОЙ ДЕНЬ.</em></h2><p>Свободные даты для консультации и записи. Выбери удобную — обсудим детали в личной переписке.</p></div><div class="calendar-panel"><div class="calendar-month"><span>БЛИЖАЙШИЕ ДАТЫ</span><span>ИЮНЬ / 2026</span></div><div class="date-options" role="group" aria-label="Выбрать дату для консультации"><button type="button" class="date-option" data-date="10 июня"><span>СР</span><b>10</b><small>ИЮН</small></button><button type="button" class="date-option" data-date="12 июня"><span>ПТ</span><b>12</b><small>ИЮН</small></button><button type="button" class="date-option" data-date="16 июня"><span>ВТ</span><b>16</b><small>ИЮН</small></button><button type="button" class="date-option" data-date="19 июня"><span>ПТ</span><b>19</b><small>ИЮН</small></button></div><div class="calendar-bottom"><p id="date-status" aria-live="polite">Даты — демонстрационные. Напиши, чтобы уточнить свободное время.</p><a href="#contact">ОБСУДИТЬ ДАТУ ↗</a></div></div></div>
  </section>

  <section class="merch section" id="merch">
    <div class="eyebrow"><span>06 — МЕРЧ</span><span>АТРИБУТИКА ОРДЕНА</span></div>
    <div class="merch-grid"><div><h2>НОСИ<br><em>СВОЙ ЗНАК.</em></h2><p>Скоро здесь появится мерч ОРДЕНА — вещи для своей стаи. Пока готовим первую коллекцию.</p><a href="#contact">УЗНАТЬ О СТАРТЕ ↗</a></div><div class="merch-preview"><span class="merch-symbol">О</span><small>ORDEN / FIRST DROP<br>СКОРО</small><span class="merch-stamp">НЕ ДЛЯ ВСЕХ</span></div></div>
  </section>

  <section class="faq section" id="faq">
    <div class="eyebrow"><span>07 — FAQ</span><span>ЧАСТЫЕ ВОПРОСЫ</span></div>
    <div class="faq-grid"><h2>ЧЕСТНО<br><em>ОТВЕЧАЕМ.</em></h2><div class="faq-list"><details><summary>Сколько стоит татуировка?<span>+</span></summary><p>Стоимость зависит от размера, места и сложности работы. После обсуждения идеи мастер сориентирует по цене и времени.</p></details><details><summary>Можно прийти со своим эскизом?<span>+</span></summary><p>Да, референсы помогают понять направление. Даниил адаптирует идею под тебя и создаст оригинальный эскиз.</p></details><details><summary>Как подготовиться к сеансу?<span>+</span></summary><p>После записи мы расскажем, как подготовиться и что взять с собой. Если есть вопросы по здоровью или уходу, обсуди их с мастером заранее.</p></details></div></div>
  </section>

  <section class="contact section" id="contact">
    <div class="eyebrow"><span>08 — СВЯЗЬ</span><span>ТВОЙ ХОД</span></div>
    <div class="contact-grid"><div><h2>ЕСТЬ<br><em>ИДЕЯ?</em></h2><p>Расскажи, что хочешь набить. Обсудим идею, размер и дальнейшие шаги.</p><div class="contact-stamp">ОРДЕН<br><span>МОСКВА · ПО ЗАПИСИ</span></div></div>
      <form id="booking"><label>ТВОЁ ИМЯ<input name="name" autocomplete="name" placeholder="Как к тебе обращаться?" required></label><label>КОНТАКТ<input name="contact" placeholder="Telegram / телефон" required></label><label>ТВОЯ ИДЕЯ<textarea name="idea" rows="3" placeholder="Расскажи о проекте"></textarea></label><button type="submit">ОТПРАВИТЬ ЗАЯВКУ ↗</button><small id="status" role="status">ДЕМО-ФОРМА. ОТПРАВКА ПОКА НЕ ПОДКЛЮЧЕНА.</small></form>
    </div>
  </section>
</main>

<footer><a href="#top" class="logo" aria-label="ОРДЕН — наверх"><img src="/images/logo.webp" alt="" data-optional-image><span>ОРДЕН</span></a><span>ТАТУ-СТУДИЯ ДАНИИЛА ХАСАНОВА</span><a href="#top" class="back-top">НАВЕРХ ↑</a><small>© ОРДЕН 2026</small></footer>
`;

const burger = document.querySelector('.burger');
const nav = document.querySelector('.header nav');

burger.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(isOpen));
  burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
});

document.querySelectorAll('.header nav a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Открыть меню');
  });
});

document.querySelectorAll('[data-optional-image]').forEach((image) => {
  image.addEventListener('error', () => image.remove(), { once: true });
});

// Reveal sections as they enter the viewport; keep the page readable without JS/IO support.
const revealTargets = document.querySelectorAll('.section > *, .master-grid > *, .contact-grid > *, .hero-content, .hero-bottom');
revealTargets.forEach((element) => element.classList.add('reveal'));
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add('is-visible'));
}

const gallery = document.querySelector('.gallery');
const slides = [...gallery.querySelectorAll('.art')];
const count = document.querySelector('.carousel-count');
const updateCarouselCount = () => {
  const center = gallery.scrollLeft + gallery.clientWidth / 2;
  let nearest = 0;
  slides.forEach((slide, index) => {
    if (Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center) < Math.abs(slides[nearest].offsetLeft + slides[nearest].offsetWidth / 2 - center)) nearest = index;
  });
  count.textContent = `${String(nearest + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
};

document.querySelectorAll('.carousel-arrow').forEach((button) => {
  button.addEventListener('click', () => {
    const direction = button.dataset.direction === 'next' ? 1 : -1;
    const current = slides.reduce((nearest, slide, index) => {
      const center = gallery.scrollLeft + gallery.clientWidth / 2;
      return Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center) < Math.abs(slides[nearest].offsetLeft + slides[nearest].offsetWidth / 2 - center) ? index : nearest;
    }, 0);
    const next = Math.max(0, Math.min(slides.length - 1, current + direction));
    gallery.scrollTo({ left: slides[next].offsetLeft - gallery.offsetLeft, behavior: 'smooth' });
  });
});
gallery.addEventListener('scroll', updateCarouselCount, { passive: true });
window.addEventListener('resize', updateCarouselCount);

document.querySelectorAll('.date-option').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('.date-option.selected')?.classList.remove('selected');
    button.classList.add('selected');
    document.querySelector('#date-status').textContent = `Выбрана дата ${button.dataset.date}. Напиши, чтобы уточнить свободное время.`;
  });
});

document.querySelectorAll('.faq details').forEach((item) => {
  item.addEventListener('toggle', () => {
    if (item.open) document.querySelectorAll('.faq details').forEach((other) => { if (other !== item) other.open = false; });
  });
});

document.querySelector('#booking').addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#status').textContent = 'ЗАЯВКА ЗАПОЛНЕНА. ОТПРАВКА БУДЕТ ПОДКЛЮЧЕНА ПОЗЖЕ.';
  event.currentTarget.querySelector('button').textContent = 'ГОТОВО ✓';
});
