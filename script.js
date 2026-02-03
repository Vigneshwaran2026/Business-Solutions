const slides = document.querySelectorAll(".slide");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");
const dotsBox = document.querySelector(".dots");
const hero = document.querySelector(".hero");

let index = 0;
let autoSlide;

/* --------------------------
   CREATE DOTS
--------------------------- */
slides.forEach((_, i) => {
  const dot = document.createElement("span");
  if (i === 0) dot.classList.add("active");
  dotsBox.appendChild(dot);
});

const dots = document.querySelectorAll(".dots span");

/* --------------------------
   SHOW SLIDE
--------------------------- */
function showSlide(i) {
  slides.forEach(slide => slide.classList.remove("active"));
  dots.forEach(dot => dot.classList.remove("active"));

  slides[i].classList.add("active");
  dots[i].classList.add("active");
}

/* --------------------------
   NEXT / PREV (SAFE)
--------------------------- */
function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
}

function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
}

/* Attach events ONLY if arrows exist */
if (next) next.addEventListener("click", nextSlide);
if (prev) prev.addEventListener("click", prevSlide);

/* --------------------------
   DOT CLICK
--------------------------- */
dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    index = i;
    showSlide(index);
  });
});

/* --------------------------
   AUTO SLIDE (MOBILE SAFE)
--------------------------- */
function startAutoSlide() {
  autoSlide = setInterval(nextSlide, 3000);
}

function stopAutoSlide() {
  clearInterval(autoSlide);
}

startAutoSlide();

/* Pause only on DESKTOP hover */
if (window.matchMedia("(hover: hover)").matches) {
  hero.addEventListener("mouseenter", stopAutoSlide);
  hero.addEventListener("mouseleave", startAutoSlide);
}

const counters = document.querySelectorAll(".counter");

const runCounter = (counter) => {
  const target = +counter.getAttribute("data-target");
  let count = 0;

  const speed = 200; // smaller = faster
  const increment = target / speed;

  const updateCounter = () => {
    count += increment;

    if (count < target) {
      counter.innerText = Math.ceil(count);
      requestAnimationFrame(updateCounter);
    } else {
      counter.innerText = target + "+";
    }
  };

  updateCounter();
};

/* Run counter when visible */
const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        runCounter(entry.target);
        observer.unobserve(entry.target); // run once
      }
    });
  },
  { threshold: 0.6 }
);

counters.forEach(counter => counterObserver.observe(counter));

