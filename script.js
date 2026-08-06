/* ============================================
   TEAM PORTFOLIO - JAVASCRIPT (Multi-Page)
   Features: Dark Mode, Mobile Nav, Active Nav,
   Smooth Scroll, Scroll Reveal, Typing Effect,
   Form Validation, Back to Top
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================
  // ELEMENT REFERENCES
  // ============================================
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-links a');
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-links');
  const mobileOverlay = document.querySelector('.mobile-overlay');
  const themeToggle = document.querySelector('.theme-toggle');
  const backToTop = document.querySelector('.back-to-top');
  const contactForm = document.getElementById('contactForm');
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const skillBars = document.querySelectorAll('.skill-bar-fill');

  // ============================================
  // ACTIVE NAV LINK (Based on Current Page)
  // ============================================
  function setActiveNav() {
    let currentPage = window.location.pathname.split('/').pop() || 'index.html';
    if (currentPage === '' || currentPage === '/') currentPage = 'index.html';

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === currentPage) {
        link.classList.add('active');
      }
    });
  }

  setActiveNav();

  // ============================================
  // DARK MODE TOGGLE
  // ============================================
  const savedTheme = localStorage.getItem('theme');

  // Apply saved theme on load
  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    if (themeToggle) themeToggle.innerHTML = '🌙';
  } else {
    if (themeToggle) themeToggle.innerHTML = '☀️';
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');
      const isLight = document.body.classList.contains('light-mode');

      // Update icon with a smooth rotation
      themeToggle.style.transform = 'rotate(360deg) scale(1.1)';
      setTimeout(() => {
        themeToggle.innerHTML = isLight ? '🌙' : '☀️';
        themeToggle.style.transform = '';
      }, 200);

      // Save preference
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });
  }

  // ============================================
  // MOBILE NAVIGATION MENU
  // ============================================
  function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('open');
    mobileOverlay.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
  }

  function closeMobileMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
    mobileOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (hamburger) {
    hamburger.addEventListener('click', toggleMobileMenu);
  }

  if (mobileOverlay) {
    mobileOverlay.addEventListener('click', closeMobileMenu);
  }

  // Close menu when a nav link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu && navMenu.classList.contains('open')) {
      closeMobileMenu();
    }
  });

  // ============================================
  // STICKY NAVBAR ON SCROLL
  // ============================================
  function handleNavScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  // ============================================
  // BACK TO TOP BUTTON
  // ============================================
  function handleBackToTop() {
    if (!backToTop) return;
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============================================
  // SCROLL REVEAL ANIMATIONS
  // ============================================
  function revealOnScroll() {
    const windowHeight = window.innerHeight;
    const revealPoint = 100;

    revealElements.forEach(el => {
      const elementTop = el.getBoundingClientRect().top;
      if (elementTop < windowHeight - revealPoint) {
        el.classList.add('revealed');
      }
    });
  }

  // ============================================
  // SKILL BAR ANIMATION
  // ============================================
  let skillsAnimated = false;

  function animateSkillBars() {
    if (skillsAnimated || skillBars.length === 0) return;

    const firstBar = skillBars[0];
    const barTop = firstBar.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (barTop < windowHeight - 100) {
      skillBars.forEach(bar => {
        const targetWidth = bar.getAttribute('data-width');
        bar.style.width = targetWidth;
      });
      skillsAnimated = true;
    }
  }

  // ============================================
  // COMBINED SCROLL HANDLER (Performance)
  // ============================================
  let ticking = false;

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        handleNavScroll();
        handleBackToTop();
        revealOnScroll();
        animateSkillBars();
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // ============================================
  // TYPING EFFECT IN HERO SECTION
  // ============================================
  const typingElement = document.getElementById('typingText');
  const phrases = [
    'Web Developers',
    'UI/UX Designers',
    'Creative Thinkers',
    'Team Players',
    'Problem Solvers'
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    if (!typingElement) return;

    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      typingSpeed = 2000;
      isDeleting = true;
    }

    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 500;
    }

    setTimeout(typeEffect, typingSpeed);
  }

  // Start typing only if element exists (home page)
  if (typingElement) {
    typeEffect();
  }

  // ============================================
  // CONTACT FORM VALIDATION
  // ============================================
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const messageInput = document.getElementById('message');
      const formSuccess = document.querySelector('.form-success');

      let isValid = true;

      // Reset all errors
      clearErrors();

      // Validate Name
      if (nameInput.value.trim() === '') {
        showError(nameInput, 'Please enter your name');
        isValid = false;
      } else if (nameInput.value.trim().length < 2) {
        showError(nameInput, 'Name must be at least 2 characters');
        isValid = false;
      }

      // Validate Email
      if (emailInput.value.trim() === '') {
        showError(emailInput, 'Please enter your email');
        isValid = false;
      } else if (!isValidEmail(emailInput.value.trim())) {
        showError(emailInput, 'Please enter a valid email address');
        isValid = false;
      }

      // Validate Message
      if (messageInput.value.trim() === '') {
        showError(messageInput, 'Please enter a message');
        isValid = false;
      } else if (messageInput.value.trim().length < 10) {
        showError(messageInput, 'Message must be at least 10 characters');
        isValid = false;
      }

      // If form is valid, show success
      if (isValid) {
        formSuccess.classList.add('show');
        contactForm.reset();

        setTimeout(() => {
          formSuccess.classList.remove('show');
        }, 5000);
      }
    });

    // Real-time validation on input
    const formInputs = contactForm.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
      input.addEventListener('input', () => {
        const errorEl = input.parentElement.querySelector('.form-error');
        if (errorEl) {
          errorEl.classList.remove('show');
        }
        input.style.borderColor = '';
      });
    });
  }

  function showError(input, message) {
    const formGroup = input.parentElement;
    const errorEl = formGroup.querySelector('.form-error');
    if (errorEl) {
      errorEl.textContent = '⚠ ' + message;
      errorEl.classList.add('show');
    }
    input.style.borderColor = '#ef4444';
  }

  function clearErrors() {
    document.querySelectorAll('.form-error').forEach(err => {
      err.classList.remove('show');
    });
    document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
      input.style.borderColor = '';
    });
  }

  function isValidEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
  }

  // ============================================
  // SMOOTH SCROLL (for in-page anchors only)
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // ============================================
  // FLOATING PARTICLES IN HERO
  // ============================================
  const particlesContainer = document.querySelector('.hero-particles');

  if (particlesContainer) {
    for (let i = 0; i < 30; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
      particle.style.animationDelay = (Math.random() * 10) + 's';
      particle.style.width = (Math.random() * 3 + 1) + 'px';
      particle.style.height = particle.style.width;
      particlesContainer.appendChild(particle);
    }
  }

  // ============================================
  // INITIAL CALLS
  // ============================================
  handleNavScroll();
  revealOnScroll();
  animateSkillBars();

});
