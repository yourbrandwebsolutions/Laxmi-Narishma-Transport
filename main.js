document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // Mobile Navigation
    // -------------------------------------------------------------
    const hamburgers = document.querySelectorAll('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');

    if (hamburgers.length > 0 && navLinks) {
        hamburgers.forEach(hamburger => {
            hamburger.addEventListener('click', () => {
                navLinks.classList.toggle('active');
                document.body.classList.toggle('no-scroll'); // Prevent body scroll when menu open
            });
        });

        // Close menu when clicking a link
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        });
    }

    // -------------------------------------------------------------
    // Sticky Header
    // -------------------------------------------------------------
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) { // Updated threshold as per request
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // -------------------------------------------------------------
    // Intersection Observer for Animations (Fade In Up)
    // -------------------------------------------------------------
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        el.style.opacity = "0"; // Initially hide
        observer.observe(el);
    });

    // -------------------------------------------------------------
    // Mobile Fleet Specs Modal Logic
    // -------------------------------------------------------------
    const specsBtns = document.querySelectorAll('.btn-view-specs-mobile');
    const specsModal = document.querySelector('.specs-modal');
    const specsModalContent = document.querySelector('.specs-modal-content');
    const specsModalClose = document.querySelector('.specs-modal-close');

    if (specsBtns.length > 0 && specsModal) {
        specsBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                // Find the parent flip-card-inner to get the back content
                // Structure: .flip-card-front > .fleet-info-front > btn
                // So btn -> parent -> parent -> sibling(.flip-card-back)
                const frontInfo = btn.closest('.fleet-info-front');
                const frontCard = frontInfo.parentElement;
                const innerCard = frontCard.parentElement;
                const backCard = innerCard.querySelector('.flip-card-back');

                if (backCard) {
                    // Clone the content
                    specsModalContent.innerHTML = backCard.innerHTML;

                    // Add Title from Front if needed? Back card has title.
                    // Remove "Book" button from modal if we want specific one?
                    // The prompt asked for "Book Hatchback on WhatsApp" sticky button.
                    // The back card has a "Book" button. We can style it or ensure it works.
                    // The CSS I added for modal content adds padding-bottom for sticky button if needed.
                    // Let's ensure the button inside modal is sticky or just placed well.

                    // Show Modal
                    specsModal.classList.add('active');
                    document.body.classList.add('no-scroll');

                    // Re-initialize Lucide icons in the modal
                    if (window.lucide) {
                        lucide.createIcons();
                    }
                }
            });
        });

        if (specsModalClose) {
            specsModalClose.addEventListener('click', () => {
                specsModal.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        }

        // Close on outside click
        specsModal.addEventListener('click', (e) => {
            if (e.target === specsModal) {
                specsModal.classList.remove('active');
                document.body.classList.remove('no-scroll');
            }
        });
    }
});
