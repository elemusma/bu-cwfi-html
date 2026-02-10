document.addEventListener("DOMContentLoaded", function () {
  const container = document.querySelector(".tabs-container");
  if (!container) return;

  const buttons = container.querySelectorAll(".tab-title");
  const panels = container.querySelectorAll(".tabs-content > div");

  let activeIndex = 0;

  function setEqualHeight(index) {
    const activePanel = panels[index];
    if (!activePanel) return;

    // Reset heights to auto first (important if content changes)
    panels.forEach(panel => {
      panel.style.height = "auto";
    });

    const height = activePanel.offsetHeight;

    panels.forEach(panel => {
      panel.style.height = height + "px";
    });
  }

  function activateTab(index) {
    activeIndex = index;

    buttons.forEach((btn, i) => {
      btn.classList.toggle("activeTabButtonClassName", i === index);
    });

    panels.forEach((panel, i) => {
      if (i === index) {
        panel.classList.remove("absolute", "opacity-0");
        panel.classList.add("activate", "relative", "opacity-100");
      } else {
        panel.classList.remove("activate", "relative", "opacity-100");
        panel.classList.add("absolute", "opacity-0");
      }
    });

    setEqualHeight(index);
  }

  // Bind click handlers
  buttons.forEach((btn, index) => {
    btn.addEventListener("click", () => activateTab(index));
  });

  // Initial setup
  activateTab(activeIndex);

  // Optional: recalc on resize
  window.addEventListener("resize", () => setEqualHeight(activeIndex));
});


// Initialize Swiper
// testimonials
const swiper = new Swiper('.swiper', {
  slidesPerView: 1,
  spaceBetween: 20,
  loop: true,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  breakpoints: {
    768: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
  },
});

// 


// testimonials

document.querySelectorAll('[data-review-index]').forEach((button) => {
  button.addEventListener('click', function(e) {
    e.preventDefault();
    const index = parseInt(this.getAttribute('data-review-index'));
    const reviewText = this.closest('.swiper-slide').querySelector('[data-review-text]');
    const text = reviewText.getAttribute('data-full-text');
    const isExpanded = this.getAttribute('data-expanded') === 'true';
    
    if (isExpanded) {
      reviewText.textContent = text.slice(0, 200) + '...';
      this.innerHTML = '<strong>Read More</strong>';
      this.setAttribute('data-expanded', 'false');
    } else {
      reviewText.textContent = text;
      this.innerHTML = '<strong>Read Less</strong>';
      this.setAttribute('data-expanded', 'true');
    }
  });
});


document.addEventListener("DOMContentLoaded", function () {
  const descriptions = document.querySelectorAll(
    ".swiper-slide p.font-proxima"
  );

  if (!descriptions.length) return;

  function equalizeHeights() {
    let maxHeight = 0;

    // Reset heights first (important for responsive layouts)
    descriptions.forEach(desc => {
      desc.style.height = "auto";
    });

    // Find tallest description
    descriptions.forEach(desc => {
      maxHeight = Math.max(maxHeight, desc.offsetHeight);
    });

    // Apply tallest height to all
    descriptions.forEach(desc => {
      desc.style.height = maxHeight + "px";
    });
  }

  // Initial run
  equalizeHeights();

  // Re-run on resize (responsive)
  window.addEventListener("resize", equalizeHeights);
});
