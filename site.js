const root = document.documentElement;
const theme = document.querySelector('#theme');

function setDarkMode(active) {
  root.classList.toggle('dark', active);
  theme.setAttribute('aria-pressed', String(active));
}

setDarkMode(localStorage.getItem('theme') === 'dark');
theme.addEventListener('click', () => {
  setDarkMode(!root.classList.contains('dark'));
  localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light');
});

const links = [...document.querySelectorAll('nav a')];
function markSection() {
  const section = document.body.dataset.section;
  if (section !== 'home') {
    links.find(link => link.hash === '#' + section)?.setAttribute('aria-current', 'location');
    return;
  }
  const top = link => document.querySelector(link.hash).getBoundingClientRect().top;
  let active = links.findLast(link => top(link) <= 100);
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 2) {
    active = links.find(link => link.hash === location.hash && top(link) >= 0) ?? links.at(-1);
  }
  for (const link of links) {
    if (link === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

window.addEventListener('scroll', markSection, { passive: true });
window.addEventListener('hashchange', markSection);
markSection();
