/* =========================================================
   Wyoming Solutions LLC — Vanilla JS Hero Slideshow
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  const slideshow = document.querySelector("[data-hero-slideshow]");
  if (!slideshow) return;

  const slides = Array.from(slideshow.querySelectorAll("[data-hero-slide]"));
  const dots = Array.from(slideshow.querySelectorAll("[data-hero-dot]"));
  const prevBtn = slideshow.querySelector("[data-hero-prev]");
  const nextBtn = slideshow.querySelector("[data-hero-next]");

  if (slides.length <= 1) return;

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let currentIndex = slides.findIndex((slide) =>
    slide.classList.contains("is-active")
  );
  if (currentIndex < 0) currentIndex = 0;

  let timerId = null;
  const intervalMs = 5000;

  function renderSlide(index) {
    currentIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, idx) => {
      const isActive = idx === currentIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
    });

    dots.forEach((dot, idx) => {
      const isActive = idx === currentIndex;
      dot.classList.toggle("is-active", isActive);
      dot.setAttribute("aria-selected", String(isActive));
    });
  }

  function nextSlide() {
    renderSlide(currentIndex + 1);
  }

  function prevSlide() {
    renderSlide(currentIndex - 1);
  }

  function stopAutoPlay() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function startAutoPlay() {
    stopAutoPlay();
    if (prefersReducedMotion) return;
    timerId = window.setInterval(nextSlide, intervalMs);
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      nextSlide();
      startAutoPlay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      prevSlide();
      startAutoPlay();
    });
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener("click", function () {
      renderSlide(idx);
      startAutoPlay();
    });
  });

  slideshow.addEventListener("mouseenter", stopAutoPlay);
  slideshow.addEventListener("mouseleave", startAutoPlay);
  slideshow.addEventListener("focusin", stopAutoPlay);
  slideshow.addEventListener("focusout", startAutoPlay);

  renderSlide(currentIndex);
  startAutoPlay();
});