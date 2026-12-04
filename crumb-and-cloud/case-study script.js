// Fade-in on scroll
const fadeEls = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.2 });

fadeEls.forEach(el => observer.observe(el));

// Mobile menu toggle
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('nav ul');

if (mobileBtn && navMenu) {
  mobileBtn.addEventListener('click', () => {
    navMenu