// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form validation
(function () {
    'use strict';
    window.addEventListener('load', function () {
        const forms = document.querySelectorAll('.needs-validation');
        Array.from(forms).forEach(function (form) {
            form.addEventListener('submit', function (event) {
                if (!form.checkValidity()) {
                    event.preventDefault();
                    event.stopPropagation();
                }
                form.classList.add('was-validated');
            }, false);
        });
    }, false);
})();

// Contact Form Handler
document.getElementById('contactForm')?.addEventListener('submit', function (e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    if (name && email && message) {
        alert(`Thank you for your message, ${name}! We'll get back to you soon at ${email}`);
        this.reset();
        document.getElementById('contactForm').classList.remove('was-validated');
    }
});

// Booking Form Handler
document.getElementById('bookingForm')?.addEventListener('submit', function (e) {
    e.preventDefault();
    
    const tourName = document.getElementById('tourName').value;
    const travelers = document.getElementById('travelers').value;
    const date = document.getElementById('date').value;
    const email = document.getElementById('bookingEmail').value;
    
    if (tourName && travelers && date && email) {
        alert(`Booking confirmed!\nTour: ${tourName}\nTravelers: ${travelers}\nDate: ${date}\nConfirmation sent to: ${email}`);
        this.reset();
        document.getElementById('bookingForm').classList.remove('was-validated');
        // Close the modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('bookingModal'));
        modal?.hide();
    }
});

// Active navbar link highlighting
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Scroll animation for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.tour-card, .destination-box, .feature-box, .testimonial-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add hover effect to tour cards with tour names
document.querySelectorAll('.tour-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.cursor = 'pointer';
    });
});

// Bootstrap tooltip initialization
const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
});

// Counter animation for stats (if needed in future)
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Mobile menu close on link click
document.querySelectorAll('.navbar-collapse a').forEach(link => {
    link.addEventListener('click', () => {
        const navbarToggler = document.querySelector('.navbar-toggler');
        if (window.innerWidth < 992) {
            navbarToggler.click();
        }
    });
});

// Add scroll animation trigger
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Console message for fun
console.log('%c🌍 Welcome to TravelHub! 🌍', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%cReady to explore the world? Book your dream tour today!', 'color: #764ba2; font-size: 14px;');
