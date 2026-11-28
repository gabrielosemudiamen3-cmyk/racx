
/*----swiper home js -----*/
var swiper = new Swiper(".myHome",{
  spaceBetween: 30,
  centeredSlides: true,
  loop:true,
  autoplay: {
    display: 4000,
    disableOnInteraction: false,
  },
  pagination: {
    el: "swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-buttom-prev",
  },
});

/*==============toggle============*/
let menuBtn = document.querySelector('menuBar');
let navBar = document.querySelector('.navLink');

menuBtn.onclick = () => {
  navBar.classList.toggle('active');
}

/*========tscroll section=========*/
window.onscorll = () => {
  let header = document.querySelector('header');

  header.classList.toggle('sticky', window.scrollY > 100);
}

/*===============counter section start =========*/
let valueDisplay = document.querySelectorAll('.num');
let interval = 1000;

valueDisplay.forEach((valueDisplay) => {
let startValue = 0;
let endValue = parseInt(valueDisplay.getAttribute("data-value"));

let duration = Math.floor(interval/endValue);
let count = setInterval(function() {
  startValue += 1;
  valueDisplay.textContent = startValue;
  if(startValue == endValue) {
    clearInterval(counter);
  }
}, duration);
})

/*=====================client section strat=============*/
var swiper = new Swiper(".myClient", {
  slidePerView: 1,
  spaceBetween:10,
  centeredSlides: true,
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  breakpoints: {
    640: {
      slidePerView:1,
      spaceBetween: 20,
    },
    768: {
      slidePerView:2,
      spaceBetween: 40,
    },
    1024: {
      slidePerView:3,
      spaceBetween: 50,
    },
  },
});