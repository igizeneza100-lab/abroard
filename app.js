// MOBILE MENU
function toggleMenu() {
  const menu = document.getElementById("mobileMenu");
  menu.style.display = menu.style.display === "block" ? "none" : "block";
}

// PAGE NAVIGATION SYSTEM
function showSection(id) {
  document.querySelectorAll(".page-section").forEach(sec => {
    sec.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");

  // Close mobile menu automatically
  document.getElementById("mobileMenu").style.display = "none";

  // Update active nav link
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.remove("active");
  });

  document.querySelectorAll(`a[href="#${id}"]`).forEach(link => {
    link.classList.add("active");
  });
}

// Handle nav clicks
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const target = this.getAttribute("href").replace("#", "");
    showSection(target);
  });
});

// SUBTITLE ROTATION
document.addEventListener("DOMContentLoaded", function () {

  const subtitles = [
    "Study abroad made simple ✈️",
    "Work opportunities worldwide 💼",
    "Relocate with confidence 🌍",
    "Trusted guidance step by step ✅",
    "Your future starts today 🚀"
  ];

  const track = document.getElementById("subtitlesTrack");

  subtitles.forEach((text, i) => {
    const line = document.createElement("div");
    line.className = "subtitle-line";
    line.textContent = text;
    if (i === 0) line.classList.add("active");
    track.appendChild(line);
  });

  const lines = document.querySelectorAll(".subtitle-line");
  let current = 0;

  setInterval(() => {
    lines[current].classList.remove("active");
    current = (current + 1) % subtitles.length;
    lines[current].classList.add("active");
  }, 3500);

});
