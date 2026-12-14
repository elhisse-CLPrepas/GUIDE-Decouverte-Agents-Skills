const menu = document.querySelector<HTMLButtonElement>('.menu-toggle')!;
const nav = document.querySelector<HTMLElement>('#navigation')!;
menu.addEventListener('click', () => {
  const expanded = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(expanded));
  nav.classList.toggle('open', expanded);
});
nav.addEventListener('click', (event) => {
  if ((event.target as HTMLElement).closest('a')) {
    menu.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.focus();
  }
});
const themeButton = document.querySelector<HTMLButtonElement>('#theme')!;
function setTheme(light: boolean) {
  document.documentElement.dataset.theme = light ? 'light' : 'dark';
  themeButton.setAttribute('aria-pressed', String(light));
  themeButton.setAttribute('aria-label', light ? 'Activer le thème sombre' : 'Activer le thème clair');
}
try { setTheme(localStorage.getItem('lnia-guide-theme') === 'light'); } catch { setTheme(false); }
themeButton.addEventListener('click', () => {
  const light = document.documentElement.dataset.theme !== 'light';
  setTheme(light);
  try { localStorage.setItem('lnia-guide-theme', light ? 'light' : 'dark'); } catch { /* Lecture privée possible. */ }
});
document.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    document.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach(other => {
      other.classList.toggle('active', other === button);
      other.setAttribute('aria-pressed', String(other === button));
    });
    let visible = 0;
    document.querySelectorAll<HTMLElement>('.skill-card').forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
      if (!card.hidden) visible++;
    });
    document.querySelector('#filter-status')!.textContent = `${visible} exemple${visible > 1 ? 's' : ''} affiché${visible > 1 ? 's' : ''}.`;
  });
});
const form = document.querySelector<HTMLFormElement>('#quiz-form')!;
const result = document.querySelector<HTMLElement>('#quiz-result')!;
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const answers = new FormData(form);
  const score = Number(answers.get('q1') === 'b') + Number(answers.get('q2') === 'b') + Number(answers.get('q3') === 'a');
  result.textContent = `${score}/3 — Un clone est une copie locale avec historique. Un skill demande un contrôle. Un site nécessite une configuration de publication.`;
});
form.addEventListener('reset', () => { result.textContent = ''; });
const progress = document.querySelector<HTMLElement>('.reading-progress')!;
function updateProgress() {
  const total = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = `${total > 0 ? Math.min(100, scrollY / total * 100) : 0}%`;
}
addEventListener('scroll', updateProgress, { passive: true });
addEventListener('resize', updateProgress);
updateProgress();
