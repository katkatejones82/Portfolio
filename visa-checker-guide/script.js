// UK Visa Guide - JavaScript Enhancements

document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ UK Visa Guide page loaded');

    // Smooth scroll for anchor links
    initSmoothScroll();

    // Highlight active section on scroll
    initSectionHighlight();

    // Track "Start now" button clicks
    initButtonTracking();
});

// Smooth scroll to sections when clicking on-page links
function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Skip empty anchors
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Highlight current section in the "On this page" nav while scrolling
function initSectionHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.summary-panel a');

    window.addEventListener('scroll', function() {
        let current = '';
        const scrollPosition = window.scrollY + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.style.fontWeight = 'normal';
            link.style.textDecoration = 'underline';
            
            if (link.getAttribute('href') === `#${current}`) {
                link.style.fontWeight = 'bold';
                link.style.textDecoration = 'none';
            }
        });
    });
}

// Simple tracking / feedback for button clicks
function initButtonTracking() {
    const buttons = document.querySelectorAll('.button, .btn-primary');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const buttonText = this.textContent.trim();
            console.log(`🖱️ Button clicked: ${buttonText}`);
            
            // Remove this alert in production — just for demo feedback
            if (this.getAttribute('href') === '#') {
                e.preventDefault();
                alert('This would take you to: ' + buttonText + '\n(Link placeholder — add your real URL in the HTML)');
            }
        });
    });
}
