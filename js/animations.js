// Intersection Observer for Scroll Animations
document.addEventListener("DOMContentLoaded", () => {
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all elements with animation classes
  const fadeUpElements = document.querySelectorAll('.fade-up');
  const fadeInElements = document.querySelectorAll('.fade-in');

  fadeUpElements.forEach(el => observer.observe(el));
  fadeInElements.forEach(el => observer.observe(el));
});
