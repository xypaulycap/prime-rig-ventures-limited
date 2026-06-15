// Mobile Menu Toggle
const mobileToggle = document.getElementById('mobileToggle');
const mainNav = document.getElementById('mainNav');
const dropdownItems = document.querySelectorAll('.has-dropdown');

if (mobileToggle && mainNav) {
  mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    mainNav.classList.toggle('active');
  });
}

// Handle Mobile Dropdowns
dropdownItems.forEach(item => {
  item.addEventListener('click', (e) => {
    // Only apply on mobile view
    if (window.innerWidth <= 992) {
      // Prevent default link behavior if clicking the main item text
      if(e.target.classList.contains('nav-link')) {
        e.preventDefault();
        item.classList.toggle('open');
      }
    }
  });
});
