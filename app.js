// ===============================
// Hamburger Menu
// ===============================
function toggleMenu() {
  const menu = document.getElementById("mobileMenu");
  menu.style.display = menu.style.display === "block" ? "none" : "block";
}

// ===============================
// WhatsApp
// ===============================
function openWhatsApp() {
  const message = `Hello,
I am contacting you to obtain information and guidance regarding opportunities to go abroad.

Country of residence: ______
Purpose of travel:
– Study
– Work / Training
– Visit
– Not sure yet

Please share the available options and outline the next steps in the process.
Thank you.`;

  window.open(
    `https://wa.me/3935099854?text=${encodeURIComponent(message)}`,
    "_blank"
  );
}

// ===============================
// Page Show/Hide Navigation System
// ===============================
function showGroup(group) {
  // Hide all sections
  document.querySelectorAll(".page-section").forEach((sec) => {
    sec.classList.remove("active");
  });

  // Show selected sections
  group.forEach((id) => {
    const el = document.querySelector(id);
    if (el) el.classList.add("active");
  });

  // Scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===============================
// Subtitle + Slider + Navigation Setup
// ===============================
document.addEventListener("DOMContentLoaded", function () {

  // -------------------------------
  // Subtitle Rotation
  // -------------------------------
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

  // -------------------------------
  // Countries Slider
  // -------------------------------
  const countries = [
    { name: "Italy", image: "https://m.media-amazon.com/images/I/41NotqJk87L._AC_UF894,1000_QL80_.jpg" },
    { name: "Germany", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG9KUhsTGBBoqQ7UQT0b4xRJ-5Td68nOi37g&s" },
    { name: "France", image: "https://thumbs.dreamstime.com/b/france-flag-texture-background-wave-silk-159396328.jpg" },
    { name: "Switzerland", image: "https://t3.ftcdn.net/jpg/01/88/35/18/360_F_188351842_K1myEKHTfThn9KNA4DiOfFPRTiZ6MEfX.jpg" },
    { name: "United Kingdom", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9AWMMkrIGvrBOo7egHV5hA-xRgaPFBInIdw&s" }
  ];

  const slideArea = document.getElementById("countrySlideArea");
  const dotsArea = document.getElementById("countryDots");

  let index = 0;

  function renderSlide(i) {
    slideArea.innerHTML = `
      <div class="country-image">
        <img src="${countries[i].image}" alt="${countries[i].name}">
      </div>
      <h2 class="country-name">${countries[i].name}</h2>
    `;

    document.querySelectorAll(".dot").forEach(dot =>
      dot.classList.remove("active")
    );

    document.querySelector(`.dot[data-i="${i}"]`).classList.add("active");
  }

  countries.forEach((c, i) => {
    const dot = document.createElement("div");
    dot.className = "dot";
    dot.dataset.i = i;
    if (i === 0) dot.classList.add("active");

    dot.onclick = () => {
      index = i;
      renderSlide(index);
    };

    dotsArea.appendChild(dot);
  });

  renderSlide(0);

  setInterval(() => {
    index = (index + 1) % countries.length;
    renderSlide(index);
  }, 3200);

  // -------------------------------
  // Desktop Navigation Click System
  // -------------------------------
  document.querySelectorAll(".desktop-nav a").forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const target = this.getAttribute("href");

      if (target === "#home") {
        showGroup(["#home"]);
      }
      else if (target === "#how-it-works") {
        showGroup(["#how-it-works", "#success-stories"]);
      }
      else {
        showGroup([target]);
      }
    });
  });

  // -------------------------------
  // Mobile Navigation Click System
  // -------------------------------
  document.querySelectorAll(".mobile-scroll-nav a").forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const target = this.getAttribute("href");

      if (target === "#home") {
        showGroup(["#home"]);
      }
      else if (target === "#how-it-works") {
        showGroup(["#how-it-works", "#success-stories"]);
      }
      else {
        showGroup([target]);
      }

      // Close mobile menu after click
      document.getElementById("mobileMenu").style.display = "none";
    });
  });

});
