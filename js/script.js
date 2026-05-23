document.addEventListener('DOMContentLoaded', () => {

  // ===================== MOBILE NAV =====================
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navbar = document.getElementById('navbar');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // ===================== NAVBAR SCROLL =====================
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // ===================== ACTIVE NAV LINK =====================
  const sections = document.querySelectorAll('section[id]');
  const updateActiveLink = () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  };

  window.addEventListener('scroll', updateActiveLink);
  updateActiveLink();

  // ===================== VIDEO PLAYER =====================
  const videoIframe = document.getElementById('videoIframe');
  const videoOverlay = document.getElementById('videoOverlay');
  const videoClose = document.getElementById('videoClose');
  const videoSection = document.getElementById('videoPlayer');

  const openVideo = (id) => {
    if (!id) return;
    videoIframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&mute=1';
    videoSection.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  document.querySelectorAll('.cours-card').forEach(card => {
    card.addEventListener('click', () => {
      openVideo(card.dataset.video);
    });
  });

  const closeVideo = () => {
    videoSection.classList.remove('active');
    videoIframe.src = '';
    document.body.style.overflow = '';
  };

  videoClose.addEventListener('click', closeVideo);
  videoOverlay.addEventListener('click', closeVideo);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeVideo();
  });

  // ===================== SCROLL REVEAL =====================
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.cours-card, .level-card, .planning-day').forEach(el => {
    observer.observe(el);
  });

  // ===================== COUNTER ANIMATION =====================
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-number').forEach(el => {
    counterObserver.observe(el);
  });

  function animateCounter(el, target) {
    let current = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current + (target === 300 ? '+' : '');
    }, 25);
  }

  // ===================== SMOOTH SCROLL FOR ANCHOR LINKS =====================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ===================== CONTACT FORM =====================
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = '✓ Envoyé !';
      btn.style.background = '#7bc4a8';
      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        contactForm.reset();
      }, 2500);
    });
  }

  // ===================== LEVEL NAVIGATION =====================
  document.querySelectorAll('.level-card').forEach(card => {
    card.addEventListener('click', (e) => {
      const href = card.getAttribute('href');
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  console.log('🧘 Yoga with Lamia — Trouve ton équilibre');
});
