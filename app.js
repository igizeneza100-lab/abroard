// Navigation Management
let currentSection = 'home-section';

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Initialize subtitle rotation
    initSubtitles();
    
    // Initialize country slider
    initCountrySlider();
    
    // Set up navigation
    setupNavigation();
    
    // Show home section by default
    showSection('home-section');
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        const mobileMenu = document.getElementById('mobileMenu');
        const hamburger = document.querySelector('.hamburger');
        
        if (mobileMenu.classList.contains('show') && 
            !mobileMenu.contains(event.target) && 
            !hamburger.contains(event.target)) {
            mobileMenu.classList.remove('show');
        }
    });
});

// Toggle mobile menu
function toggleMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('show');
}

// Navigation setup
function setupNavigation() {
    // Desktop navigation
    const desktopLinks = document.querySelectorAll('.desktop-nav .nav-link');
    desktopLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            showSection(sectionId);
            
            // Update active link
            desktopLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Close mobile menu if open
            document.getElementById('mobileMenu').classList.remove('show');
        });
    });
    
    // Mobile navigation
    const mobileLinks = document.querySelectorAll('.mobile-scroll-nav .nav-link');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            showSection(sectionId);
            
            // Update active link in both navs
            desktopLinks.forEach(l => l.classList.remove('active'));
            mobileLinks.forEach(l => l.classList.remove('active'));
            
            document.querySelector(`.desktop-nav .nav-link[data-section="${sectionId}"]`).classList.add('active');
            this.classList.add('active');
            
            // Close mobile menu
            document.getElementById('mobileMenu').classList.remove('show');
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
        currentSection = sectionId;
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Subtitle rotation
function initSubtitles() {
    const subtitles = [
        "Study abroad made simple ✈️",
        "Work opportunities worldwide 💼",
        "Relocate with confidence 🌍",
        "Trusted guidance step by step ✅",
        "Your future starts today 🚀"
    ];

    const track = document.getElementById('subtitlesTrack');
    
    // Clear existing content
    track.innerHTML = '';
    
    subtitles.forEach((text, i) => {
        const line = document.createElement('div');
        line.className = 'subtitle-line';
        line.textContent = text;
        if (i === 0) line.classList.add('active');
        track.appendChild(line);
    });

    const lines = document.querySelectorAll('.subtitle-line');
    let current = 0;

    setInterval(() => {
        lines[current].classList.remove('active');
        current = (current + 1) % subtitles.length;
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

    // Auto slide
    setInterval(() => {
        index = (index + 1) % countries.length;
        renderSlide(index);
    }, 3200);
}

// Form submission
function submitForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    // Collect form data
    const data = {
        fullName: formData.get('fullName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        country: formData.get('country'),
        topics: formData.getAll('topics'),
        message: formData.get('message')
    };
    
    // Here you would typically send the data to a server
    // For now, we'll show an alert and reset the form
    alert('Thank you for your submission! Our team will contact you shortly.');
    
    // Reset form
    form.reset();
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('consultationModal'));
    modal.hide();
    
    return false;
}

// WhatsApp function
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
        `https://wa.me/39350998548?text=${encodeURIComponent(message)}`,
        "_blank"
    );
}

// Auto-close mobile menu on resize to desktop
window.addEventListener('resize', function() {
    if (window.innerWidth > 992) {
        document.getElementById('mobileMenu').classList.remove('show');
    }
});