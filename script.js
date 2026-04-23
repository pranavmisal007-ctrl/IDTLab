/* ============================================================
   PHISHGUARD — script.js
   ============================================================ */

/* ---- Navbar: scroll class + active link ---- */
(function () {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.nav-links');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    // Close on link click (mobile)
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  // Set active link
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();


/* ---- Intersection Observer: fade-up animations ---- */
(function () {
  const targets = document.querySelectorAll('.fade-up');
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(t => observer.observe(t));
})();


/* ---- Animated counters ---- */
(function () {
  function animateCount(el) {
    const target = parseFloat(el.dataset.target || el.textContent);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
    const duration = 1800;
    const step = 16;
    const steps = duration / step;
    let current = 0;
    const increment = target / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = prefix + current.toFixed(decimals) + suffix;
    }, step);
  }

  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting && !e.target.dataset.counted) {
        e.target.dataset.counted = '1';
        const numEl = e.target.querySelector('.stat-number') || e.target;
        animateCount(numEl);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
})();


/* ---- Survey Charts (Chart.js) ---- */
(function () {
  if (typeof Chart === 'undefined') return;

  const defaultOpts = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: '#6b7fa3',
          font: { family: "'DM Sans', sans-serif", size: 12 },
          padding: 16,
          usePointStyle: true,
        }
      },
      tooltip: {
        backgroundColor: '#111830',
        borderColor: '#1e2a4a',
        borderWidth: 1,
        titleColor: '#f0f4ff',
        bodyColor: '#6b7fa3',
        padding: 12,
        cornerRadius: 10,
      }
    },
    scales: {
      x: {
        ticks: { color: '#6b7fa3', font: { size: 11 } },
        grid:  { color: 'rgba(30,42,74,0.6)' }
      },
      y: {
        ticks: { color: '#6b7fa3', font: { size: 11 } },
        grid:  { color: 'rgba(30,42,74,0.6)' }
      }
    }
  };

  /* Chart 1: Awareness bar */
  const ctx1 = document.getElementById('awarenessChart');
  if (ctx1) {
    new Chart(ctx1, {
      type: 'bar',
      data: {
        labels: ['Very Aware', 'Somewhat Aware', 'Slightly Aware', 'Not Aware'],
        datasets: [{
          label: 'Respondents (%)',
          data: [18, 42, 27, 13],
          backgroundColor: ['#00d4ff', '#0099bb', '#006688', '#003344'],
          borderRadius: 8,
          borderSkipped: false,
        }]
      },
      options: {
        ...defaultOpts,
        plugins: { ...defaultOpts.plugins, legend: { display: false } },
        scales: {
          ...defaultOpts.scales,
          y: { ...defaultOpts.scales.y, max: 60, ticks: { ...defaultOpts.scales.y.ticks, callback: v => v + '%' } }
        }
      }
    });
  }

  /* Chart 2: Incident type doughnut */
  const ctx2 = document.getElementById('incidentChart');
  if (ctx2) {
    new Chart(ctx2, {
      type: 'doughnut',
      data: {
        labels: ['Email Phishing', 'Fake Login Pages', 'SMS/Smishing', 'Social Media', 'Vishing (Call)', 'Other'],
        datasets: [{
          data: [38, 24, 17, 11, 6, 4],
          backgroundColor: ['#00d4ff','#f4c842','#ff4757','#2ed573','#a29bfe','#fd79a8'],
          borderColor: '#111830',
          borderWidth: 3,
          hoverOffset: 8,
        }]
      },
      options: {
        ...defaultOpts,
        cutout: '65%',
        scales: { x: { display: false }, y: { display: false } },
      }
    });
  }

  /* Chart 3: Detection tools horizontal bar */
  const ctx3 = document.getElementById('toolsChart');
  if (ctx3) {
    new Chart(ctx3, {
      type: 'bar',
      data: {
        labels: ['Nothing', 'Browser Built-in', 'Antivirus', 'Password Manager', 'Dedicated Extension', 'Institutional Tool'],
        datasets: [{
          label: 'Users (%)',
          data: [34, 28, 19, 11, 6, 2],
          backgroundColor: 'rgba(0,212,255,0.15)',
          borderColor: '#00d4ff',
          borderWidth: 1.5,
          borderRadius: 6,
          borderSkipped: false,
        }]
      },
      options: {
        ...defaultOpts,
        indexAxis: 'y',
        plugins: { ...defaultOpts.plugins, legend: { display: false } },
        scales: {
          x: { ...defaultOpts.scales.x, ticks: { ...defaultOpts.scales.x.ticks, callback: v => v + '%' } },
          y: { ...defaultOpts.scales.y }
        }
      }
    });
  }

  /* Chart 4: Desired features radar */
  const ctx4 = document.getElementById('featuresChart');
  if (ctx4) {
    new Chart(ctx4, {
      type: 'radar',
      data: {
        labels: ['Real-time Alerts', 'Privacy Respect', 'Accuracy', 'Ease of Use', 'Low Overhead', 'Offline Mode'],
        datasets: [{
          label: 'User Priority Score',
          data: [92, 87, 95, 88, 75, 61],
          fill: true,
          backgroundColor: 'rgba(0,212,255,0.08)',
          borderColor: '#00d4ff',
          pointBackgroundColor: '#00d4ff',
          pointBorderColor: '#111830',
          pointHoverBackgroundColor: '#fff',
          borderWidth: 2,
        }]
      },
      options: {
        ...defaultOpts,
        scales: {
          r: {
            ticks: { display: false },
            grid:  { color: 'rgba(30,42,74,0.6)' },
            pointLabels: { color: '#6b7fa3', font: { size: 11 } },
            angleLines: { color: 'rgba(30,42,74,0.6)' },
          }
        }
      }
    });
  }

  /* Chart 5: Confidence over time line */
  const ctx5 = document.getElementById('confidenceChart');
  if (ctx5) {
    new Chart(ctx5, {
      type: 'line',
      data: {
        labels: ['Q1 2022', 'Q2 2022', 'Q3 2022', 'Q4 2022', 'Q1 2023', 'Q2 2023', 'Q3 2023', 'Q4 2023', 'Q1 2024'],
        datasets: [
          {
            label: 'Phishing Attacks (millions)',
            data: [0.9, 1.1, 1.3, 1.2, 1.5, 1.7, 2.1, 2.4, 2.8],
            borderColor: '#ff4757',
            backgroundColor: 'rgba(255,71,87,0.08)',
            fill: true,
            tension: 0.4,
            borderWidth: 2,
            pointRadius: 4,
            pointBackgroundColor: '#ff4757',
          },
          {
            label: 'Users Protected (millions)',
            data: [0.2, 0.3, 0.4, 0.5, 0.7, 1.0, 1.3, 1.6, 2.1],
            borderColor: '#2ed573',
            backgroundColor: 'rgba(46,213,115,0.06)',
            fill: true,
            tension: 0.4,
            borderWidth: 2,
            pointRadius: 4,
            pointBackgroundColor: '#2ed573',
          }
        ]
      },
      options: { ...defaultOpts }
    });
  }
})();


/* ---- Live Demo: Phishing detection simulation ---- */
(function () {
  const scanBtn    = document.getElementById('scanBtn');
  const urlInput   = document.getElementById('urlInput');
  const resultBox  = document.getElementById('resultBox');
  const flagsList  = document.getElementById('flagsList');
  const scoreBar   = document.getElementById('scoreBarFill');
  const scoreLabel = document.getElementById('scoreLabel');

  if (!scanBtn) return;

  // Phishing URL patterns (heuristic simulation)
  const PHISH_PATTERNS = [
    { test: /paypal.*\.(?!com$)/i,      weight: 30, msg: 'Brand name in subdomain (PayPal)'       },
    { test: /secure.*login/i,           weight: 20, msg: 'Suspicious "secure/login" keywords'     },
    { test: /\d{3,}\.\d+\.\d+\.\d+/,   weight: 40, msg: 'Raw IP address used instead of domain'  },
    { test: /\.tk$|\.xyz$|\.ml$|\.cf$|\.gq$/i, weight: 25, msg: 'High-risk TLD detected'         },
    { test: /verify.*account/i,         weight: 18, msg: '"Verify account" pattern detected'       },
    { test: /update.*billing/i,         weight: 20, msg: '"Update billing" social engineering'     },
    { test: /-{2,}/,                    weight: 12, msg: 'Multiple hyphens in domain'              },
    { test: /[a-z]{20,}/,              weight: 10, msg: 'Unusually long domain string'            },
    { test: /@/,                        weight: 35, msg: '@ symbol used to obscure destination'    },
    { test: /amazon.*\.(?!com$|co\.uk$|de$)/i, weight: 28, msg: 'Amazon brand in suspicious domain' },
    { test: /google.*\.(?!com$|co\.\w{2}$)/i,  weight: 28, msg: 'Google brand in suspicious domain' },
    { test: /http:\/\//i,               weight: 15, msg: 'Non-HTTPS connection (insecure)'         },
  ];

  const SAFE_DOMAINS = ['google.com', 'amazon.com', 'paypal.com', 'microsoft.com', 'github.com',
                         'stackoverflow.com', 'wikipedia.org', 'youtube.com', 'linkedin.com'];

  function analyze(url) {
    if (!url.startsWith('http')) url = 'https://' + url;

    let score = 0;
    const flags = [];

    // Check known safe
    try {
      const hostname = new URL(url).hostname.replace('www.', '');
      if (SAFE_DOMAINS.some(d => hostname === d || hostname.endsWith('.' + d))) {
        return { score: 4, flags: [{ icon: '✅', text: 'Domain is on trusted allow-list' }] };
      }
    } catch (e) { score += 20; flags.push({ icon: '⚠️', text: 'URL could not be fully parsed' }); }

    // Run pattern tests
    PHISH_PATTERNS.forEach(p => {
      if (p.test.test(url)) { score += p.weight; flags.push({ icon: '🚨', text: p.msg }); }
    });

    // URL length check
    if (url.length > 100) { score += 10; flags.push({ icon: '⚠️', text: 'URL length exceeds 100 chars' }); }

    // Subdomain depth
    try {
      const parts = new URL(url).hostname.split('.');
      if (parts.length > 3) { score += 12; flags.push({ icon: '⚠️', text: 'Deep subdomain nesting detected' }); }
    } catch (e) {}

    if (flags.length === 0) flags.push({ icon: '✅', text: 'No suspicious patterns found' });
    return { score: Math.min(score, 100), flags };
  }

  function render({ score, flags }) {
    const isSafe = score < 30;
    resultBox.className = 'result-box ' + (isSafe ? 'safe' : 'danger');

    resultBox.innerHTML = `
      <div class="result-icon">${isSafe ? '🛡️' : '⚠️'}</div>
      <div class="result-title ${isSafe ? 'safe' : 'danger'}">
        ${isSafe ? 'Likely Safe' : 'Phishing Detected'}
      </div>
      <div class="result-msg">
        ${isSafe
          ? `Risk score: ${score}/100 — URL appears legitimate.`
          : `Risk score: ${score}/100 — Exercise caution!`}
      </div>
      <div class="score-bar-wrap">
        <div class="score-bar-label">
          <span>Risk Level</span>
          <span>${score}/100</span>
        </div>
        <div class="score-bar-track">
          <div class="score-bar-fill ${isSafe ? 'fill-safe' : 'fill-danger'}" id="scoreBarFill"></div>
        </div>
      </div>
    `;

    // Animate bar
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const fill = resultBox.querySelector('#scoreBarFill');
        if (fill) fill.style.width = score + '%';
      });
    });

    // Render flags
    if (flagsList) {
      flagsList.innerHTML = flags.map(f => `
        <li>
          <span class="flag-icon">${f.icon}</span>
          <span>${f.text}</span>
        </li>
      `).join('');
    }
  }

  function runScan() {
    const url = urlInput ? urlInput.value.trim() : '';
    if (!url) { urlInput && urlInput.focus(); return; }

    // Show loading state
    if (resultBox) {
      resultBox.className = 'result-box loading';
      resultBox.innerHTML = `
        <div class="result-icon">🔍</div>
        <div class="result-title loading">Analyzing...</div>
        <div class="result-msg">Running heuristic checks on URL</div>
      `;
    }
    if (flagsList) flagsList.innerHTML = '<li style="color:var(--muted);font-size:0.82rem">Processing...</li>';

    // Simulate processing delay
    setTimeout(() => render(analyze(url)), 900);
  }

  scanBtn.addEventListener('click', runScan);
  if (urlInput) {
    urlInput.addEventListener('keydown', e => { if (e.key === 'Enter') runScan(); });
  }

  // Sample URL buttons
  document.querySelectorAll('.sample-url-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (urlInput) { urlInput.value = btn.dataset.url; runScan(); }
    });
  });
})();


/* ---- Contact Form Validation ---- */
(function () {
  const form   = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name    = form.querySelector('#name').value.trim();
    const email   = form.querySelector('#email').value.trim();
    const message = form.querySelector('#message').value.trim();

    if (!name || !email || !message) {
      if (status) { status.textContent = 'Please fill in all required fields.'; status.className = 'form-status error'; }
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (status) { status.textContent = 'Please enter a valid email address.'; status.className = 'form-status error'; }
      return;
    }

    // Simulate submit
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    setTimeout(() => {
      if (status) {
        status.textContent = '✅ Message sent! We\'ll get back to you within 48 hours.';
        status.className = 'form-status success';
      }
      form.reset();
      btn.textContent = 'Send Message';
      btn.disabled = false;
    }, 1200);
  });
})();


/* ---- Smooth page load reveal ---- */
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.35s ease';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => { document.body.style.opacity = '1'; });
  });
});     