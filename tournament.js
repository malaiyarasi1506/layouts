// navbar
document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('.nav-link');

  links.forEach(link => {
    link.addEventListener('click', () => {
      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
});


//  pricing
const toggleBtn = document.getElementById("pricing-toggle");
const pricingContent = document.getElementById("pricing-content");

toggleBtn.addEventListener("click", function (e) {
  e.preventDefault(); // Prevent page jump
  pricingContent.classList.toggle("visible");
  pricingContent.classList.toggle("hidden");
});


// script.js

// script.js

const loginBtn = document.querySelector('.login-btn');
const loginContainer = document.querySelector('.login-container');
const tabs = document.querySelectorAll('.tab');
const forms = document.querySelectorAll('.form');
const underline = document.querySelector('.underline');

loginBtn.addEventListener('click', () => {
  loginContainer.classList.toggle('hidden');
});

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    forms.forEach(f => f.classList.remove('active'));
    document.querySelector(`.${tab.dataset.tab}-form`).classList.add('active');

    underline.style.left = `${index * 50}%`;
  });
});