<<<<<<< HEAD
const title = document.querySelector('.glitch');

if (title) {
  const pulseGlitch = () => {
    title.classList.remove('is-active');
    void title.offsetWidth;
    title.classList.add('is-active');
    setTimeout(() => title.classList.remove('is-active'), 220);
  };

  setInterval(pulseGlitch, 4000);
}

const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const sliderImage = document.getElementById('sliderImage');
const sliderCaption = document.getElementById('sliderCaption');
const sliderDots = document.getElementById('sliderDots');
const prevButton = document.getElementById('prevPhoto');
const nextButton = document.getElementById('nextPhoto');
const fallbackFiles = ['1.jpeg','2.jpeg','3.jpeg','4.jpeg','5.jpeg','6.jpeg','7.jpeg','8.jpeg','9.jpeg','10.jpeg','11.jpeg','12.jpeg'];
const messages = [
  'O primeiro sorriso nosso ainda me faz derreter por dentro.',
  'Cada passo nosso foi ficando mais bonito e mais nosso.',
  'Você é a calma que eu escolho quando tudo parece confuso.',
  'Aqui está um pedacinho do nosso amor em cada lembrança.',
  'Você me ensina que amor também é carinho no cotidiano.',
  'Eu amo a forma como a vida ficou mais bonita com você.',
  'Mesmo nos dias comuns, você é o meu melhor motivo.',
  'Cada memória nossa é um pequeno presente que eu guardo.',
  'O nosso amor é feito de pequenos detalhes e grandes sentimentos.',
  'Você é a minha paz, a minha alegria e o meu lar.',
  'Eu ainda fico encantado por tudo o que a gente construiu.',
  'E eu sigo escolhendo você, em cada novo amanhecer.'
];
let slides = [];
let currentIndex = 0;
let autoAdvanceTimer = null;

function renderSlider(files) {
  slides = [...files].sort((a, b) => {
    const na = Number(a.match(/\d+/)?.[0] || 0);
    const nb = Number(b.match(/\d+/)?.[0] || 0);
    return na - nb;
  }).map((file, index) => ({
    file,
    caption: messages[index] || 'Eu te amo mais do que palavras conseguem dizer.'
  }));

  if (!slides.length) {
    sliderCaption.textContent = 'Ainda não há fotos para exibir.';
    return;
  }

  renderSlide();
  renderDots();
  startAutoAdvance();
}

function renderSlide() {
  if (!slides.length || !sliderImage || !sliderCaption) return;

  const slide = slides[currentIndex];
  const assetUrl = new URL(`fotos/${slide.file}`, window.location.href);
  sliderImage.src = assetUrl.href;
  sliderImage.alt = `Momento ${currentIndex + 1}`;
  sliderCaption.textContent = slide.caption;
  updateDots();
}

function renderDots() {
  if (!sliderDots) return;
  sliderDots.innerHTML = slides.map((_, index) => `
    <button class="slider-dot ${index === currentIndex ? 'active' : ''}" data-index="${index}" aria-label="Ir para a foto ${index + 1}"></button>
  `).join('');

  sliderDots.querySelectorAll('.slider-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      currentIndex = Number(dot.dataset.index);
      renderSlide();
      resetAutoAdvance();
    });
  });
}

function updateDots() {
  if (!sliderDots) return;
  sliderDots.querySelectorAll('.slider-dot').forEach((dot) => {
    dot.classList.toggle('active', Number(dot.dataset.index) === currentIndex);
  });
}

function startAutoAdvance() {
  clearInterval(autoAdvanceTimer);
  autoAdvanceTimer = setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    renderSlide();
  }, 7000);
}

function resetAutoAdvance() {
  clearInterval(autoAdvanceTimer);
  startAutoAdvance();
}

if (sliderImage && sliderCaption) {
  sliderImage.addEventListener('click', () => {
    const slide = slides[currentIndex];
    if (slide) {
      const assetUrl = new URL(`fotos/${slide.file}`, window.location.href);
      openPhotoModal(assetUrl.href, slide.caption);
    }
  });
}

if (prevButton && nextButton) {
  prevButton.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    renderSlide();
    resetAutoAdvance();
  });

  nextButton.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    renderSlide();
    resetAutoAdvance();
  });
}

renderSlider(fallbackFiles);

const modal = document.getElementById('photoModal');
const modalImage = document.getElementById('modalImage');
const modalMessage = document.getElementById('modalMessage');
const closeModalButton = document.getElementById('closePhotoModal');

function openPhotoModal(src, message) {
  modalImage.src = src;
  modalImage.alt = 'Foto ampliada';
  modalMessage.textContent = '';
  modalMessage.classList.remove('show');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');

  setTimeout(() => {
    modalMessage.textContent = message;
    modalMessage.classList.add('show');
  }, 650);
}

function closePhotoModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

if (closeModalButton) {
  closeModalButton.addEventListener('click', closePhotoModal);
}

if (modal) {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closePhotoModal();
    }
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closePhotoModal();
  }
});

function updateCountdown() {
  const targetDate = new Date('2026-10-05T00:00:00');
  const now = new Date();
  const diff = targetDate - now;

  if (diff <= 0) {
    document.getElementById('countdown').innerHTML = '<div class="box"><div class="value">00</div><div class="label">meses</div></div><div class="box"><div class="value">00</div><div class="label">dias</div></div>';
    return;
  }

  const months = Math.floor((diff / (1000 * 60 * 60 * 24 * 30.44)) % 12);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById('countdown').innerHTML = `
    <div class="box"><div class="value">${months}</div><div class="label">meses</div></div>
    <div class="box"><div class="value">${days}</div><div class="label">dias</div></div>
    <div class="box"><div class="value">${hours}</div><div class="label">hrs</div></div>
    <div class="box"><div class="value">${minutes}</div><div class="label">min</div></div>
    <div class="box"><div class="value">${seconds}</div><div class="label">seg</div></div>
  `;
}

updateCountdown();
setInterval(updateCountdown, 1000);
=======
const title = document.querySelector('.glitch');

if (title) {
  const pulseGlitch = () => {
    title.classList.remove('is-active');
    void title.offsetWidth;
    title.classList.add('is-active');
    setTimeout(() => title.classList.remove('is-active'), 220);
  };

  setInterval(pulseGlitch, 4000);
}

const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const sliderImage = document.getElementById('sliderImage');
const sliderCaption = document.getElementById('sliderCaption');
const sliderDots = document.getElementById('sliderDots');
const prevButton = document.getElementById('prevPhoto');
const nextButton = document.getElementById('nextPhoto');
const fallbackFiles = ['1.jpeg','2.jpeg','3.jpeg','4.jpeg','5.jpeg','6.jpeg','7.jpeg','8.jpeg','9.jpeg','10.jpeg','11.jpeg','12.jpeg'];
const messages = [
  'O primeiro sorriso nosso ainda me faz derreter por dentro.',
  'Cada passo nosso foi ficando mais bonito e mais nosso.',
  'Você é a calma que eu escolho quando tudo parece confuso.',
  'Aqui está um pedacinho do nosso amor em cada lembrança.',
  'Você me ensina que amor também é carinho no cotidiano.',
  'Eu amo a forma como a vida ficou mais bonita com você.',
  'Mesmo nos dias comuns, você é o meu melhor motivo.',
  'Cada memória nossa é um pequeno presente que eu guardo.',
  'O nosso amor é feito de pequenos detalhes e grandes sentimentos.',
  'Você é a minha paz, a minha alegria e o meu lar.',
  'Eu ainda fico encantado por tudo o que a gente construiu.',
  'E eu sigo escolhendo você, em cada novo amanhecer.'
];
let slides = [];
let currentIndex = 0;
let autoAdvanceTimer = null;

function buildAssetUrl(filename) {
  const pathname = window.location.pathname.endsWith('/')
    ? window.location.pathname
    : window.location.pathname.replace(/\/index\.html$/i, '/');
  const basePath = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return new URL(`./fotos/${filename}`, `${window.location.origin}${basePath}`).href;
}

function renderSlider(files) {
  slides = [...files].sort((a, b) => {
    const na = Number(a.match(/\d+/)?.[0] || 0);
    const nb = Number(b.match(/\d+/)?.[0] || 0);
    return na - nb;
  }).map((file, index) => ({
    file,
    caption: messages[index] || 'Eu te amo mais do que palavras conseguem dizer.'
  }));

  if (!slides.length) {
    sliderCaption.textContent = 'Ainda não há fotos para exibir.';
    return;
  }

  renderSlide();
  renderDots();
  startAutoAdvance();
}

function renderSlide() {
  if (!slides.length || !sliderImage || !sliderCaption) return;

  const slide = slides[currentIndex];
  sliderImage.src = buildAssetUrl(slide.file);
  sliderImage.alt = `Momento ${currentIndex + 1}`;
  sliderCaption.textContent = slide.caption;
  updateDots();
}

function renderDots() {
  if (!sliderDots) return;
  sliderDots.innerHTML = slides.map((_, index) => `
    <button class="slider-dot ${index === currentIndex ? 'active' : ''}" data-index="${index}" aria-label="Ir para a foto ${index + 1}"></button>
  `).join('');

  sliderDots.querySelectorAll('.slider-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      currentIndex = Number(dot.dataset.index);
      renderSlide();
      resetAutoAdvance();
    });
  });
}

function updateDots() {
  if (!sliderDots) return;
  sliderDots.querySelectorAll('.slider-dot').forEach((dot) => {
    dot.classList.toggle('active', Number(dot.dataset.index) === currentIndex);
  });
}

function startAutoAdvance() {
  clearInterval(autoAdvanceTimer);
  autoAdvanceTimer = setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    renderSlide();
  }, 7000);
}

function resetAutoAdvance() {
  clearInterval(autoAdvanceTimer);
  startAutoAdvance();
}

if (sliderImage && sliderCaption) {
  sliderImage.addEventListener('click', () => {
    const slide = slides[currentIndex];
    if (slide) {
      openPhotoModal(buildAssetUrl(slide.file), slide.caption);
    }
  });
}

if (prevButton && nextButton) {
  prevButton.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    renderSlide();
    resetAutoAdvance();
  });

  nextButton.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    renderSlide();
    resetAutoAdvance();
  });
}

renderSlider(fallbackFiles);

const modal = document.getElementById('photoModal');
const modalImage = document.getElementById('modalImage');
const modalMessage = document.getElementById('modalMessage');
const closeModalButton = document.getElementById('closePhotoModal');

function openPhotoModal(src, message) {
  modalImage.src = src;
  modalImage.alt = 'Foto ampliada';
  modalMessage.textContent = '';
  modalMessage.classList.remove('show');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');

  setTimeout(() => {
    modalMessage.textContent = message;
    modalMessage.classList.add('show');
  }, 650);
}

function closePhotoModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

if (closeModalButton) {
  closeModalButton.addEventListener('click', closePhotoModal);
}

if (modal) {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closePhotoModal();
    }
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closePhotoModal();
  }
});

function updateCountdown() {
  const targetDate = new Date('2026-10-05T00:00:00');
  const now = new Date();
  const diff = targetDate - now;

  if (diff <= 0) {
    document.getElementById('countdown').innerHTML = `
      <div class="box"><div class="value">00</div><div class="label">meses</div></div>
      <div class="box"><div class="value">00</div><div class="label">dias</div></div>
      <div class="box"><div class="value">00</div><div class="label">horas</div></div>
      <div class="box"><div class="value">00</div><div class="label">min</div></div>
      <div class="box"><div class="value">00</div><div class="label">seg</div></div>
    `;
    return;
  }

  const nowDateOnly = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const targetDateOnly = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate());
  const dayMs = 1000 * 60 * 60 * 24;

  let months = (targetDateOnly.getFullYear() - nowDateOnly.getFullYear()) * 12 + (targetDateOnly.getMonth() - nowDateOnly.getMonth());
  let afterMonths = new Date(nowDateOnly.getFullYear(), nowDateOnly.getMonth() + months, nowDateOnly.getDate());

  while (afterMonths > targetDateOnly) {
    months -= 1;
    afterMonths = new Date(nowDateOnly.getFullYear(), nowDateOnly.getMonth() + months, nowDateOnly.getDate());
  }

  const days = Math.max(0, Math.floor((targetDateOnly - afterMonths) / dayMs));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById('countdown').innerHTML = `
    <div class="box"><div class="value">${String(months).padStart(2, '0')}</div><div class="label">meses</div></div>
    <div class="box"><div class="value">${String(days).padStart(2, '0')}</div><div class="label">dias</div></div>
    <div class="box"><div class="value">${String(hours).padStart(2, '0')}</div><div class="label">horas</div></div>
    <div class="box"><div class="value">${String(minutes).padStart(2, '0')}</div><div class="label">min</div></div>
    <div class="box"><div class="value">${String(seconds).padStart(2, '0')}</div><div class="label">seg</div></div>
  `;
}

updateCountdown();
setInterval(updateCountdown, 1000);
>>>>>>> 3a36c3d (Primeiro commit do site romântico)
