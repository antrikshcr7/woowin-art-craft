// Scroll to Top button logic
let mybutton = document.getElementById("myBtn");

window.onscroll = function() {scrollFunction()};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    if (mybutton) mybutton.style.display = "block";
  } else {
    if (mybutton) mybutton.style.display = "none";
  }
}

function topFunction() {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
}

// Generate current year for footer
document.addEventListener("DOMContentLoaded", function() {
    let yearSpan = document.getElementById("ctl00_cYear");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});

// --- Auto Slider & Premium Scroll Animations ---
document.addEventListener("DOMContentLoaded", function() {
    // Auto Slider Initialization
    var myCarousel = document.querySelector('#carouselExampleIndicators');
    if (myCarousel && typeof bootstrap !== 'undefined') {
        new bootstrap.Carousel(myCarousel, {
            interval: 3500, // Carousel auto-slide every 3.5 seconds
            ride: 'carousel',
            pause: 'hover',
            wrap: true
        });
    }

    // IntersectionObserver for global fade up animations
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                entry.target.classList.remove('visible'); // Re-triggers animation on scroll and fixes layout shift bugs
            }
        });
    }, observerOptions);

    // Apply the fade-up class generically to layout components
    const animatedElements = document.querySelectorAll(
        '.card, .new-arrival-col, .head-text, .home-heading-h3, .value-card, .gallery li, .cta-banner, .home-main-text-matter'
    );
    
    animatedElements.forEach(el => {
        el.classList.add('fade-up-element');
        observer.observe(el);
    });
});
