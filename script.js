// Scroll Animation Effects
document.addEventListener('DOMContentLoaded', function () {
    // Add animation to elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = entry.target.getAttribute('data-animation');
                entry.target.style.animationFillMode = 'both';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with data-animation attribute
    document.querySelectorAll('[data-animation]').forEach(el => {
        observer.observe(el);
    });

    // Smooth scroll for navigation links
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

    // Button ripple effect
    const buttons = document.querySelectorAll('.cta-button, .form-button');
    buttons.forEach(button => {
        button.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');

            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Parallax effect on scroll
    window.addEventListener('scroll', function () {
        const blobs = document.querySelectorAll('.blob');
        const scrollY = window.scrollY;

        blobs.forEach((blob, index) => {
            const speed = 0.5 + (index * 0.1);
            blob.style.transform = `translateY(${scrollY * speed}px)`;
        });
    });

    // Add glow effect on mouse move
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.addEventListener('mousemove', function (e) {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;

            const blobs = document.querySelectorAll('.blob');
            blobs.forEach((blob, index) => {
                blob.style.filter = `blur(40px) brightness(${1 + (x + y) * 0.1})`;
            });
        });

        hero.addEventListener('mouseleave', function () {
            const blobs = document.querySelectorAll('.blob');
            blobs.forEach(blob => {
                blob.style.filter = 'blur(40px) brightness(1)';
            });
        });
    }

    // Navbar background change on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 15, 30, 0.98)';
            navbar.style.boxShadow = '0 5px 20px rgba(102, 126, 234, 0.15)';
        } else {
            navbar.style.background = 'rgba(15, 15, 30, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Counter animation for stats
    const counterElements = document.querySelectorAll('.stat-number');
    const counterOptions = {
        threshold: 0.5
    };

    const counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const target = entry.target;
                const finalValue = target.textContent;

                // Extract number from text
                const number = parseInt(finalValue.replace(/\D/g, ''));
                const suffix = finalValue.replace(/[0-9]/g, '');

                if (!isNaN(number)) {
                    let currentValue = 0;
                    const increment = Math.ceil(number / 50);

                    const counter = setInterval(() => {
                        currentValue += increment;
                        if (currentValue >= number) {
                            target.textContent = finalValue;
                            clearInterval(counter);
                            target.classList.add('counted');
                        } else {
                            target.textContent = currentValue + suffix;
                        }
                    }, 20);
                }
            }
        });
    }, counterOptions);

    counterElements.forEach(el => counterObserver.observe(el));

    // FAQ Accordion functionality
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', function () {
            const faqItem = this.parentElement;
            const faqAnswer = faqItem.querySelector('.faq-answer');
            const isActive = this.classList.contains('active');

            // Close all other FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) {
                    item.querySelector('.faq-question').classList.remove('active');
                    item.querySelector('.faq-answer').style.display = 'none';
                }
            });

            // Toggle current item
            if (isActive) {
                this.classList.remove('active');
                faqAnswer.style.display = 'none';
            } else {
                this.classList.add('active');
                faqAnswer.style.display = 'block';
            }
        });
    });
});

// Add ripple effect styling
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: rippleEffect 0.6s ease-out;
        pointer-events: none;
    }

    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
