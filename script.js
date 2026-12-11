/* ═══════════════════════════════════════════════════
   PORTFOLIO JAVASCRIPT
   Particle BG · Typewriter · Counters · Scroll FX
   Tabs · Filters · Form · Navbar
═══════════════════════════════════════════════════ */

'use strict';

/* ─── Particle Canvas Background ─────────────────── */
(function initParticles() {
  const canvas = document.getElementById('bg-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, particles;

  const COLORS = ['#6c63ff', '#00d4ff', '#ff6584', '#a78bfa'];
  const COUNT  = 70;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function randomParticle() {
    return {
      x:  Math.random() * W,
      y:  Math.random() * H,
      r:  Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.5 + 0.15,
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: COUNT }, randomParticle);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
    });

    // Draw connecting lines
    ctx.globalAlpha = 1;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(108,99,255,${0.12 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function update() {
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    });
  }

  function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', resize);
  init();
  loop();
}());

/* ─── Navbar: scroll effect + active link ────────── */
(function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);

    // Highlight active section
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });

  // Close menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
  });
}());

/* ─── Typewriter effect for hero roles ──────────── */
(function initTypewriter() {
  const el    = document.getElementById('role-dynamic');
  const roles = [
    'End-to-End Manual Testing.',
    'Regression & Release Validation.',
    'Fintech & Payment QA.',
    'AI Agents for Software Testing.',
    'Agentic AI & Automation.',
    'Defect-Free Software.',
  ];
  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function type() {
    const current = roles[roleIdx];
    if (deleting) {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
    } else {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
    }

    if (!deleting && charIdx === current.length) {
      deleting = true;
      setTimeout(type, 1800);
      return;
    }
    if (deleting && charIdx === 0) {
      deleting = false;
      roleIdx  = (roleIdx + 1) % roles.length;
    }

    setTimeout(type, deleting ? 60 : 100);
  }

  setTimeout(type, 1000);
}());

/* ─── Animated counters ─────────────────────────── */
(function initCounters() {
  const counters  = document.querySelectorAll('.stat-number');
  let animated    = false;

  function runCounters() {
    if (animated) return;
    const hero = document.getElementById('home');
    if (!hero) return;
    const rect = hero.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      animated = true;
      counters.forEach(el => {
        const target = parseInt(el.dataset.target, 10);
        const step   = Math.ceil(target / 40);
        let current  = 0;
        const timer  = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = current;
          if (current >= target) clearInterval(timer);
        }, 40);
      });
    }
  }

  window.addEventListener('scroll', runCounters, { passive: true });
  runCounters();
}());

/* ─── Reveal on scroll ───────────────────────────── */
(function initReveal() {
  const items = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  items.forEach(item => io.observe(item));
}());

/* ─── Skill bars animate on scroll ─────────────── */
(function initSkillBars() {
  const fills = document.querySelectorAll('.skill-bar-fill');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.width + '%';
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  fills.forEach(f => io.observe(f));
}());

/* ─── Skills Tabs ────────────────────────────────── */
(function initTabs() {
  const btns   = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.tab-panel');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
    });
  });
}());

/* ─── Project filter ─────────────────────────────── */
(function initFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards      = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });
}());

/* ─── Contact form (Formspree integration) ──────── */
(function initForm() {
  const form = document.getElementById('contact-form');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn  = form.querySelector('button[type=submit]');
    const action = form.getAttribute('action') || '';
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    // Fallback: open the visitor's email app addressed to the owner
    const openMailApp = () => {
      const body = `${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`;
      window.location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(data.get('subject') || 'Portfolio contact')}&body=${encodeURIComponent(body)}`;
    };
    if (!action) { openMailApp(); return; }

    // Email subject shown in the owner's inbox
    data.set('_subject', `Portfolio: ${data.get('subject') || 'New message'} — from ${data.get('name')}`);
    data.set('_replyto', data.get('email'));

    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;

    try {
      const res  = await fetch(action, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
        btn.style.background = 'linear-gradient(135deg,#4ade80,#22d3ee)';
        form.reset();
      } else {
        throw new Error('Server error');
      }
    } catch {
      btn.innerHTML = '<i class="fas fa-envelope"></i> Opening your email app...';
      btn.style.background = 'linear-gradient(135deg,#f87171,#ef4444)';
      openMailApp();
    } finally {
      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
        btn.style.background = '';
        btn.disabled = false;
      }, 3500);
    }
  });
}());

/* ─── Project external links — force open ────────── */
(function initProjectLinks() {
  document.querySelectorAll('.project-link').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href === '#') return;
    link.addEventListener('click', function(e) {
      e.stopPropagation();
      e.preventDefault();
      window.open(href, '_blank', 'noopener,noreferrer');
    });
  });
}());

/* ─── Smooth scroll for all # links ─────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    // Only intercept pure hash nav links, not placeholder # on project cards
    if (href === '#' || href.length < 2) return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
