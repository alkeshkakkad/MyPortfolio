// Smooth scrolling for navigation links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// CTA Button Click Event with Multiple Messages
const ctaButton = document.getElementById('cta-button');
const buttonMessage = document.getElementById('button-message');
let clickCount = 0;

const messages = [
    "Thanks for your interest! Feel free to reach out via email.",
    "Great to connect! Check out my projects below.",
    "Let's build something amazing together!",
    "Looking forward to hearing from you!",
    "Thanks for visiting my portfolio!"
];

ctaButton.addEventListener('click', function() {
    // Increment click count
    clickCount++;
    
    // Select message based on click count (cycles through messages)
    const messageIndex = (clickCount - 1) % messages.length;
    const message = messages[messageIndex];
    
    // Display message with animation
    buttonMessage.textContent = message;
    buttonMessage.style.opacity = '0';
    
    // Trigger fade-in animation
    setTimeout(() => {
        buttonMessage.style.transition = 'opacity 0.5s ease';
        buttonMessage.style.opacity = '1';
    }, 10);
    
    // Scroll to contact section after a brief delay
    setTimeout(() => {
        const contactSection = document.querySelector('#contact');
        if (contactSection) {
            contactSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }, 800);
    
    // Add visual feedback to button
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
        this.style.transform = '';
    }, 150);
});

// Add scroll animation to project cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe project cards for scroll animations
document.querySelectorAll('.project-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Add hover effect enhancement to skill items
document.querySelectorAll('.skill-item').forEach(skill => {
    skill.addEventListener('mouseenter', function() {
        this.style.backgroundColor = '#eff6ff';
    });
    
    skill.addEventListener('mouseleave', function() {
        this.style.backgroundColor = '';
    });
});

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
    }
    
    lastScroll = currentScroll;
});

// Project cards are now informational only with client details
// Future enhancement: Add modal or expandable details if needed

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio page loaded successfully!');
    
    // Add a subtle fade-in effect to the entire page
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

