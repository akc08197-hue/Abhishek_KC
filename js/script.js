// script.js - site-wide navigation toggle

document.addEventListener("DOMContentLoaded", function () {
  const navToggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("main-nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      const list = nav.querySelector("ul");
      if (!list) return;

      const currentDisplay = window.getComputedStyle(list).display;
      list.style.display = currentDisplay === "none" ? "flex" : "none";
    });
  }
});
