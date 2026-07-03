
const menu = document.getElementById("nav-menu");
const openBtn = document.getElementById("menu-bar");
const closeBtn = document.getElementById("nav-close");

openBtn.addEventListener("click", () => {
  menu.classList.add("show-menu");
});

closeBtn.addEventListener("click", () => {
  menu.classList.remove("show-menu");
});
// Add Active class to current page link
const currentPathName = decodeURIComponent(window.location.pathname).split('/').pop() || 'index.html';
const headerAndFooterLinks = document.querySelectorAll('.nav-list a, .footer .box-link a');

headerAndFooterLinks.forEach((link) => {
const linkPathName = decodeURIComponent(new URL(link.href, window.location.origin).pathname).split('/').pop();
if (linkPathName === currentPathName || (currentPathName === '' && linkPathName === 'index.html')) {
  link.classList.add('active');
} else {
  link.classList.remove('active');
}
});

const swiper = new Swiper(".mySwiper", {
  loop: true,
  effect: "fade",
  speed: 1200,
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  rtl: true, // دعم الاتجاه من اليمين لليسار
});

// تأثير Zoom Out أثناء الانتقال بين السلايدا
window.addEventListener('scroll', reveal);

function reveal() {
  let reveals = document.querySelectorAll('.reveal');

  for (let i = 0; i < reveals.length; i++) {
      let windowHeight = window.innerHeight;
      let revealTop = reveals[i].getBoundingClientRect().top;
      let revealPoint = 150;

      if (revealTop < windowHeight - revealPoint) {
          reveals[i].classList.add('reveal-active');
      } else {
          reveals[i].classList.remove('reveal-active');
      }
  }
}
// عند الضغط على الزر، يطلع لأعلى الصفحة بسلاسة
document.getElementById("scrollTopBtn").addEventListener("click", function (e) {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

 