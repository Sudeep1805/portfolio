// =============================================
// Navigation Menu Toggle for Mobile
// =============================================

// Get DOM elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu on hamburger click
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger icon
    hamburger.classList.toggle('active');
});

// Close mobile menu when a nav link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// =============================================
// Sticky Navigation Bar on Scroll
// =============================================

const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add shadow when scrolling
    if (currentScroll > 0) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
    }
    
    lastScroll = currentScroll;
});

// =============================================
// Active Navigation Link Based on Scroll
// =============================================

// Get all sections
const sections = document.querySelectorAll('section');

// Function to update active nav link
function updateActiveLink() {
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        // Check if section is in viewport
        if (pageYOffset >= sectionTop - 100) {
            currentSection = section.getAttribute('id');
        }
    });
    
    // Remove active class from all links
    navLinks.forEach(link => {
        link.classList.remove('active');
        
        // Add active class to current section link
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Update active link on scroll
window.addEventListener('scroll', updateActiveLink);

// =============================================
// Smooth Scrolling for Navigation Links
// =============================================

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 70, // Offset for fixed navbar
                behavior: 'smooth'
            });
        }
    });
});

// =============================================
// Back to Top Button Functionality
// =============================================

const backToTopBtn = document.getElementById('back-to-top');

// Show/hide back to top button based on scroll position
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

// Scroll to top when button is clicked
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// =============================================
// Download Resume Button
// =============================================

const downloadResumeBtn = document.getElementById('download-resume');

downloadResumeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Replace with actual resume file path
    const resumePath = 'path/to/your-resume.pdf';
    
    // Show alert if resume is not available
    alert('Resume download functionality is ready!\n\nPlease replace the file path in script.js with your actual resume file path.');
    
    // Uncomment below lines after adding your resume file
    // const link = document.createElement('a');
    // link.href = resumePath;
    // link.download = 'Your_Name_Resume.pdf';
    // link.click();
});

// =============================================
// Contact Form Submission Handler
// =============================================

const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };
    
    // Validate form
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
        alert('Please fill in all fields!');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        alert('Please enter a valid email address!');
        return;
    }
    
    // Show success message (Replace with actual form submission logic)
    alert(`Thank you, ${formData.name}!\n\nYour message has been received. I'll get back to you soon!\n\nNote: To enable actual email sending, integrate this form with a backend service (e.g., EmailJS, Formspree, or your own server).`);
    
    // Reset form
    contactForm.reset();
    
    // Uncomment and configure below for actual email sending
    // Example with EmailJS (after setting up EmailJS account):
    /*
    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData)
        .then(() => {
            alert('Message sent successfully!');
            contactForm.reset();
        })
        .catch((error) => {
            alert('Failed to send message. Please try again.');
            console.error('Error:', error);
        });
    */
});

// =============================================
// Scroll Animation for Elements (Fade In)
// =============================================

// Function to check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Add fade-in animation to elements when they enter viewport
const animateElements = document.querySelectorAll('.project-card, .skill-category, .achievement-card');

function checkAnimations() {
    animateElements.forEach(element => {
        if (isInViewport(element)) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Set initial state for animated elements
animateElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

// Check animations on scroll and on load
window.addEventListener('scroll', checkAnimations);
window.addEventListener('load', checkAnimations);

// =============================================
// Dynamic Year in Footer (Optional)
// =============================================

// Update copyright year dynamically
const currentYear = new Date().getFullYear();
const footerText = document.querySelector('.footer-content p');
if (footerText) {
    footerText.innerHTML = `&copy; ${currentYear} Your Name. All Rights Reserved.`;
}

// =============================================
// Console Message (Optional - Developer Touch)
// =============================================

console.log('%c👋 Hello Developer!', 'color: #2563eb; font-size: 20px; font-weight: bold;');
console.log('%cThanks for checking out my portfolio! 🚀', 'color: #6b7280; font-size: 14px;');
console.log('%cIf you\'re interested in collaborating or have any opportunities, feel free to reach out!', 'color: #6b7280; font-size: 14px;');

// =============================================
// Project Link Click Tracking (Optional)
// =============================================

const projectLinks = document.querySelectorAll('.project-link');

projectLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Get project name from parent card
        const projectCard = link.closest('.project-card');
        const projectName = projectCard.querySelector('.project-title').textContent;
        
        // Log for analytics (replace with actual analytics tracking)
        console.log(`Project link clicked: ${projectName}`);
        
        // You can integrate Google Analytics or other tracking here
        // Example: gtag('event', 'click', { 'event_category': 'Projects', 'event_label': projectName });
    });
});

// =============================================
// Typing Effect for Home Tagline (Optional)
// =============================================

function typingEffect(element, text, speed = 100) {
    let index = 0;
    element.textContent = '';
    
    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Uncomment below to enable typing effect on page load
// window.addEventListener('load', () => {
//     const tagline = document.querySelector('.home-tagline');
//     const originalText = tagline.textContent;
//     typingEffect(tagline, originalText, 80);
// });

// =============================================
// Theme Toggle (Optional - Light/Dark Mode)
// =============================================

// Uncomment and add toggle button in HTML to enable dark mode
/*
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    // Save preference to localStorage
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
});

// Load saved theme on page load
window.addEventListener('load', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
    }
});
*/
