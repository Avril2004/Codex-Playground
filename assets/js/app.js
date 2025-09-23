import { scheduleData, locations, levels } from './schedule-data.js';

const PREFILL_KEY = 'we-one-prefill';
const SUMMARY_KEY = 'we-one-summary';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const init = () => {
  initNavigation();
  initSmoothScroll();
  initFadeIn();
  initFaq();
  initCTAButtons();

  const page = document.body.dataset.page;

  switch (page) {
    case 'home':
      initHomePage();
      break;
    case 'schedule':
      initSchedulePage();
      break;
    case 'pricing':
      initPricingPage();
      break;
    case 'register':
      initRegisterPage();
      break;
    case 'thank-you':
      initThankYouPage();
      break;
    default:
      break;
  }
};

const initNavigation = () => {
  const toggle = document.querySelector('[data-nav-toggle]');
  const menu = document.querySelector('[data-nav-menu]');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    menu.classList.toggle('show');
    document.body.classList.toggle('nav-open', !expanded);
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('show');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
    });
  });
};

const initSmoothScroll = () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', event => {
      const targetId = anchor.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          event.preventDefault();
          target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      }
    });
  });
};

const initFadeIn = () => {
  const elements = document.querySelectorAll('.fade-in');
  if (!elements.length || prefersReducedMotion) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(el => observer.observe(el));
};

const initFaq = () => {
  document.querySelectorAll('.faq-item').forEach(item => {
    const button = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!button || !answer) return;

    button.addEventListener('click', () => {
      const isOpen = item.classList.toggle('open');
      button.setAttribute('aria-expanded', String(isOpen));
    });
  });
};

const initCTAButtons = () => {
  document.querySelectorAll('[data-scroll-to]').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.getAttribute('data-scroll-to');
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    });
  });
};

const initHomePage = () => {
  initTestimonialSlider();
};

const initTestimonialSlider = () => {
  const track = document.querySelector('[data-testimonial-track]');
  const slides = track ? Array.from(track.children) : [];
  const prev = document.querySelector('[data-testimonial-prev]');
  const next = document.querySelector('[data-testimonial-next]');
  if (!track || !slides.length || !prev || !next) return;

  let index = 0;
  let timer;

  const setSlide = (newIndex) => {
    index = (newIndex + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
  };

  const startAutoPlay = () => {
    if (prefersReducedMotion) return;
    timer = window.setInterval(() => setSlide(index + 1), 6000);
  };

  const resetAutoPlay = () => {
    if (timer) window.clearInterval(timer);
    startAutoPlay();
  };

  prev.addEventListener('click', () => {
    setSlide(index - 1);
    resetAutoPlay();
  });

  next.addEventListener('click', () => {
    setSlide(index + 1);
    resetAutoPlay();
  });

  startAutoPlay();
};

const initPricingPage = () => {
  // Reserved for future dynamic pricing interactions.
};

const initSchedulePage = () => {
  const levelSelect = document.querySelector('[data-filter="level"]');
  const locationSelect = document.querySelector('[data-filter="location"]');
  const searchInput = document.querySelector('[data-filter="search"]');
  const dayTabs = document.querySelectorAll('[data-day-tab]');
  const tableBody = document.querySelector('[data-schedule-body]');
  const emptyState = document.querySelector('[data-empty-state]');

  if (!levelSelect || !locationSelect || !searchInput || !tableBody || !emptyState) return;

  populateSelect(levelSelect, ['All Levels', ...levels]);
  populateSelect(locationSelect, ['All Locations', ...locations]);

  let activeDay = 'All Days';

  dayTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      dayTabs.forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-pressed', 'true');
      activeDay = tab.dataset.dayTab;
      render();
    });
  });

  const render = () => {
    const levelValue = levelSelect.value;
    const locationValue = locationSelect.value;
    const query = searchInput.value.trim().toLowerCase();

    const filtered = scheduleData.filter(slot => {
      const matchesLevel = levelValue === 'All Levels' || slot.level === levelValue;
      const matchesLocation = locationValue === 'All Locations' || slot.location === locationValue;
      const matchesDay = activeDay === 'All Days' || slot.day === activeDay;
      const matchesQuery = !query || slot.instructor.toLowerCase().includes(query) || slot.level.toLowerCase().includes(query);
      return matchesLevel && matchesLocation && matchesDay && matchesQuery;
    });

    tableBody.innerHTML = '';

    if (!filtered.length) {
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;

    filtered.forEach(slot => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${slot.day}</td>
        <td>${slot.time}</td>
        <td>${slot.level}</td>
        <td>${slot.location}</td>
        <td>${slot.instructor}</td>
        <td><span class="spots-pill ${slot.spots <= 3 ? 'low' : ''}">${slot.spots} spots</span></td>
        <td><button class="btn btn-outline" data-register="${slot.id}">Register</button></td>
      `;
      tableBody.appendChild(row);
    });
  };

  levelSelect.addEventListener('change', render);
  locationSelect.addEventListener('change', render);
  searchInput.addEventListener('input', render);

  tableBody.addEventListener('click', event => {
    const button = event.target.closest('[data-register]');
    if (!button) return;
    const slotId = button.dataset.register;
    const slot = scheduleData.find(item => item.id === slotId);
    if (!slot) return;

    localStorage.setItem(PREFILL_KEY, JSON.stringify({
      level: slot.level,
      location: slot.location,
      time: `${slot.day} · ${slot.time}`
    }));

    window.location.href = 'register.html#registration-form';
  });

  render();
};

const populateSelect = (select, items) => {
  if (!select) return;
  select.innerHTML = '';
  items.forEach(item => {
    const option = document.createElement('option');
    option.value = item;
    option.textContent = item;
    select.appendChild(option);
  });
};

const initRegisterPage = () => {
  const form = document.querySelector('#registration-form');
  if (!form) return;

  const fields = {
    student: form.querySelector('[name="student_name"]'),
    dob: form.querySelector('[name="dob"]'),
    guardian: form.querySelector('[name="guardian_name"]'),
    email: form.querySelector('[name="email"]'),
    phone: form.querySelector('[name="phone"]'),
    level: form.querySelector('[name="level"]'),
    location: form.querySelector('[name="location"]'),
    schedule: form.querySelector('[name="preferred_session"]'),
    notes: form.querySelector('[name="medical_notes"]'),
    consent: form.querySelector('[name="consent"]'),
    policy: form.querySelector('[name="policy"]')
  };

  const errorEls = Object.fromEntries(Object.keys(fields).map(key => [key, form.querySelector(`[data-error-for="${key}"]`)]));
  const successBanner = document.querySelector('[data-success-banner]');

  populateSelect(fields.level, ['Select level', ...levels]);
  populateSelect(fields.location, ['Select location', ...locations]);
  updateSessionOptions(fields.schedule, scheduleData);

  const prefill = localStorage.getItem(PREFILL_KEY);
  if (prefill) {
    try {
      const data = JSON.parse(prefill);
      if (data.level && levels.includes(data.level)) {
        fields.level.value = data.level;
      }
      if (data.location && locations.includes(data.location)) {
        fields.location.value = data.location;
      }
      if (data.time) {
        updateSessionOptions(fields.schedule, scheduleData, { level: data.level, location: data.location });
        const match = Array.from(fields.schedule.options).find(option => option.value === data.time);
        if (match) {
          fields.schedule.value = data.time;
        }
      }
    } catch (error) {
      console.error('Unable to parse prefill data', error);
    } finally {
      localStorage.removeItem(PREFILL_KEY);
    }
  }

  const validateField = (name) => {
    const field = fields[name];
    const errorEl = errorEls[name];
    if (!field || !errorEl) return true;

    let valid = true;
    let message = '';

    const value = field.type === 'checkbox' ? field.checked : field.value.trim();

    switch (name) {
      case 'student':
      case 'guardian':
        valid = value.length >= 2;
        if (!valid) message = 'Please enter a full name.';
        break;
      case 'dob':
        valid = Boolean(value);
        if (!valid) message = 'Select the student\'s birth date.';
        break;
      case 'email':
        valid = /\S+@\S+\.\S+/.test(value);
        if (!valid) message = 'Enter a valid email address.';
        break;
      case 'phone':
        valid = value.replace(/[^\d]/g, '').length >= 10;
        if (!valid) message = 'Enter a 10-digit phone number.';
        break;
      case 'level':
        valid = value && value !== 'Select level';
        if (!valid) message = 'Choose a swim level.';
        break;
      case 'location':
        valid = value && value !== 'Select location';
        if (!valid) message = 'Choose a pool location.';
        break;
      case 'schedule':
        valid = value && value !== 'Select a session';
        if (!valid) message = 'Select a preferred day & time.';
        break;
      case 'consent':
      case 'policy':
        valid = field.checked;
        if (!valid) message = 'Required.';
        break;
      default:
        break;
    }

    errorEl.textContent = message;
    field.setAttribute('aria-invalid', String(!valid));
    return valid;
  };

  form.addEventListener('input', event => {
    const { name } = event.target;
    if (name === 'phone') {
      event.target.value = formatPhone(event.target.value);
    }
    const key = mapFieldName(name);
    if (key) validateField(key);
  });

  fields.level.addEventListener('change', () => {
    updateSessionOptions(fields.schedule, scheduleData, { level: fields.level.value, location: fields.location.value });
    validateField('level');
    validateField('schedule');
  });

  fields.location.addEventListener('change', () => {
    updateSessionOptions(fields.schedule, scheduleData, { level: fields.level.value, location: fields.location.value });
    validateField('location');
    validateField('schedule');
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const names = Object.keys(fields);
    const allValid = names.every(validateField);
    if (!allValid) {
      form.querySelector('[data-form-status]').textContent = 'Please correct the highlighted fields.';
      return;
    }

    form.querySelector('[data-form-status]').textContent = '';
    const formData = new FormData(form);

    const summary = Object.fromEntries(formData.entries());
    localStorage.setItem(SUMMARY_KEY, JSON.stringify({
      ...summary,
      submittedAt: new Date().toISOString()
    }));

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: formData
      });

      if (response.ok) {
        successBanner?.classList.add('show');
        setTimeout(() => {
          window.location.href = 'thank-you.html';
        }, 400);
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      console.error(error);
      const mailBody = encodeURIComponent(`Student: ${summary.student_name}\nLevel: ${summary.level}\nPreferred Session: ${summary.preferred_session}`);
      window.location.href = `mailto:hello@weoneaqua.ca?subject=Swim%20Lesson%20Registration&body=${mailBody}`;
    }
  });
};

const mapFieldName = (name) => {
  switch (name) {
    case 'student_name':
      return 'student';
    case 'dob':
      return 'dob';
    case 'guardian_name':
      return 'guardian';
    case 'email':
      return 'email';
    case 'phone':
      return 'phone';
    case 'level':
      return 'level';
    case 'location':
      return 'location';
    case 'preferred_session':
      return 'schedule';
    case 'consent':
      return 'consent';
    case 'policy':
      return 'policy';
    default:
      return null;
  }
};

const updateSessionOptions = (select, data, filters = {}) => {
  if (!select) return;
  const { level, location } = filters;

  const filtered = data.filter(item => {
    const levelMatch = !level || level === 'Select level' || item.level === level;
    const locationMatch = !location || location === 'Select location' || item.location === location;
    return levelMatch && locationMatch;
  });

  select.innerHTML = '';
  const baseOption = document.createElement('option');
  baseOption.value = 'Select a session';
  baseOption.textContent = filtered.length ? 'Select a session' : 'No sessions available';
  select.appendChild(baseOption);

  filtered.forEach(item => {
    const option = document.createElement('option');
    option.value = `${item.day} · ${item.time}`;
    option.textContent = `${item.day} · ${item.time} — ${item.location}`;
    select.appendChild(option);
  });
};

const initThankYouPage = () => {
  const container = document.querySelector('[data-summary]');
  if (!container) return;

  const raw = localStorage.getItem(SUMMARY_KEY);
  if (!raw) {
    container.innerHTML = '<p>No recent registration details found.</p>';
    return;
  }

  try {
    const data = JSON.parse(raw);
    const entries = [
      ['Student', data.student_name],
      ['Level', data.level],
      ['Preferred Session', data.preferred_session],
      ['Location', data.location],
      ['Guardian', data.guardian_name],
      ['Contact Email', data.email],
      ['Phone', data.phone],
      ['Submitted', new Date(data.submittedAt).toLocaleString()]
    ];

    container.innerHTML = entries.map(([label, value]) => `
      <div>
        <span class="summary-label">${label}</span>
        <span>${value || '—'}</span>
      </div>
    `).join('');
  } catch (error) {
    console.error('Unable to parse summary data', error);
    container.innerHTML = '<p>We were unable to retrieve your registration details.</p>';
  }
};

const formatPhone = (value) => {
  const digits = value.replace(/\D/g, '').slice(0, 10);
  const area = digits.slice(0, 3);
  const prefix = digits.slice(3, 6);
  const line = digits.slice(6, 10);

  if (digits.length > 6) {
    return `(${area}) ${prefix}-${line}`;
  }

  if (digits.length > 3) {
    return `(${area}) ${prefix}`;
  }

  if (digits.length > 0) {
    return `(${area}`;
  }

  return '';
};

document.addEventListener('DOMContentLoaded', init);
