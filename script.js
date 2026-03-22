const experiences = [
  {
    role: 'Senior Front-end Developer | Angular',
    company: 'Barthauer Software GmbH',
    period: '01/2024 – Present',
    location: 'Sousse, Tunisia (On Site)',
    project: 'MyGRC Deloitte, Client: Wissenswerft GmbH',
    highlights: [
      'Led Angular engineering across enterprise compliance modules and improved delivery efficiency by 35%.',
      'Collaborated with UX and backend teams to translate complex compliance workflows into intuitive interfaces.',
      'Built reusable components and scalable architecture patterns to accelerate feature velocity.',
      'Established quality gates through Playwright E2E tests for release confidence and stability.'
    ],
    keywords: ['Angular 14 -> 20', 'TypeScript', 'RxJS', 'DevExtreme', 'Playwright', 'Scrum', 'Jira', 'Git']
  },
  {
    role: 'Front-end & Native Mobile Developer',
    company: 'Tutosh',
    period: '03/2023 – 11/2023',
    location: 'Paris, France (Remote)',
    project: 'Tutosh Web & Mobile (E-Learning Application)',
    highlights: [
      'Delivered web and mobile learning features that increased product engagement and retention.',
      'Implemented real-time communication capabilities with WebSocket.',
      'Applied lazy loading and code splitting to improve startup and runtime performance.'
    ],
    keywords: ['Angular', 'Kotlin', 'Swift', 'GraphQL', 'WebSocket', 'Android', 'iOS', 'Scrum']
  },
  {
    role: 'Front-end Developer (Full-time)',
    company: 'Vnext consulting',
    period: '05/2022 – 03/2023',
    location: 'Bizerte, Tunisia (On Site)',
    project: 'MyTreso (Web & Mobile)',
    highlights: [
      'Managed Angular web and Ionic mobile streams, driving a 40% efficiency gain across product delivery.',
      'Built and shipped the mobile app from scratch, including deployment and release support.'
    ],
    keywords: ['Angular 13', 'Ionic 6', 'Capacitor', 'Cordova', 'HTML', 'CSS', 'Jira']
  },
  {
    role: 'FullStack JavaScript Developer',
    company: 'Widigital-group',
    period: '02/2021 – 05/2022',
    location: 'Bizerte, Tunisia (On Site)',
    project: 'Servicima',
    highlights: [
      'Contributed to microservices architecture with Node.js and built user-facing web modules.',
      'Engineered a CV builder feature that reduced resume creation time by 50%.'
    ],
    keywords: ['Angular 9', 'Node.js', 'MongoDB', 'Mocha', 'Postman', 'GitLab']
  }
];

const expertise = [
  { title: 'Enterprise Angular Architecture', description: 'Scalable modules, reusable component systems, and maintainable front-end architecture.' },
  { title: 'Performance Engineering', description: 'Lazy loading, code splitting, rendering optimization, and bundle governance.' },
  { title: 'Design System Integration', description: 'Consistent UI foundations with accessibility and maintainability at the core.' },
  { title: 'Quality & Testing Culture', description: 'Playwright E2E, robust reviews, and release confidence through quality gates.' }
];

const stackGroups = [
  { title: 'Angular Ecosystem', techs: ['Angular (9 → 20)', 'RxJS', 'Angular Material', 'DevExtreme', 'NgRx-ready architecture'] },
  { title: 'Core Front-End', techs: ['TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Responsive UI', 'Performance Optimization'] },
  { title: 'Testing & Quality', techs: ['Playwright (E2E)', 'Jest (Unit)', 'Regression Safety', 'Quality Gates'] },
  { title: 'Backend & Mobile', techs: ['NestJS', 'Node.js', 'Ionic 6', 'Capacitor', 'Cordova', 'GraphQL', 'WebSocket'] },
  { title: 'Delivery & Collaboration', techs: ['Git', 'GitLab', 'TFS', 'GitHub Actions', 'Jira', 'Scrum'] },
  { title: 'UI/Data Libraries', techs: ['Bootstrap', 'Chart.js', 'ApexChart', 'Reusable Design Systems'] }
];

const clients = [
  { name: 'Deloitte', context: 'Enterprise compliance tooling (MyGRC)', image: 'assets/images/clients/deloitte.png', link: 'https://www2.deloitte.com/' },
  { name: 'Wissenswerft GmbH', context: 'Client partner for MyGRC delivery', image: 'assets/images/clients/wissenswerft_logo.svg', link: 'https://wissenswerft.de/' },
  { name: 'Barthauer Software', context: 'Current front-end mission', image: 'assets/images/clients/bs_logo.svg', link: 'https://www.barthauer.de/' },
  { name: 'Tutosh', context: 'Web & mobile e-learning product', image: 'assets/images/clients/tutosh_logo.svg', link: 'https://www.tutosh.com/' }
];

const projects = [
  { name: 'MyGRC', type: 'Web Platform', client: 'Deloitte', image: 'assets/images/clients/deloitte.png', description: 'Compliance management tool with enterprise UX and scalable Angular architecture.' },
  { name: 'Tutosh Web & Mobile', type: 'Web + Mobile', client: 'Tutosh', image: 'assets/images/clients/tutosh_logo.svg', description: 'E-learning product with real-time modules and optimized user engagement.', link: 'https://www.tutosh.com/' },
  { name: 'MyTreso', type: 'Web + Mobile', client: 'Vnext consulting', image: 'assets/images/clients/mytreso_full.png', description: 'Treasury management with Angular + Ionic and end-to-end product delivery.' },
  { name: 'Servicima', type: 'Web Platform', client: 'Widigital-group', image: 'assets/images/clients/servicima.png', description: 'Microservices-based platform with CV builder and business workflow features.' }
];

const awards = [
  'Second Place Winner — Hack el Maken Hackathon (Tunisia)',
  'Second Place Winner — GoMyCode H4ckForFuture Hackathon',
  'Problem Solving Speed Certification — CodinGame',
  'JavaScript Certification — CodinGame'
];

const certifications = [
  {
    title: 'JavaScript Certification',
    issuer: 'CodinGame',
    image: 'assets/images/certifications/js-certif.png',
    link: 'https://www.codingame.com/certification/V0jEBWG9v3pY-u_JGUrxpw',
    note: 'Official certification link provided by candidate.'
  },
  {
    title: 'Problem Solving Speed Certification',
    issuer: 'CodinGame',
    image: 'assets/images/certifications/speed-dev.png',
    link: 'https://www.codingame.com/certification/XSZyfFmwUVlPWiCn8V1onQ',
    note: 'Official certification link provided by candidate.'
  },
  {
    title: 'Angular / Community Recognition',
    issuer: 'AOC Club',
    image: 'assets/images/achievements/angular.jpg',
    link: 'https://www.linkedin.com/in/khmayes-bounguicha-553756157/',
    note: 'Instructor and mentoring activity.'
  },
  {
    title: 'Ionic / Community Recognition',
    issuer: 'AOC Club',
    image: 'assets/images/achievements/ionic.jpeg',
    link: 'https://www.linkedin.com/in/khmayes-bounguicha-553756157/',
    note: 'Training and mobile development contribution.'
  }
];

const achievements = [
  { title: 'Barthauer Journey — Senior Front-End Impact', image: 'assets/images/achievements/bs.jpeg' },
  { title: 'Hack el Maken — 2nd Place', image: 'assets/images/achievements/maken.jpg' },
  { title: 'GoMyCode H4ckForFuture — 2nd Place', image: 'assets/images/achievements/gomycode.jpg' },
  { title: 'Angular Instructor Moment', image: 'assets/images/achievements/angular.jpg' },
  { title: 'Ionic Instructor Moment', image: 'assets/images/achievements/ionic.jpeg' }
];

const languages = ['English — B2', 'French — B2', 'Arabic — Native'];
const metrics = [
  { value: '5+', label: 'Years in Front-End Engineering' },
  { value: '35%', label: 'Delivery Efficiency Gain (MyGRC)' },
  { value: '40%', label: 'Team/Product Efficiency Gain (MyTreso)' },
  { value: '50%', label: 'Resume Builder Time Reduction' }
];

const education = {
  school: 'Faculty of Sciences of Bizerte',
  degree: 'Bachelor’s degree in Computer Science',
  period: '09/2018 – 08/2021 | Bizerte, Tunisia',
  points: [
    'Graduated with honors.',
    'Strong foundation in algorithms, data structures, OOP, and software engineering principles.',
    'Active participation in practical labs and academic projects.'
  ],
  coursework: 'Algorithms, Data Structures, Object-Oriented Design, Software Engineering'
};

const createElement = (tag, className, text) => {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
};

const renderMetrics = () => {
  const container = document.getElementById('metrics');
  if (!container) return;
  metrics.forEach((metric) => {
    const card = createElement('article', 'metric');
    card.append(createElement('div', 'value', metric.value), createElement('div', 'label', metric.label));
    container.append(card);
  });
};

const renderExpertise = () => {
  const grid = document.getElementById('expertiseGrid');
  if (!grid) return;
  expertise.forEach((item) => {
    const card = createElement('article', 'expertise-item');
    card.append(createElement('h3', undefined, item.title), createElement('p', undefined, item.description));
    grid.append(card);
  });
};

const renderStackGroups = () => {
  const grid = document.getElementById('stackGroups');
  if (!grid) return;
  stackGroups.forEach((group) => {
    const block = createElement('article', 'stack-group');
    block.append(createElement('h3', undefined, group.title));
    const tags = createElement('div', 'stack-tags');
    group.techs.forEach((tech) => tags.append(createElement('span', 'stack-tag', tech)));
    block.append(tags);
    grid.append(block);
  });
};

const renderClients = () => {
  const grid = document.getElementById('clientsGrid');
  if (!grid) return;
  clients.forEach((client) => {
    const card = createElement('article', 'client-card');
    const img = createElement('img');
    img.src = client.image;
    img.alt = client.name;
    const body = createElement('div', 'client-body');
    body.append(createElement('h3', undefined, client.name));
    body.append(createElement('p', undefined, client.context));
    const link = createElement('a', 'cert-link', 'Open');
    link.href = client.link;
    link.target = '_blank';
    link.rel = 'noreferrer';
    body.append(link);
    card.append(img, body);
    grid.append(card);
  });
};

const renderProjects = () => {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  projects.forEach((project) => {
    const card = createElement('article', 'project-card');
    const img = createElement('img');
    img.src = project.image;
    img.alt = project.name;
    const body = createElement('div', 'project-body');
    body.append(createElement('h3', undefined, project.name));
    body.append(createElement('p', undefined, `${project.type}${project.client ? ` • ${project.client}` : ''}`));
    body.append(createElement('p', undefined, project.description));
    const links = createElement('div', 'project-links');
    if (project.link) {
      const live = createElement('a', 'cert-link', 'Visit');
      live.href = project.link;
      live.target = '_blank';
      live.rel = 'noreferrer';
      links.append(live);
    }
    card.append(img, body, links);
    grid.append(card);
  });
};

const renderExperience = (selectedCompany = 'All') => {
  const timeline = document.getElementById('experienceTimeline');
  if (!timeline) return;
  timeline.innerHTML = '';
  experiences
    .filter((exp) => selectedCompany === 'All' || exp.company === selectedCompany)
    .forEach((exp) => {
      const item = createElement('article', 'exp-item reveal');
      const head = createElement('div', 'exp-head');
      const titles = createElement('div');
      titles.append(createElement('h3', undefined, `${exp.role} — ${exp.company}`));
      titles.append(createElement('p', 'meta', `${exp.period} • ${exp.location}`));
      head.append(titles, createElement('span', 'tag', exp.project));
      const list = createElement('ul');
      exp.highlights.forEach((point) => list.append(createElement('li', undefined, point)));
      const tags = createElement('div', 'tags');
      exp.keywords.forEach((keyword) => tags.append(createElement('span', 'tag', keyword)));
      item.append(head, list, tags);
      timeline.append(item);
    });
};

const renderCompanyFilters = () => {
  const filters = document.getElementById('companyFilters');
  if (!filters) return;
  const companies = ['All', ...new Set(experiences.map((exp) => exp.company))];
  companies.forEach((company, index) => {
    const button = createElement('button', `chip ${index === 0 ? 'active' : ''}`, company);
    button.type = 'button';
    button.addEventListener('click', () => {
      document.querySelectorAll('.chip').forEach((chip) => chip.classList.remove('active'));
      button.classList.add('active');
      renderExperience(company);
      setupRevealAnimations();
    });
    filters.append(button);
  });
};

const renderSkills = () => {
  const grid = document.getElementById('skillsGrid');
  if (!grid) return;
  stackGroups.forEach((group) => {
    const block = createElement('article', 'skill-group');
    block.append(createElement('h3', undefined, group.title));
    const list = createElement('ul', 'styled-list');
    group.techs.forEach((item) => list.append(createElement('li', undefined, item)));
    block.append(list);
    grid.append(block);
  });
};

const renderAwards = () => {
  const awardsList = document.getElementById('awardsList');
  if (!awardsList) return;
  awards.forEach((award) => awardsList.append(createElement('li', undefined, award)));
};

const renderCertifications = () => {
  const grid = document.getElementById('certificationsGrid');
  if (!grid) return;

  certifications.forEach((cert) => {
    const card = createElement('article', 'cert-card');
    const imageLink = createElement('a');
    imageLink.href = cert.link;
    imageLink.target = '_blank';
    imageLink.rel = 'noreferrer';
    const image = createElement('img');
    image.src = cert.image;
    image.alt = cert.title;
    imageLink.append(image);

    const body = createElement('div', 'cert-body');
    body.append(createElement('h3', undefined, cert.title));
    body.append(createElement('p', undefined, `${cert.issuer} • ${cert.note}`));
    const view = createElement('a', 'cert-link', 'Open Certificate');
    view.href = cert.link;
    view.target = '_blank';
    view.rel = 'noreferrer';
    body.append(view);
    card.append(imageLink, body);
    grid.append(card);
  });
};

const renderAchievementGallery = () => {
  const gallery = document.getElementById('achievementGallery');
  if (!gallery) return;
  achievements.forEach((achievement) => {
    const item = createElement('article', 'achievement-item');
    const image = createElement('img');
    image.src = achievement.image;
    image.alt = achievement.title;
    item.append(image, createElement('span', undefined, achievement.title));
    gallery.append(item);
  });
};

const renderLanguages = () => {
  const languagesList = document.getElementById('languagesList');
  if (!languagesList) return;
  languages.forEach((language) => languagesList.append(createElement('span', 'tag', language)));
};

const renderEducation = () => {
  const educationBlock = document.getElementById('educationBlock');
  if (!educationBlock) return;
  educationBlock.append(createElement('h3', 'education-title', `${education.degree} — ${education.school}`));
  educationBlock.append(createElement('p', 'meta', education.period));
  const list = createElement('ul', 'styled-list');
  education.points.forEach((point) => list.append(createElement('li', undefined, point)));
  educationBlock.append(list);
  educationBlock.append(createElement('p', 'meta', `Relevant Coursework: ${education.coursework}`));
};

const setupThemeToggle = () => {
  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;
  const savedTheme = localStorage.getItem('kb-theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light');
    toggle.textContent = '☀️';
  }
  toggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    const isLight = document.body.classList.contains('light');
    toggle.textContent = isLight ? '☀️' : '🌙';
    localStorage.setItem('kb-theme', isLight ? 'light' : 'dark');
  });
};

const setupRevealAnimations = () => {
  const elements = document.querySelectorAll('.reveal:not(.show)');
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  elements.forEach((element) => observer.observe(element));
};

const setupActiveNav = () => {
  const links = document.querySelectorAll('.nav a');
  const sections = [];

  links.forEach((link) => {
    const id = link.getAttribute('href');
    if (!id) return;
    const section = document.querySelector(id);
    if (section) sections.push(section);
  });
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        links.forEach((link) => {
          link.style.color = link.getAttribute('href') === `#${id}` ? 'var(--text)' : '';
        });
      });
    },
    { threshold: 0.5 }
  );
  sections.forEach((section) => observer.observe(section));
};

const setupMouseParallax = () => {
  const hero = document.querySelector('.hero-visual');
  const mainPhoto = document.querySelector('.hero-main-photo');
  if (!hero || !mainPhoto) return;
  hero.addEventListener('mousemove', (event) => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    mainPhoto.style.transform = `translate(${x * 8}px, ${y * 8}px)`;
  });
  hero.addEventListener('mouseleave', () => {
    mainPhoto.style.transform = 'translate(0, 0)';
  });
};

const setupTechOrbitAndDrag = () => {
  const hero = document.querySelector('.hero-visual');
  const photo = document.querySelector('.hero-main-photo');
  const cloud = document.querySelector('.tech-cloud');
  const logos = Array.from(document.querySelectorAll('.tech-logo'));
  if (!hero || !photo || !cloud || !logos.length) return;

  const responsiveProfile = () => {
    const width = window.innerWidth;
    if (width <= 600) return { radiusX: 108, radiusY: 88, speed: 0.00125 };
    if (width <= 980) return { radiusX: 132, radiusY: 106, speed: 0.00145 };
    return { radiusX: 172, radiusY: 136, speed: 0.00175 };
  };
  let profile = responsiveProfile();

  const states = logos.map((logo, index) => {
    const ring = index % 2;
    const radiusOffsetX = ring === 0 ? -14 : 14;
    const radiusOffsetY = ring === 0 ? -10 : 10;
    return {
      logo,
      baseAngle: (Math.PI * 2 * index) / logos.length,
      radiusX: profile.radiusX + radiusOffsetX,
      radiusY: profile.radiusY + radiusOffsetY
    };
  });

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  const updateCenter = () => {
    const heroRect = hero.getBoundingClientRect();
    const photoRect = photo.getBoundingClientRect();
    return {
      x: photoRect.left - heroRect.left + photoRect.width / 2,
      y: photoRect.top - heroRect.top + photoRect.height / 2,
      maxX: heroRect.width,
      maxY: heroRect.height
    };
  };

  const placeState = (state, center) => {
    const angle = phase + state.baseAngle;
    const x = center.x + Math.cos(angle) * state.radiusX;
    const y = center.y + Math.sin(angle) * state.radiusY;
    state.logo.style.left = `${x}px`;
    state.logo.style.top = `${y}px`;
    state.logo.style.transform = 'translate(-50%, -50%)';
  };

  let phase = 0;
  const animate = () => {
    const center = updateCenter();
    phase += profile.speed;
    states.forEach((state) => {
      const angle = phase + state.baseAngle;
      const x = center.x + Math.cos(angle) * state.radiusX;
      const y = center.y + Math.sin(angle) * state.radiusY;
      state.logo.style.left = `${x}px`;
      state.logo.style.top = `${y}px`;
      state.logo.style.transform = 'translate(-50%, -50%)';
    });

    requestAnimationFrame(animate);
  };

  animate();
  window.addEventListener('resize', () => {
    profile = responsiveProfile();
    const center = updateCenter();
    states.forEach((state, index) => {
      const ring = index % 2;
      state.radiusX = clamp(profile.radiusX + (ring === 0 ? -14 : 14), 84, 240);
      state.radiusY = clamp(profile.radiusY + (ring === 0 ? -10 : 10), 70, 200);
      placeState(state, center);
    });
  });
};

const setupGamifiedCursor = () => {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const switcher = document.getElementById('cursorSwitcher');
  if (!switcher) return;

  const cursorMap = {
    angular: 'https://cdn.simpleicons.org/angular/DD0031',
    javascript: 'https://cdn.simpleicons.org/javascript/F7DF1E',
    typescript: 'https://cdn.simpleicons.org/typescript/3178C6',
    ionic: 'https://cdn.simpleicons.org/ionic/3880FF',
    css: 'https://cdn.simpleicons.org/css/1572B6'
  };

  const avatar = document.createElement('div');
  avatar.className = 'cursor-avatar';
  const avatarImg = document.createElement('img');
  avatar.appendChild(avatarImg);
  document.body.appendChild(avatar);

  const chips = Array.from(switcher.querySelectorAll('.cursor-chip'));
  const setCursor = (name) => {
    const src = cursorMap[name] || cursorMap.angular;
    avatarImg.src = src;
    avatarImg.alt = `${name} cursor`;
    localStorage.setItem('kb-cursor-style', name);
    chips.forEach((chip) => chip.classList.toggle('active', chip.dataset.cursor === name));
  };

  const saved = localStorage.getItem('kb-cursor-style') || 'angular';
  setCursor(saved);

  chips.forEach((chip) => {
    chip.addEventListener('click', () => setCursor(chip.dataset.cursor || 'angular'));
  });

  let lastX = window.innerWidth / 2;
  let lastY = window.innerHeight / 2;
  const render = () => {
    avatar.style.left = `${lastX}px`;
    avatar.style.top = `${lastY}px`;
    requestAnimationFrame(render);
  };

  document.addEventListener('pointermove', (event) => {
    lastX = event.clientX;
    lastY = event.clientY;
  });

  document.addEventListener('mouseover', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest('a, button, .tech-logo, .cursor-chip')) {
      avatar.classList.add('interactive');
    }
  });

  document.addEventListener('mouseout', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest('a, button, .tech-logo, .cursor-chip')) {
      avatar.classList.remove('interactive');
    }
  });

  render();
};

const setFooterYear = () => {
  const yearNode = document.getElementById('year');
  if (yearNode) yearNode.textContent = String(new Date().getFullYear());
};

const init = () => {
  renderMetrics();
  renderExpertise();
  renderStackGroups();
  renderCompanyFilters();
  renderExperience();
  renderClients();
  renderProjects();
  renderSkills();
  renderAwards();
  renderCertifications();
  renderAchievementGallery();
  renderLanguages();
  renderEducation();
  setupThemeToggle();
  setupRevealAnimations();
  setupActiveNav();
  setupMouseParallax();
  setupTechOrbitAndDrag();
  setupGamifiedCursor();
  setFooterYear();
};

document.addEventListener('DOMContentLoaded', init);
