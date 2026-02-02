// Language data with all translations
const translations = {
    en: {
        // Navigation
        home: "Home",
        how_it_works: "How It Works",
        services: "Services",
        opportunities: "Opportunities",
        about: "About",
        contact: "Contact",
        
        // Hero Section
        hero_title: "Explore Opportunities Worldwide 🌍",
        hero_subtitle: "Discover countries where your profile fits best for study, work, or relocation.",
        start_journey: "Start Your Journey Now",
        form_info: "Fill the form and our team will contact you quickly.",
        chat_whatsapp: "Chat on WhatsApp",
        
        // Success Stories
        success_stories: "Success Stories",
        success_subtitle: "Hear from individuals who achieved their dreams abroad with our guidance.",
        testimonial_1: `"TO Abroad helped me navigate the complex visa process for studying in Germany. Their guidance was precise and their support was continuous throughout my journey."`,
        testimonial_2: `"Moving to Switzerland for work seemed impossible until I connected with TO Abroad. They provided realistic options and step-by-step guidance that made my relocation smooth."`,
        testimonial_3: `"As a family looking to relocate, we needed comprehensive support. TO Abroad not only helped with visas but also connected us with local resources. Highly recommended!"`,
        location_1: "Student in Berlin",
        location_2: "Software Engineer in Zurich",
        location_3: "Relocated to France",
        
        // How It Works
        how_it_works_title: "Get Started in 3 Simple Steps",
        how_it_works_subtitle: "Moving abroad doesn't have to be confusing. We guide you step by step.",
        step1_title: "Submit Online Form",
        step1_desc: "Tell us about your goals — work, study, or training abroad.",
        step2_title: "We Match Opportunities",
        step2_desc: "Our team connects you with the best programs and guidance for your needs.",
        step3_title: "Begin Your Journey",
        step3_desc: "Complete requirements, secure your placement, and move to your dream.",
        
        // Modal
        modal_title: "Book a Consultation",
        modal_desc: "Tell us what you are exploring and our team will contact you quickly.",
        full_name: "Full Name *",
        email_address: "Email Address *",
        phone_label: "Phone / WhatsApp (optional)",
        country_label: "Country",
        country_placeholder: "Example: Italy",
        topics_label: "What would you like to talk about?",
        topic1: "Study abroad",
        topic2: "Work / Training",
        topic3: "Visit",
        topic4: "Relocation",
        topic5: "Not sure yet",
        message_label: "Message",
        send_message: "Send Message",
        
        // Common
        talk_expert: "Talk to an Expert"
    },
    
    fr: {
        // Navigation
        home: "Accueil",
        how_it_works: "Comment ça marche",
        services: "Services",
        opportunities: "Opportunités",
        about: "À propos",
        contact: "Contact",
        
        // Hero Section
        hero_title: "Explorez les Opportunités Mondiales 🌍",
        hero_subtitle: "Découvrez les pays où votre profil correspond le mieux pour étudier, travailler ou vous installer.",
        start_journey: "Commencez votre voyage maintenant",
        form_info: "Remplissez le formulaire et notre équipe vous contactera rapidement.",
        chat_whatsapp: "Discuter sur WhatsApp",
        
        // Success Stories
        success_stories: "Histoires de Réussite",
        success_subtitle: "Écoutez les personnes qui ont réalisé leurs rêves à l'étranger avec notre accompagnement.",
        testimonial_1: `"TO Abroad m'a aidé à naviguer dans le processus complexe de visa pour étudier en Allemagne. Leur accompagnement était précis et leur soutien continu tout au long de mon parcours."`,
        testimonial_2: `"Déménager en Suisse pour travailler semblait impossible jusqu'à ce que je me connecte avec TO Abroad. Ils ont fourni des options réalistes et un accompagnement étape par étape qui a rendu ma relocalisation fluide."`,
        testimonial_3: `"En tant que famille cherchant à nous installer, nous avions besoin d'un soutien complet. TO Abroad nous a non seulement aidés avec les visas mais nous a également connectés avec des ressources locales. Hautement recommandé !"`,
        location_1: "Étudiante à Berlin",
        location_2: "Ingénieur Logiciel à Zurich",
        location_3: "Installée en France",
        
        // How It Works
        how_it_works_title: "Commencez en 3 Étapes Simples",
        how_it_works_subtitle: "Partir à l'étranger ne doit pas être compliqué. Nous vous guidons étape par étape.",
        step1_title: "Soumettez le Formulaire en Ligne",
        step1_desc: "Parlez-nous de vos objectifs — travail, études ou formation à l'étranger.",
        step2_title: "Nous Trouvons des Opportunités",
        step2_desc: "Notre équipe vous connecte avec les meilleurs programmes et accompagnement pour vos besoins.",
        step3_title: "Commencez votre Voyage",
        step3_desc: "Terminez les exigences, sécurisez votre placement et déménagez vers votre rêve.",
        
        // Modal
        modal_title: "Réserver une Consultation",
        modal_desc: "Dites-nous ce que vous explorez et notre équipe vous contactera rapidement.",
        full_name: "Nom complet *",
        email_address: "Adresse email *",
        phone_label: "Téléphone / WhatsApp (optionnel)",
        country_label: "Pays",
        country_placeholder: "Exemple : Italie",
        topics_label: "De quoi aimeriez-vous parler ?",
        topic1: "Étudier à l'étranger",
        topic2: "Travail / Formation",
        topic3: "Visite",
        topic4: "Relocalisation",
        topic5: "Pas encore sûr",
        message_label: "Message",
        send_message: "Envoyer le message",
        
        // Common
        talk_expert: "Parler à un Expert"
    }
};

// Current language
let currentLang = 'en';

// Initialize everything
document.addEventListener('DOMContentLoaded', function() {
    // Initialize subtitle rotation
    initSubtitles();
    
    // Initialize country slider
    initCountrySlider();
    
    // Set up navigation
    setupNavigation();
    
    // Set up language switcher
    setupLanguageSwitcher();
    
    // Show home section by default
    showSection('home');
    
    // Set up form submission
    setupForm();
    
    // Set up footer navigation
    setupFooterNavigation();
});

// Toggle mobile menu
function toggleMenu() {
    const menu = document.getElementById('mobileMenu');
    if (menu.style.display === 'block') {
        menu.style.display = 'none';
    } else {
        menu.style.display = 'block';
    }
}

// Setup navigation
function setupNavigation() {
    // Desktop navigation
    const desktopLinks = document.querySelectorAll('.desktop-nav .nav-link, .mobile-scroll-nav .nav-link');
    desktopLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            showSection(sectionId);
            
            // Update active link
            desktopLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Close mobile menu if open
            document.getElementById('mobileMenu').style.display = 'none';
        });
    });
}

// Setup footer navigation
function setupFooterNavigation() {
    const footerLinks = document.querySelectorAll('.footer-links .nav-link');
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            showSection(sectionId);
            
            // Update active link in main nav
            document.querySelectorAll('.desktop-nav .nav-link, .mobile-scroll-nav .nav-link').forEach(l => {
                l.classList.remove('active');
            });
            document.querySelector(`.desktop-nav .nav-link[data-section="${sectionId}"]`)?.classList.add('active');
        });
    });
}

// Show specific section
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Setup language switcher
function setupLanguageSwitcher() {
    const langButtons = document.querySelectorAll('.lang-btn');
    
    langButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            switchLanguage(lang);
            
            // Update active button
            langButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Switch language
function switchLanguage(lang) {
    currentLang = lang;
    const langData = translations[lang];
    
    // Update all elements with data-translate attribute
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (langData[key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = langData[key];
            } else {
                element.textContent = langData[key];
            }
        }
    });
    
    // Update navigation items
    const navItems = {
        home: document.querySelectorAll('[data-section="home"]'),
        'how-it-works': document.querySelectorAll('[data-section="how-it-works"]'),
        services: document.querySelectorAll('[data-section="services"]'),
        opportunities: document.querySelectorAll('[data-section="opportunities"]'),
        about: document.querySelectorAll('[data-section="about"]'),
        contact: document.querySelectorAll('[data-section="contact"]')
    };
    
    for (const [key, elements] of Object.entries(navItems)) {
        elements.forEach(element => {
            if (langData[key]) {
                element.textContent = langData[key];
            }
        });
    }
    
    // Reinitialize subtitles for new language
    initSubtitles();
}

// Subtitle rotation
function initSubtitles() {
    const subtitles = {
        en: [
            "Study abroad made simple ✈️",
            "Work opportunities worldwide 💼",
            "Relocate with confidence 🌍",
            "Trusted guidance step by step ✅",
            "Your future starts today 🚀"
        ],
        fr: [
            "Étudier à l'étranger simplifié ✈️",
            "Opportunités de travail mondiales 💼",
            "Installez-vous en toute confiance 🌍",
            "Accompagnement de confiance étape par étape ✅",
            "Votre futur commence aujourd'hui 🚀"
        ]
    };

    const track = document.getElementById('subtitlesTrack');
    if (!track) return;
    
    // Clear existing content
    track.innerHTML = '';
    
    subtitles[currentLang].forEach((text, i) => {
        const line = document.createElement('div');
        line.className = 'subtitle-line';
        line.textContent = text;
        if (i === 0) line.classList.add('active');
        track.appendChild(line);
    });

    const lines = document.querySelectorAll('.subtitle-line');
    if (lines.length === 0) return;
    
    let current = 0;

    // Clear existing interval
    if (window.subtitleInterval) {
        clearInterval(window.subtitleInterval);
    }

    window.subtitleInterval = setInterval(() => {
        lines[current].classList.remove('active');
        current = (current + 1) % subtitles[currentLang].length;
        lines[current].classList.add('active');
    }, 3500);
}

// Country slider
function initCountrySlider() {
    const countries = [
        { name: "Italy", image: "https://m.media-amazon.com/images/I/41NotqJk87L._AC_UF894,1000_QL80_.jpg" },
        { name: "Germany", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG9KUhsTGBBoqQ7UQT0b4xRJ-5Td68nOi37g&s" },
        { name: "France", image: "https://thumbs.dreamstime.com/b/france-flag-texture-background-wave-silk-159396328.jpg" },
        { name: "Switzerland", image: "https://t3.ftcdn.net/jpg/01/88/35/18/360_F_188351842_K1myEKHTfThn9KNA4DiOfFPRTiZ6MEfX.jpg" },
        { name: "United Kingdom", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9AWMMkrIGvrBOo7egHV5hA-xRgaPFBInIdw&s" }
    ];

    const slideArea = document.getElementById('countrySlideArea');
    const dotsArea = document.getElementById('countryDots');

    if (!slideArea || !dotsArea) return;

    let index = 0;

    function renderSlide(i) {
        slideArea.innerHTML = `
            <div class="country-image">
                <img src="${countries[i].image}" alt="${countries[i].name}">
            </div>
            <h2 class="country-name">${countries[i].name}</h2>
        `;

        document.querySelectorAll('.dot').forEach(dot => dot.classList.remove('active'));
        const targetDot = document.querySelector(`.dot[data-i="${i}"]`);
        if (targetDot) {
            targetDot.classList.add('active');
        }
    }

    // Clear existing dots
    dotsArea.innerHTML = '';
    
    // Create dots
    countries.forEach((c, i) => {
        const dot = document.createElement('div');
        dot.className = 'dot';
        dot.dataset.i = i;
        if (i === 0) dot.classList.add('active');

        dot.addEventListener('click', () => {
            index = i;
            renderSlide(index);
        });

        dotsArea.appendChild(dot);
    });

    // Initial render
    renderSlide(0);

    // Clear existing interval
    if (window.countrySliderInterval) {
        clearInterval(window.countrySliderInterval);
    }

    // Auto slide
    window.countrySliderInterval = setInterval(() => {
        index = (index + 1) % countries.length;
        renderSlide(index);
    }, 3200);
}

// Setup form submission
function setupForm() {
    const form = document.getElementById('consultationForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Collect form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData.entries());
        
        // Here you would typically send the data to a server
        // For now, we'll show an alert and reset the form
        alert(currentLang === 'en' 
            ? 'Thank you for your submission! Our team will contact you shortly.' 
            : 'Merci pour votre soumission ! Notre équipe vous contactera sous peu.');
        
        // Reset form
        this.reset();
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('consultationModal'));
        if (modal) modal.hide();
        
        return false;
    });
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
    const mobileMenu = document.getElementById('mobileMenu');
    const hamburger = document.querySelector('.hamburger');
    
    if (mobileMenu && mobileMenu.style.display === 'block' && 
        hamburger && !mobileMenu.contains(event.target) && 
        !hamburger.contains(event.target)) {
        mobileMenu.style.display = 'none';
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Observe all service cards, opportunity cards, etc.
document.querySelectorAll('.service-card, .opportunity-card, .region-card, .different-point').forEach(el => {
    observer.observe(el);
});