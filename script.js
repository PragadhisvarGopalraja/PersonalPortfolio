const githubIcon = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`;

function renderPortfolio() {
  if (typeof portfolioData === 'undefined') return;

  const expList = document.getElementById('experience-list');
  if (expList) {
    expList.innerHTML = portfolioData.experience.map((item) => `
      <article class="exp-item glass-card">
        <h3>${item.role}</h3>
        <div class="exp-meta">${item.meta}</div>
        <p>${item.description}</p>
        <div class="tags">
          ${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}
        </div>
      </article>
    `).join('');
  }

  const projList = document.getElementById('projects-list');
  if (projList) {
    projList.innerHTML = portfolioData.projects.map((item) => `
      <article class="project glass-card">
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <div class="tags">
          ${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}
        </div>
        ${item.codeUrl ? `
          <a class="btn-code" href="${item.codeUrl}" target="_blank" rel="noopener noreferrer">
            ${githubIcon}
            View Code
          </a>
        ` : ''}
      </article>
    `).join('');
  }

  const skillsList = document.getElementById('skills-list');
  if (skillsList) {
    skillsList.innerHTML = portfolioData.skills.map((group) => `
      <div class="skill-category">
        <h4>${group.category}</h4>
        <div class="skill-list">
          ${group.items.map((skill) => `<span class="skill-item">${skill}</span>`).join('')}
        </div>
      </div>
    `).join('');
  }
}

renderPortfolio();

const button = document.querySelector('.menu-button');
const menu = document.querySelector('.sidebar');

function setMenu(open) {
  menu.classList.toggle('open', open);
  button.setAttribute('aria-expanded', open);
}

// The three bars open and close the mobile panel
button.addEventListener('click', (event) => {
  event.stopPropagation();
  setMenu(!menu.classList.contains('open'));
});

// Theme switcher (background + profile picture)
const themeOptions = document.querySelectorAll('[data-set-theme]');
const avatar = document.querySelector('.avatar');
const themeAvatars = {
  sunset: 'assets/images/profile.jpg',
  emerald: 'assets/images/profile-emerald.jpg',
  ocean: 'assets/images/profile-ocean.jpg',
  minimal: 'assets/images/profile-minimal.jpg'
};

function applyTheme(name) {
  document.documentElement.setAttribute('data-theme', name);
  if (avatar && themeAvatars[name]) {
    avatar.src = themeAvatars[name];
  }
  themeOptions.forEach((opt) => {
    opt.setAttribute('aria-pressed', opt.dataset.setTheme === name);
  });
  try { localStorage.setItem('portfolio-theme', name); } catch (e) {}
}

themeOptions.forEach((opt) => {
  opt.addEventListener('click', () => applyTheme(opt.dataset.setTheme));
});

// Load saved theme if one was chosen before
try {
  const saved = localStorage.getItem('portfolio-theme');
  if (saved && document.querySelector(`[data-set-theme="${saved}"]`)) {
    applyTheme(saved);
  }
} catch (e) {}

// Tapping a link or anywhere outside closes the mobile menu
document.querySelector('main').onclick = () => {}; // lets iPhone detect outside taps
document.addEventListener('click', (event) => {
  if (event.target.closest('a') || !menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

// Match the right margin of the header links to the left margin of your name
function evenGaps() {
  const name = document.querySelector('.brand');
  const links = document.querySelector('.topbar .links');
  const gap = name.getBoundingClientRect().left - 24; // 24 = header padding
  links.style.marginRight = window.innerWidth > 1040 ? Math.max(0, gap) + 'px' : '';
}
window.addEventListener('resize', evenGaps);
evenGaps();