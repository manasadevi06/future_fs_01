/* ---------------------------------------------
   MOBILE NAV MENU
--------------------------------------------- */
const navToggle = document.getElementById("nav-toggle");
const navbar = document.getElementById("navbar");

navToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");
});


/* ---------------------------------------------
   DARK / LIGHT MODE TOGGLE
--------------------------------------------- */
let themeBtn = document.createElement("button");
themeBtn.className = "theme-toggle";
themeBtn.innerHTML = "🌙";
document.body.appendChild(themeBtn);

// If user visited before → load saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeBtn.innerHTML = "☀️";
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeBtn.innerHTML = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    themeBtn.innerHTML = "🌙";
    localStorage.setItem("theme", "light");
  }
});


/* ---------------------------------------------
   SMOOTH FADE-IN ON SCROLL
--------------------------------------------- */
const fadeElements = document.querySelectorAll(".fade, .skill-card, .project-card");

function revealOnScroll() {
  let screenBottom = window.innerHeight * 0.90;

  fadeElements.forEach(el => {
    let elementTop = el.getBoundingClientRect().top;

    if (elementTop < screenBottom) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);


/* ---------------------------------------------
   AUTO YEAR IN FOOTER
--------------------------------------------- */
document.getElementById("year").textContent = new Date().getFullYear();


/* ---------------------------------------------
   CONTACT FORM MESSAGE (Formspree)
--------------------------------------------- */
const form = document.getElementById("contact-form");
const msg = document.getElementById("form-msg");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    msg.textContent = "Sending...";

    try {
      let response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        msg.textContent = "Message sent successfully!";
        msg.style.color = "green";
        form.reset();
      } else {
        msg.textContent = "Something went wrong. Try again.";
        msg.style.color = "red";
      }
    } catch (error) {
      msg.textContent = "Network error. Please try again.";
      msg.style.color = "red";
    }
  });
}
