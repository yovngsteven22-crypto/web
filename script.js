// Detecta cuando la sección entra en la vista para activar la animación
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
const toggleBtn = document.getElementById('toggle-dark');

toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');

  // Cambiar emoji de luna a sol
  const isDark = document.body.classList.contains('dark');
  toggleBtn.textContent = isDark ? '☀️' : '🌙';
});
}, { threshold: 0.3 });

sections.forEach(section => {
  observer.observe(section);
});
// Toggle modo oscuro
document.getElementById('toggle-dark').addEventListener('click', () => {
  document.body.classList.toggle('dark');
});
const toggleBtn = document.getElementById('toggle-dark');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  toggleBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});
