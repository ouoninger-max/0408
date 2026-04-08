document.addEventListener('DOMContentLoaded', () => {
    // Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Scroll Transformation / Reveal for Timeline Items
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
            }
        });
    }, observerOptions);

    // Apply reveal to timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        // Initial state set in CSS via a new class logic
        item.style.opacity = "0";
        item.style.transform = "translateY(20px)";
        item.style.transition = "all 0.6s ease-out";
        observer.observe(item);
    });

    // Custom Scroll Observer Logic
    window.addEventListener('scroll', () => {
        timelineItems.forEach(item => {
            const rect = item.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.8) {
                item.style.opacity = "1";
                item.style.transform = "translateY(0)";
            }
        });
    });

    // Registration Button Feedback
    const ctaBtn = document.getElementById('cta-button');
    if (ctaBtn) {
        ctaBtn.addEventListener('click', (e) => {
            // Check if it's an internal or external link
            if (ctaBtn.getAttribute('href') === "#register" || ctaBtn.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                alert('感謝您的點擊！報名系統即將開放，請持續關注官方資訊。');
            }
        });
    }
});
