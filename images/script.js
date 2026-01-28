// Select all images with class zoom-img
const images = document.querySelectorAll('.zoom-img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

// Add click event to each image
images.forEach(img => {
  img.addEventListener('click', () => {
    lightbox.style.display = 'flex';
    lightboxImg.src = img.src;
  });
});

// Close lightbox when clicking outside
function closeLightbox() {
  lightbox.style.display = 'none';
  lightboxImg.src = '';
}
