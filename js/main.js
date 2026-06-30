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

// Display uploaded file name
const fileInput = document.getElementById('fileInput');
if (fileInput) {
  fileInput.addEventListener('change', function() {
    const fileUploadDiv = this.closest('.file-upload');
    const textElement = fileUploadDiv.querySelector('p');
    
    if (this.files && this.files.length > 0) {
      textElement.innerHTML = `<strong>Selected file:</strong> ${this.files[0].name}`;
      fileUploadDiv.style.borderColor = 'var(--color-secondary)';
      fileUploadDiv.style.color = 'var(--color-primary)';
    } else {
      textElement.innerHTML = `Drag & Drop Your RFQ/Technical Document (PDF, Word) here or <strong>Browse</strong>`;
      fileUploadDiv.style.borderColor = '';
      fileUploadDiv.style.color = '';
    }
  });
}
