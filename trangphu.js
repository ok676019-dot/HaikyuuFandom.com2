// Điều khiển menu
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.section');

navItems.forEach(item => {
  item.addEventListener('click', () => {
    navItems.forEach(nav => nav.classList.remove('active'));
    sections.forEach(sec => sec.classList.remove('active'));

    item.classList.add('active');
    document.getElementById(item.dataset.section).classList.add('active');
  });
});

// Popup trailer
const popup = document.getElementById('trailer-popup');
const popupContent = document.querySelector('.popup-video-container');
const popupClose = document.querySelector('.popup-close');

document.querySelectorAll('.movie-trailer iframe, .movie-trailer video').forEach(trailer => {
  trailer.addEventListener('click', () => {
    popup.classList.add('show');

    // Clone trailer vào popup
    const clone = trailer.cloneNode(true);
    clone.style.width = "100%";
    clone.style.height = "100%";
    popupContent.innerHTML = "";
    popupContent.appendChild(clone);
  });
});

popupClose.addEventListener('click', closePopup);
popup.addEventListener('click', (e) => {
  if (e.target === popup) closePopup();
});

function closePopup() {
  popup.classList.remove('show');
  setTimeout(() => popup.style.display = "none", 400); // đợi animation fade-out
  popupContent.innerHTML = "";
}

// Hiển thị popup mượt
const observer = new MutationObserver(() => {
  if (popup.classList.contains('show')) {
    popup.style.display = "flex";
  }
});
observer.observe(popup, { attributes: true });
