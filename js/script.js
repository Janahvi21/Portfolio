/* ==========================================================================
   JANAHVI VISHNU LOKE — PORTFOLIO INTERACTIONS & ANIMATIONS
   Vanilla JS + GSAP / ScrollTrigger + Lucide Icons
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     Configuration
     ------------------------------------------------------------------------ */
  const CONFIG = {
    email: 'janahviloke7265@gmail.com',
    // Paste your Formspree endpoint URL here once created (e.g. "https://formspree.io/f/xxxxxxx")
    formspreeEndpoint: '',
    resumePath: 'assets/resume.pdf',
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer;

  function showToast(message, duration = 3800) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, duration);
  }

  function initIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  /* ------------------------------------------------------------------------
     Theme Toggle (Dark Default / Light Option)
     ------------------------------------------------------------------------ */
  function initTheme() {
    const toggleBtn = document.getElementById('themeToggle');
    const saved = localStorage.getItem('portfolio-theme');
    const initialTheme = saved === 'light' || saved === 'dark' ? saved : 'dark';
    document.documentElement.setAttribute('data-theme', initialTheme);

    if (!toggleBtn) return;
    toggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('portfolio-theme', next);

      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute('content', next === 'dark' ? '#070913' : '#f4f5fb');
      }
    });
  }

  /* ------------------------------------------------------------------------
     Sticky Navbar, Scroll Progress, Back to Top & Active Indicator
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const navbar = document.getElementById('navbar');
    const progressBar = document.getElementById('scrollProgress');
    const backToTop = document.getElementById('backToTop');
    const hamburger = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const desktopLinks = Array.from(document.querySelectorAll('.nav-link'));
    const mobileLinks = Array.from(document.querySelectorAll('.mobile-nav-link'));
    const indicator = document.getElementById('navIndicator');
    const sections = Array.from(document.querySelectorAll('main section[id], #certifications'));

    function updateIndicator(activeLink) {
      if (!indicator || !activeLink || window.innerWidth <= 1024) {
        if (indicator) indicator.style.opacity = '0';
        return;
      }
      const parentRect = activeLink.parentElement.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      const width = Math.max(20, linkRect.width - 20);
      const offsetX = linkRect.left - parentRect.left + (linkRect.width - width) / 2;
      indicator.style.width = `${width}px`;
      indicator.style.transform = `translateX(${offsetX}px)`;
      indicator.style.opacity = '1';
    }

    function setActiveSection(id) {
      let matchedDesktop = null;
      desktopLinks.forEach((link) => {
        const isActive = link.dataset.section === id;
        link.classList.toggle('active', isActive);
        if (isActive) matchedDesktop = link;
      });
      mobileLinks.forEach((link) => {
        link.classList.toggle('active', link.dataset.section === id);
      });
      if (matchedDesktop) updateIndicator(matchedDesktop);
    }

    // Mobile Menu toggle
    function closeMobileMenu() {
      if (!hamburger || !mobileMenu) return;
      hamburger.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.classList.remove('is-open');
      mobileMenu.setAttribute('aria-hidden', 'true');
    }

    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', () => {
        const isOpen = hamburger.classList.toggle('is-open');
        hamburger.setAttribute('aria-expanded', String(isOpen));
        mobileMenu.classList.toggle('is-open', isOpen);
        mobileMenu.setAttribute('aria-hidden', String(!isOpen));
      });

      mobileLinks.forEach((link) => link.addEventListener('click', closeMobileMenu));
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMobileMenu();
      });
      window.addEventListener('resize', () => {
        if (window.innerWidth > 1024) closeMobileMenu();
        const active = desktopLinks.find((l) => l.classList.contains('active'));
        if (active) updateIndicator(active);
      });
    }

    // Scroll state (navbar, progress bar, back to top)
    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

        if (progressBar) progressBar.style.width = `${progress}%`;
        if (navbar) navbar.classList.toggle('scrolled', scrollTop > 24);
        if (backToTop) backToTop.classList.toggle('visible', scrollTop > 420);

        // Compute active section reliably
        const viewportProbe = scrollTop + window.innerHeight * 0.34;
        let currentId = 'home';
        sections.forEach((sec) => {
          const top = sec.getBoundingClientRect().top + scrollTop;
          if (viewportProbe >= top) {
            currentId = sec.id;
          }
        });
        if (scrollTop + window.innerHeight >= document.documentElement.scrollHeight - 20) {
          currentId = 'contact';
        }
        setActiveSection(currentId);
        ticking = false;
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Hover preview on indicator
    desktopLinks.forEach((link) => {
      link.addEventListener('mouseenter', () => updateIndicator(link));
      link.addEventListener('mouseleave', () => {
        const active = desktopLinks.find((l) => l.classList.contains('active'));
        if (active) updateIndicator(active);
      });
    });

    // Back to top click
    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });
    }

    // Re-position after fonts settle
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        const active = desktopLinks.find((l) => l.classList.contains('active'));
        if (active) updateIndicator(active);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Resume Availability Check (Honest Handling — Never Downloads Fake File)
     ------------------------------------------------------------------------ */
  function initResumeLinks() {
    const resumeLinks = document.querySelectorAll('.js-resume-link');
    resumeLinks.forEach((link) => {
      link.addEventListener('click', async (event) => {
        if (window.location.protocol === 'file:') {
          return;
        }
        event.preventDefault();
        try {
          const res = await fetch(CONFIG.resumePath, { method: 'HEAD' });
          if (res.ok) {
            const a = document.createElement('a');
            a.href = CONFIG.resumePath;
            a.download = 'Janahvi_Vishnu_Loke_Resume.pdf';
            document.body.appendChild(a);
            a.click();
            a.remove();
          } else {
            showToast('Resume PDF has not been uploaded yet. Place your PDF at assets/resume.pdf.', 5000);
          }
        } catch {
          showToast('Resume PDF is not available yet. Place your PDF at assets/resume.pdf.', 5000);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Copy Email Button
     ------------------------------------------------------------------------ */
  function initCopyEmail() {
    const copyBtn = document.getElementById('copyEmailBtn');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(CONFIG.email);
        } else {
          const tmp = document.createElement('textarea');
          tmp.value = CONFIG.email;
          tmp.setAttribute('readonly', '');
          tmp.style.position = 'fixed';
          tmp.style.opacity = '0';
          document.body.appendChild(tmp);
          tmp.select();
          document.execCommand('copy');
          tmp.remove();
        }
        showToast('Email copied: ' + CONFIG.email, 2800);
      } catch {
        showToast('Could not copy automatically. Email: ' + CONFIG.email, 4200);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Contact Form Validation & Honest Submission Handling
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const msgInput = document.getElementById('contactMessage');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const msgError = document.getElementById('messageError');
    const statusBox = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');

    if (!form) return;

    function clearError(input, errEl) {
      input.classList.remove('invalid');
      if (errEl) errEl.textContent = '';
    }

    function setError(input, errEl, message) {
      input.classList.add('invalid');
      if (errEl) errEl.textContent = message;
    }

    function validate() {
      let valid = true;
      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const msgVal = msgInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      clearError(nameInput, nameError);
      clearError(emailInput, emailError);
      clearError(msgInput, msgError);

      if (nameVal.length < 2) {
        setError(nameInput, nameError, 'Please enter your name (at least 2 characters).');
        valid = false;
      }

      if (!emailRegex.test(emailVal)) {
        setError(emailInput, emailError, 'Please enter a valid email address.');
        valid = false;
      }

      if (msgVal.length < 10) {
        setError(msgInput, msgError, 'Please write a short message (at least 10 characters).');
        valid = false;
      }

      return valid;
    }

    [nameInput, emailInput, msgInput].forEach((input) => {
      input.addEventListener('input', () => {
        if (input === nameInput) clearError(nameInput, nameError);
        if (input === emailInput) clearError(emailInput, emailError);
        if (input === msgInput) clearError(msgInput, msgError);
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!statusBox) return;
      statusBox.hidden = true;
      statusBox.className = 'form-status';

      if (!validate()) return;

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = msgInput.value.trim();

      // If no real backend endpoint is configured, DO NOT display a fake success message
      if (!CONFIG.formspreeEndpoint) {
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
        const mailtoHref = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;

        statusBox.classList.add('status-warning');
        statusBox.innerHTML = '';

        const text = document.createElement('p');
        text.textContent =
          'Your message passed validation, but the contact form backend (Formspree) is not configured yet. To send it directly right now, open your email app or copy the message below.';
        statusBox.appendChild(text);

        const actions = document.createElement('div');
        actions.className = 'form-status-actions';

        const mailBtn = document.createElement('a');
        mailBtn.href = mailtoHref;
        mailBtn.className = 'form-status-btn';
        mailBtn.textContent = 'Open Email App';

        const copyMsgBtn = document.createElement('button');
        copyMsgBtn.type = 'button';
        copyMsgBtn.className = 'form-status-btn secondary';
        copyMsgBtn.textContent = 'Copy Message';
        copyMsgBtn.addEventListener('click', async () => {
          const formatted = `To: ${CONFIG.email}\nFrom: ${name} <${email}>\n\n${message}`;
          try {
            await navigator.clipboard.writeText(formatted);
            showToast('Formatted message copied to clipboard.');
          } catch {
            showToast('Copy unavailable. Please use the Open Email App button.');
          }
        });

        actions.appendChild(mailBtn);
        actions.appendChild(copyMsgBtn);
        statusBox.appendChild(actions);
        statusBox.hidden = false;
        return;
      }

      // Real Formspree Submission when configured
      submitBtn.disabled = true;
      try {
        const response = await fetch(CONFIG.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, message }),
        });

        if (response.ok) {
          statusBox.classList.add('status-success');
          statusBox.textContent = 'Thank you! Your message has been sent successfully.';
          form.reset();
        } else {
          statusBox.classList.add('status-error');
          statusBox.textContent = `Could not send your message right now. Please email ${CONFIG.email} directly.`;
        }
      } catch {
        statusBox.classList.add('status-error');
        statusBox.textContent = `Network error while sending. Please email ${CONFIG.email} directly.`;
      } finally {
        submitBtn.disabled = false;
        statusBox.hidden = false;
      }
    });
  }

  /* ------------------------------------------------------------------------
     Project Card 3D Tilt & Cursor Glow (Desktop Only)
     ------------------------------------------------------------------------ */
  function initCardInteractions() {
    if (prefersReducedMotion || isTouchDevice) return;

    const cards = document.querySelectorAll('.tilt-card');
    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = (x / rect.width) * 100;
        const py = (y / rect.height) * 100;

        card.style.setProperty('--mouse-x', `${px}%`);
        card.style.setProperty('--mouse-y', `${py}%`);

        const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 3.5;
        const rotateX = -((y - rect.height / 2) / (rect.height / 2)) * 3.5;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    // Subtle magnetic CTA buttons
    const magBtns = document.querySelectorAll('.magnetic-btn');
    magBtns.forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     Lightweight Interactive Hero Particles
     ------------------------------------------------------------------------ */
  function initHeroParticles() {
    if (prefersReducedMotion) return;
    const canvas = document.getElementById('heroParticles');
    const hero = document.getElementById('home');
    if (!canvas || !hero) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;
    let isVisible = true;
    const count = window.innerWidth < 640 ? 22 : 44;

    function resize() {
      const rect = hero.getBoundingClientRect();
      width = canvas.width = Math.max(1, Math.floor(rect.width));
      height = canvas.height = Math.max(1, Math.floor(rect.height));
    }

    function seed() {
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.6,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        alpha: Math.random() * 0.45 + 0.18,
      }));
    }

    function draw() {
      if (!isVisible) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(196, 181, 253, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 115) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - dist / 115) * 0.12})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      rafId = window.requestAnimationFrame(draw);
    }

    resize();
    seed();
    draw();

    window.addEventListener('resize', () => {
      resize();
      seed();
    }, { passive: true });

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        const visible = entries[0].isIntersecting;
        if (visible && !isVisible) {
          isVisible = true;
          draw();
        } else if (!visible && isVisible) {
          isVisible = false;
          if (rafId) cancelAnimationFrame(rafId);
        }
      });
      obs.observe(hero);
    }
  }

  /* ------------------------------------------------------------------------
     GSAP & ScrollTrigger Animations (with Safe Fallback)
     ------------------------------------------------------------------------ */
  function initAnimations() {
    if (prefersReducedMotion || !window.gsap) return;

    const gsap = window.gsap;
    if (window.ScrollTrigger) {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    // Hero staggered entrance (safe from() leaves content visible if script fails)
    gsap.from('.hero-anim', {
      y: 26,
      opacity: 0,
      duration: 0.78,
      stagger: 0.09,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });

    if (window.ScrollTrigger) {
      gsap.utils.toArray('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.68,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // Stagger subtle pop-in on skill badges
      gsap.utils.toArray('.skill-card').forEach((card) => {
        const tags = card.querySelectorAll('.skill-tag');
        if (!tags.length) return;
        gsap.from(tags, {
          y: 10,
          opacity: 0,
          duration: 0.4,
          stagger: 0.035,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            once: true,
          },
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initIcons();
    initTheme();
    initNavigation();
    initResumeLinks();
    initCopyEmail();
    initContactForm();
    initCardInteractions();
    initHeroParticles();
    initAnimations();
  });
})();
