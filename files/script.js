/* ============================================
   VOYA TRAVEL — script.js
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ——— CUSTOM CURSOR ——— */
  const cursor       = document.getElementById('cursor');
  const cursorFollow = document.getElementById('cursor-follower');
  let mouseX = 0, mouseY = 0;
  let followX = 0, followY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  // Smooth follower
  (function animateFollower() {
    followX += (mouseX - followX) * 0.12;
    followY += (mouseY - followY) * 0.12;
    cursorFollow.style.left = followX + 'px';
    cursorFollow.style.top  = followY + 'px';
    requestAnimationFrame(animateFollower);
  })();

  // Hover scale
  document.querySelectorAll('a, button, .dest-card, .filter-btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
      cursor.style.background = 'rgba(201,168,76,0.4)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      cursor.style.background = '#c9a84c';
    });
  });


  /* ——— NAV SCROLL ——— */
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });


  /* ——— HAMBURGER / MOBILE MENU ——— */
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  let menuOpen = false;

  hamburger.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('open', menuOpen);
    const spans = hamburger.querySelectorAll('span');
    if (menuOpen) {
      spans[0].style.transform = 'translateY(6px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-6px) rotate(-45deg)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      menuOpen = false;
      mobileMenu.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => {
        s.style.transform = ''; s.style.opacity = '';
      });
    });
  });


  /* ——— HERO SLIDESHOW ——— */
  const slides   = document.querySelectorAll('.hero-slide');
  const slideBtns = document.querySelectorAll('.slide-btn');
  let currentSlide = 0;
  let slideTimer;

  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    slideBtns[currentSlide].classList.remove('active');
    currentSlide = index;
    slides[currentSlide].classList.add('active');
    slideBtns[currentSlide].classList.add('active');
  }

  function nextSlide() {
    goToSlide((currentSlide + 1) % slides.length);
  }

  function startSlideTimer() {
    clearInterval(slideTimer);
    slideTimer = setInterval(nextSlide, 5000);
  }

  slideBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      goToSlide(i);
      startSlideTimer();
    });
  });

  startSlideTimer();


  /* ——— HERO REVEAL ANIMATIONS ——— */
  const heroRevealEls = document.querySelectorAll('.hero-content .reveal');
  const heroLines     = document.querySelectorAll('.hero-title .line');

  setTimeout(() => {
    heroRevealEls.forEach(el => el.classList.add('in-view'));
    heroLines.forEach(line => line.classList.add('in-view'));
  }, 200);


  /* ——— ANIMATED COUNTERS ——— */
  const counters  = document.querySelectorAll('.num');
  let countersStarted = false;

  function startCounters() {
    if (countersStarted) return;
    countersStarted = true;
    counters.forEach(counter => {
      const target = parseInt(counter.dataset.target);
      const duration = 2000;
      const start = performance.now();
      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        counter.textContent = Math.floor(eased * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
    });
  }

  // Start on first scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) startCounters();
  }, { once: false });


  /* ——— DESTINATION FILTER ——— */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const destCards  = document.querySelectorAll('.dest-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      destCards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        if (match) {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
          card.style.display = '';
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.96)';
          setTimeout(() => {
            if (!match) card.style.display = 'none';
          }, 400);
        }
      });
    });
  });


  /* ——— TESTIMONIAL CAROUSEL ——— */
  const testimonials = document.querySelectorAll('.testimonial');
  const tPrev        = document.getElementById('t-prev');
  const tNext        = document.getElementById('t-next');
  let currentT = 0;

  function showTestimonial(index) {
    testimonials[currentT].classList.remove('active');
    currentT = (index + testimonials.length) % testimonials.length;
    testimonials[currentT].classList.add('active');
  }

  tPrev.addEventListener('click', () => showTestimonial(currentT - 1));
  tNext.addEventListener('click', () => showTestimonial(currentT + 1));

  // Auto-rotate testimonials
  setInterval(() => showTestimonial(currentT + 1), 6000);


  /* ——— NEWSLETTER FORM ——— */
  const nlForm = document.getElementById('nl-form');
  const nlMsg  = document.getElementById('nl-msg');

  nlForm.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('nl-email').value;
    nlMsg.textContent = '✦ Thank you! Travel dispatches are on their way.';
    document.getElementById('nl-email').value = '';
    setTimeout(() => { nlMsg.textContent = ''; }, 5000);
  });


  /* ——— CONTACT FORM ——— */
  const contactForm = document.getElementById('contact-form');
  const formMsg     = document.getElementById('form-msg');

  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    formMsg.textContent = '✦ Your dream journey request has been received. We\'ll be in touch within 24 hours.';
    contactForm.reset();
    setTimeout(() => { formMsg.textContent = ''; }, 7000);
  });


  /* ——— SCROLL REVEAL ——— */
  const revealElements = document.querySelectorAll(
    '.dest-card, .exp-item, .about-text, .about-img, .contact-info, .contact-form, .section-header, .exp-left, .exp-right'
  );

  revealElements.forEach(el => el.classList.add('scroll-reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings
        const siblings = Array.from(entry.target.parentElement.querySelectorAll('.scroll-reveal'));
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  revealElements.forEach(el => revealObserver.observe(el));


  /* ——— PARALLAX HERO ——— */
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroBg  = document.querySelector('.hero-bg');
    if (heroBg && scrollY < window.innerHeight) {
      heroBg.style.transform = `translateY(${scrollY * 0.3}px)`;
    }
  });


  /* ——— SMOOTH ACTIVE NAV LINK ——— */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.style.color = 'var(--gold)';
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));

});
