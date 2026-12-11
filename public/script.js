const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('orderForm').addEventListener('submit', function(event) {
  event.preventDefault();
  const data = new FormData(this);
  const name = data.get('name').trim();
  const phone = data.get('phone').trim();
  const service = data.get('service');
  const details = data.get('details').trim() || 'No extra details provided';
  const file = document.getElementById('artwork').files[0];
  const message = [
    'Hello Zafa Printers! I would like to make an order.',
    '',
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Service: ${service}`,
    `Requirements: ${details}`,
    `Artwork/document: ${file ? file.name + ' (I will attach it in this WhatsApp chat)' : 'Not attached'}`
  ].join('\n');
  document.getElementById('formStatus').textContent = 'Opening WhatsApp. Please attach your selected file in the chat if you have one.';
  window.open('https://wa.me/256780467225?text=' + encodeURIComponent(message), '_blank', 'noopener');
});

// Reveal sections as they scroll into view
const revealTargets = document.querySelectorAll('.section-heading, .service-card, .steps li, .about-visual, .about-copy, .order-form, .order-intro');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  revealTargets.forEach(el => { el.classList.add('reveal'); io.observe(el); });
}
