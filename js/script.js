document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const menuIcon = menuToggle.querySelector('i');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        if (navLinks.classList.contains('active')) {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-times');
        } else {
            menuIcon.classList.add('fa-bars');
            menuIcon.classList.remove('fa-times');
        }
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuIcon.classList.add('fa-bars');
            menuIcon.classList.remove('fa-times');
        });
    });

    // 2. Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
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

    // 3. Scroll Animations (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Standard optimization: only animate once
            }
        });
    }, observerOptions);

    fadeElements.forEach(element => {
        observer.observe(element);
    });

    // 4. Form Submission Placeholder
    const inquiryForm = document.getElementById('inquiryForm');
    const formMessage = document.getElementById('formMessage');

    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const mobile = document.getElementById('mobile').value;
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value;

            // Basic validation
            if (!name || mobile.length < 10) {
                formMessage.textContent = 'Please fill all required fields correctly.';
                formMessage.className = 'form-message'; // Reset
                formMessage.style.color = '#ef4444'; 
                formMessage.style.background = '#fee2e2';
                formMessage.style.display = 'block';
                return;
            }

            // Redirect form to WhatsApp
            const submitBtn = inquiryForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Preparing...';

            setTimeout(() => {
                const whatsappNumber = "918855843841";
                const waMessage = `Hello Ashtabhuja CSC,%0A%0AI have an inquiry:%0A*Name:* ${name}%0A*Mobile:* ${mobile}%0A*Service:* ${service || 'None'}%0A*Message:* ${message || 'None'}`;
                
                window.open(`https://wa.me/${whatsappNumber}?text=${waMessage}`, '_blank');
                
                formMessage.textContent = `Thank you, ${name}! Redirecting to WhatsApp...`;
                formMessage.className = 'form-message success';
                formMessage.style.display = 'block';
                
                // Reset form
                inquiryForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;

                // Hide message after 5 seconds
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);

            }, 800); // 0.8s small delay
        });
    }

    // 5. Header scroll effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)';
        } else {
            header.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
        }
    });

    // Trigger initial scroll to apply states
    window.dispatchEvent(new Event('scroll'));

    // 6. FAQ Accordion Logic
    const faqBoxes = document.querySelectorAll('.faq-box');
    faqBoxes.forEach(box => {
        box.addEventListener('click', () => {
            const isActive = box.classList.contains('active');
            
            // Close all boxes first
            faqBoxes.forEach(b => b.classList.remove('active'));
            
            // Open clicked box if it wasn't already open
            if (!isActive) {
                box.classList.add('active');
            }
        });
    });
});
