const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
});

document.querySelectorAll('.nav a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Открыть меню');
  });
});

// Reveal sections as they enter the viewport; keep the intro visible for no-JS browsers.
const revealTargets = document.querySelectorAll('.intro, .master-content, .section-heading, .work-card, .calendar-panel, .merch-card, .faq-list, .booking-form');
revealTargets.forEach((element, index) => {
  element.classList.add('js-reveal');
  if (element.classList.contains('work-card') || element.classList.contains('merch-card')) {
    element.style.transitionDelay = `${(index % 3) * 90}ms`;
  }
});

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

const carousel = document.querySelector('.work-carousel');
const cards = [...carousel.querySelectorAll('.work-card')];
const currentSlide = document.querySelector('#slide-current');
const updateCarouselCount = () => {
  const cardWidth = cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(carousel).columnGap || 0);
  const index = Math.min(cards.length, Math.max(1, Math.round(carousel.scrollLeft / cardWidth) + 1));
  currentSlide.textContent = String(index).padStart(2, '0');
};

document.querySelectorAll('.carousel-arrow').forEach((button) => {
  button.addEventListener('click', () => {
    const cardWidth = cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(carousel).columnGap || 0);
    carousel.scrollBy({ left: Number(button.dataset.direction) * cardWidth, behavior: 'smooth' });
  });
});
carousel.addEventListener('scroll', () => requestAnimationFrame(updateCarouselCount), { passive: true });
carousel.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const cardWidth = cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(carousel).columnGap || 0);
    carousel.scrollBy({ left: direction * cardWidth, behavior: 'smooth' });
  }
});

// Keep one FAQ answer open at a time.
document.querySelectorAll('.faq details').forEach((item) => {
  item.addEventListener('toggle', () => {
    if (item.open) document.querySelectorAll('.faq details').forEach((other) => { if (other !== item) other.open = false; });
  });
});

document.querySelector('#booking-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const message = document.querySelector('#form-message');
  message.textContent = 'Спасибо! Форма пока работает в демо-режиме — отправка заявок ещё не подключена.';
  message.classList.add('success');
  event.currentTarget.reset();
});
