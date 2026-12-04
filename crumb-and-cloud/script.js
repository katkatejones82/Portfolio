// --------------------------------------------------
// Mobile Menu Toggle
// --------------------------------------------------

const menuToggle = document.querySelector('.cloud-menu-toggle');
const mobileMenu = document.querySelector('.cloud-mobile-menu');

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });

  // Close menu when clicking any link
  const mobileLinks = mobileMenu.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
    });
  });
}

// --------------------------------------------------
// Optional: Close menu on outside click
// --------------------------------------------------

document.addEventListener('click', (e) => {
  if (
    mobileMenu &&
    !mobileMenu.contains(e.target) &&
    !menuToggle.contains(e.target)
  ) {
    mobileMenu.classList.remove('open');
  }
});




