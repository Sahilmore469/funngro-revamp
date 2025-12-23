/* ===========================
   Sticky Navbar on Scroll
=========================== */
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 10) {
    navbar.classList.add("sticky");
  } else {
    navbar.classList.remove("sticky");
  }
});

/* ===========================
   Active Navigation Highlight
=========================== */
const navLinks = document.querySelectorAll("nav a");
const currentPage = window.location.pathname.split("/").pop();

navLinks.forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});

/* ===========================
   Smooth Scroll (Internal Links)
=========================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      ?.scrollIntoView({ behavior: "smooth" });
  });
});

/* ===========================
   Metrics Counter Animation
   (Home page only)
=========================== */
const counters = document.querySelectorAll(".metrics h2");

const runCounter = counter => {
  const target = +counter.innerText.replace(/\D/g, "");
  let count = 0;
  const increment = target / 100;

  const update = () => {
    if (count < target) {
      count += increment;
      counter.innerText = Math.floor(count) + "+";
      requestAnimationFrame(update);
    } else {
      counter.innerText = target + "+";
    }
  };

  update();
};

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      runCounter(entry.target);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });

counters.forEach(counter => observer.observe(counter));
