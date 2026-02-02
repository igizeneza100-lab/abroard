// Language data
const translations = {
  en: {
    hero_title: "Explore Opportunities Worldwide 🌍",
    hero_subtitle:
      "Discover countries where your profile fits best for study, work, or relocation.",
    start_journey: "Start Your Journey Now",
    chat_whatsapp: "Chat on WhatsApp",
    modal_title: "Book a Consultation",
    full_name: "Full Name *",
    email_address: "Email Address *",
    send_message: "Send Message",
  },

  fr: {
    hero_title: "Explorez les Opportunités Mondiales 🌍",
    hero_subtitle:
      "Découvrez les pays où votre profil correspond le mieux pour étudier, travailler ou vous installer.",
    start_journey: "Commencez votre voyage maintenant",
    chat_whatsapp: "Discuter sur WhatsApp",
    modal_title: "Réserver une Consultation",
    full_name: "Nom complet *",
    email_address: "Adresse email *",
    send_message: "Envoyer le message",
  },
};

let currentLang = "en";

document.addEventListener("DOMContentLoaded", () => {
  setupLanguageSwitcher();
  initCountrySlider();
  setupForm();
});

/* LANGUAGE SWITCHER */
function setupLanguageSwitcher() {
  const buttons = document.querySelectorAll(".lang-btn");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      currentLang = lang;

      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      translatePage();
    });
  });
}

function translatePage() {
  const data = translations[currentLang];

  document.querySelectorAll("[data-translate]").forEach((el) => {
    const key = el.dataset.translate;
    if (data[key]) el.textContent = data[key];
  });
}

/* COUNTRY SLIDER */
function initCountrySlider() {
  const countries = [
    {
      name: "Italy",
      image:
        "https://m.media-amazon.com/images/I/41NotqJk87L._AC_UF894,1000_QL80_.jpg",
    },
    {
      name: "Germany",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG9KUhsTGBBoqQ7UQT0b4xRJ-5Td68nOi37g&s",
    },
    {
      name: "France",
      image:
        "https://thumbs.dreamstime.com/b/france-flag-texture-background-wave-silk-159396328.jpg",
    },
  ];

  const slideArea = document.getElementById("countrySlideArea");
  let index = 0;

  function render() {
    slideArea.innerHTML = `
      <div class="country-image">
        <img src="${countries[index].image}" />
      </div>
      <h2>${countries[index].name}</h2>
    `;
  }

  render();

  setInterval(() => {
    index = (index + 1) % countries.length;
    render();
  }, 3000);
}

/* FORM SUBMIT */
function setupForm() {
  const form = document.getElementById("consultationForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert(
      currentLang === "en"
        ? "Thank you! We will contact you shortly."
        : "Merci ! Nous vous contacterons bientôt."
    );

    form.reset();

    const modal = bootstrap.Modal.getInstance(
      document.getElementById("consultationModal")
    );
    modal.hide();
  });
}

/* MOBILE MENU */
function toggleMenu() {
  const menu = document.getElementById("mobileMenu");
  menu.style.display = menu.style.display === "block" ? "none" : "block";
}
