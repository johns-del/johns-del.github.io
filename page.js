const root = document.documentElement;
const theme = document.querySelector('.theme');
function setMode(mode) {
  root.dataset.mode = mode;
  const label = mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  theme.title = label;
  theme.setAttribute('aria-label', label);
}
theme.hidden = false;
setMode('light');
theme.addEventListener('click', () => setMode(root.dataset.mode === 'dark' ? 'light' : 'dark'));

const links = [...document.querySelectorAll('header nav a')];
const sections = links.map(link => document.querySelector(link.hash));
function updateNav() {
  const end = window.scrollY + window.innerHeight >= root.scrollHeight - 3;
  let i = sections.findLastIndex(section => section.getBoundingClientRect().top < Math.min(100, window.innerHeight * .18));
  if (end && window.scrollY > 0 && (i < 1 || location.hash === '#awards')) i = links.length - 1;
  if (i === 1 && !links[i].offsetWidth) i = 0;
  for (const [n, link] of links.entries()) {
    if (n === i) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
updateNav();
window.addEventListener('scroll', updateNav, {passive:true});
window.addEventListener('resize', updateNav);

const copy = document.querySelector('.copy');
const cite = document.querySelector('code');
copy.hidden = false;
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(cite.textContent);
    copy.textContent = 'Copied!';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(cite);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copy.textContent = 'Citation selected. Use Ctrl+C or ⌘C to copy.';
  }
  setTimeout(() => copy.textContent = 'Copy BibTeX', 3200);
});
