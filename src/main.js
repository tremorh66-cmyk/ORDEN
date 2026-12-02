import './style.css';

const app = document.querySelector('#app');

app.innerHTML = `
<header class="header" id="top">
  <a href="#top" class="logo" aria-label="ОРДЕН — на главную">
    <img src="/images/logo.webp" alt="" data-optional-image>
    <span>ОРДЕН</span>
  </a>
  <nav aria-label="Основная навигация">
    <a href="#master">МАСТЕР</a>
    <a href="#about">ФИЛОСОФИЯ</a>
    <a href="#works">РАБОТЫ</a>
    <a href="#contact">КОНТАКТЫ</a>
  </nav>
  <a href="#contact" class="header-btn">ОБСУДИТЬ ПРОЕКТ ↗</a>
  <button class="burger" type="button" aria-label="Открыть меню" aria-expanded="false">☰</button>
</header>

<main>
  <section class="hero">
    <div class="hero-top"><span>ТАТУ-СТУДИЯ / АВТОРСКИЕ ПРОЕКТЫ</span><span>EST. 2026</span></div>
    <img class="hero-photo" src="/images/daniil.webp" alt="Даниил Хасанов" data-optional-image>
    <div class="hero-content">
      <p>ТВОЁ ТЕЛО — ТВОЯ ИСТОРИЯ</p>
      <h1>НЕ ДЛЯ<em>ВСЕХ.</em></h1>
    </div>
    <div class="hero-bottom">
      <p>Татуировка — это не украшение.<br>Это знак, который остаётся с тобой.</p>
      <a href="#works" class="circle-btn">СМОТРЕТЬ<br>РАБОТЫ ↓</a>
    </div>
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
    <h2>СЛЕД<br><em>ОСТАЁТСЯ.</em></h2>
    <div class="gallery">
      <div class="art art-one"><span>✳</span><small>BLACKWORK</small></div>
      <div class="art art-two"><span>ОРДЕН</span><small>ORNAMENTAL</small></div>
      <div class="art art-three"><span>✕</span><small>CUSTOM</small></div>
    </div>
    <p class="note"><span>✳</span> ВРЕМЕННЫЕ ПЛЕЙСХОЛДЕРЫ — ЗАМЕНИМ НА ФОТО РЕАЛЬНЫХ РАБОТ.</p>
  </section>

  <section class="contact section" id="contact">
    <div class="eyebrow"><span>05 — СВЯЗЬ</span><span>ТВОЙ ХОД</span></div>
    <div class="contact-grid">
      <div><h2>ЕСТЬ<br><em>ИДЕЯ?</em></h2><p>Расскажи, что хочешь набить. Обсудим идею, размер и дальнейшие шаги.</p><div class="contact-stamp">ОРДЕН<br><span>МОСКВА · ПО ЗАПИСИ</span></div></div>
      <form id="booking">
        <label>ТВОЁ ИМЯ<input name="name" autocomplete="name" placeholder="Как к тебе обращаться?" required></label>
        <label>КОНТАКТ<input name="contact" placeholder="Telegram / телефон" required></label>
        <label>ТВОЯ ИДЕЯ<textarea name="idea" rows="3" placeholder="Расскажи о проекте"></textarea></label>
        <button type="submit">ОТПРАВИТЬ ЗАЯВКУ ↗</button>
        <small id="status" role="status">ДЕМО-ФОРМА. ОТПРАВКА ПОКА НЕ ПОДКЛЮЧЕНА.</small>
      </form>
    </div>
  </section>
</main>

<footer>
  <a href="#top" class="logo" aria-label="ОРДЕН — наверх"><img src="/images/logo.webp" alt="" data-optional-image><span>ОРДЕН</span></a>
  <span>ТАТУ-СТУДИЯ ДАНИИЛА ХАСАНОВА</span>
  <a href="#top" class="back-top">НАВЕРХ ↑</a>
  <small>© ОРДЕН 2026</small>
</footer>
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

// Images are intentionally optional until the studio's supplied photos are added.
document.querySelectorAll('[data-optional-image]').forEach((image) => {
  image.addEventListener('error', () => image.remove(), { once: true });
});

document.querySelector('#booking').addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#status').textContent = 'ЗАЯВКА ЗАПОЛНЕНА. ОТПРАВКА БУДЕТ ПОДКЛЮЧЕНА ПОЗЖЕ.';
  event.currentTarget.querySelector('button').textContent = 'ГОТОВО ✓';
});
