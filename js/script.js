document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('.nav-links li a');
    const mainHeader = document.querySelector('.main-header');

    // Toggle mobile menu
    menuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        // Toggle between hamburger and close icon
        menuToggle.querySelector('i').classList.toggle('fa-bars');
        menuToggle.querySelector('i').classList.toggle('fa-times');
    });

    // Close mobile menu when a navigation link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            // Check if the link is an internal anchor
            if (link.getAttribute('href').startsWith('#')) {
                // Smooth scroll to section
                event.preventDefault(); // Prevent default jump

                const targetId = link.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);

                if (targetSection) {
                    // Calculate offset for fixed header
                    const headerHeight = mainHeader.offsetHeight;
                    window.scrollTo({
                        top: targetSection.offsetTop - headerHeight - 20, // 20px extra padding
                        behavior: 'smooth'
                    });
                }

                // Close the mobile menu if it's open
                if (mainNav.classList.contains('active')) {
                    mainNav.classList.remove('active');
                    menuToggle.querySelector('i').classList.remove('fa-times');
                    menuToggle.querySelector('i').classList.add('fa-bars');
                }
            }
        });
    });

    // Add 'scrolled' class to header on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) { // Add class after scrolling 80px
            mainHeader.classList.add('scrolled');
        } else {
            mainHeader.classList.remove('scrolled');
        }
    });

    // Handle form submission (Formspree) - Optional, Formspree handles basic success message
    // You could add client-side validation here if needed
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (event) => {
            // Formspree handles preventDefault internally
            // This is where you could add a custom success message or error handling
            // Example:
            // const response = await fetch(contactForm.action, {
            //     method: contactForm.method,
            //     body: new FormData(contactForm),
            //     headers: {
            //         'Accept': 'application/json'
            //     }
            // });
            // if (response.ok) {
            //     alert('Thank you for your message! We will get back to you soon.');
            //     contactForm.reset();
            // } else {
            //     alert('Oops! There was a problem submitting your form.');
            // }
        });
    }
});