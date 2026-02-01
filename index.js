// ===== Mobile Menu =====
const sidemenu = document.getElementById("sidemenu");

function openmenu() {
  sidemenu.style.right = "0";
}

function closemenu() {
  sidemenu.style.right = "-200px";
}

// ===== About Section Tabs =====
const tabs = document.getElementsByClassName("tls");
const contents = document.getElementsByClassName("tcs");

function opentab(tabname, element) {
  for (let tab of tabs) {
    tab.classList.remove("active-link");
  }
  for (let content of contents) {
    content.classList.remove("active-tab");
  }

  element.classList.add("active-link");
  document.getElementById(tabname).classList.add("active-tab");
}

// ===== Smooth Reveal Animation =====
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".work, .ac1, .ac2, .contact-card").forEach(el => {
  observer.observe(el);
});

// ===== Contact Form Submission =====
const scriptURL =
  "https://script.google.com/macros/s/AKfycbznhp20lfar2os3MKC_EizxMGwGkSZEyieABQfWh4o4TFu_d2peLxP2YO2owY4k5vMwcQ/exec";

const form = document.forms["submit-to-google-sheet"];
const msg = document.getElementById("msg");

if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();

    fetch(scriptURL, {
      method: "POST",
      body: new FormData(form)
    })
      .then(() => {
        msg.innerText = "Message sent successfully";
        msg.style.color = "#61b752";
        form.reset();

        setTimeout(() => {
          msg.innerText = "";
        }, 4000);
      })
      .catch(() => {
        msg.innerText = "Something went wrong";
        msg.style.color = "red";
      });
  });
}
