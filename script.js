// Log message when page loads
console.log("Portfolio website loaded successfully!");

// Display greeting based on time of day
function displayGreeting() {
    const greetingElement = document.getElementById('greeting');
    const currentHour = new Date().getHours();
    let greetingMessage;

    if (currentHour < 12) {
        greetingMessage = "Good Morning! ";
    } else if (currentHour < 18) {
        greetingMessage = "Good Afternoon! ";
    } else {
        greetingMessage = "Good Evening! ";
    }

    greetingElement.textContent = greetingMessage;
}

// Smooth scrolling for navigation links
function setupSmoothScroll() {
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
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
}

// Contact button click event
function setupContactButton() {
    const contactBtn = document.getElementById('contactBtn');
    
    contactBtn.addEventListener('click', function() {
        alert("Thanks for your interest! Feel free to reach out via email or social media.");
    });
}

// Highlight current section in navigation
function highlightActiveSection() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');

    window.addEventListener('scroll', function() {
        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 100) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.style.backgroundColor = '';
            if (link.getAttribute('href') === '#' + currentSection) {
                link.style.backgroundColor = '#2c3e50';
                link.style.borderRadius = '5px';
            }
        });
    });
}

// Initialize all functions when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM is ready!");
    
    displayGreeting();
    setupSmoothScroll();
    setupContactButton();
    highlightActiveSection();
    
    console.log("All features initialized successfully!");
});

// Display current year in footer (bonus feature)
const currentYear = new Date().getFullYear();
console.log("Current year:", currentYear);