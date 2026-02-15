document.addEventListener("DOMContentLoaded", function () {
  const elements = document.querySelectorAll(".typing-text");
  const typingSpeed = 80; // typing speed per character
  const pauseAfterLine = 600; // short pause after each line before next starts
  let totalDelay = 0;

  elements.forEach((el, index) => {
    const text = el.getAttribute("data-text");
    el.textContent = ""; // Start empty

    function typeText() {
      let i = 0;
      const interval = setInterval(() => {
        el.textContent += text.charAt(i);
        i++;

        // When the line finishes typing
        if (i === text.length) {
          clearInterval(interval);
          // Remove the blinking cursor after this line finishes
          setTimeout(() => {
            el.classList.add("typing-finished");
          }, 200);
        }
      }, typingSpeed);
    }

    // Start this line after previous one finishes typing
    setTimeout(typeText, totalDelay);

    // Update delay for next line
    totalDelay += text.length * typingSpeed + pauseAfterLine;
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const carousel = document.querySelector("#testimonialCarousel");
  if (!carousel) return;

  const bsCarousel = new bootstrap.Carousel(carousel, {
    interval: 10000, // ⏱️ change every 10 seconds
    ride: "carousel",
    pause: false // we'll handle pause manually
  });

  // 🖱️ Desktop hover pause
  carousel.addEventListener("mouseenter", () => {
    bsCarousel.pause();
  });

  carousel.addEventListener("mouseleave", () => {
    bsCarousel.cycle();
  });

  // 📱 Mobile touch/tap pause
  carousel.addEventListener("touchstart", () => {
    bsCarousel.pause();
  });

  carousel.addEventListener("touchend", () => {
    bsCarousel.cycle();
  });
});


 // Scroll arrow behavior
  const scrollArrow = document.getElementById('scrollArrow');
  const arrowIcon = document.getElementById('arrowIcon');

  function updateArrow() {
    if(!scrollArrow || !arrowIcon) return;
    const scrolled = window.scrollY || document.documentElement.scrollTop;
    if (scrolled > 200) {
      arrowIcon.className = 'fa-solid fa-arrow-up';
      scrollArrow.title = 'Scroll to top';
    } else {
      arrowIcon.className = 'fa-solid fa-arrow-down';
      scrollArrow.title = 'Scroll down';
    }
  }

  updateArrow();
  window.addEventListener('scroll', updateArrow);

  if (scrollArrow) {
    scrollArrow.addEventListener('click', function(){
      const scrolled = window.scrollY || document.documentElement.scrollTop;
      if (scrolled > 200) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        // scroll down to the first big section (after header)
        const hero = document.querySelector('.hero-section');
        if(hero){
          window.scrollTo({ top: hero.getBoundingClientRect().height + window.scrollY - 40, behavior: 'smooth' });
        } else {
          window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
        }
      }
    });
  }