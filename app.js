// Navigation link helper
function getNavLink(item) {
  const pages = {
    'Home': '#home',
    'How It Works': '#how-it-works',
    'Services': '#services',
    'Opportunities': '#opportunities',
    'About': '#about',
    'Contact': '#contact',
    'Accueil': '#home',
    'Fonctionnement': '#how-it-works',
    'Services': '#services',
    'Opportunités': '#opportunities',
    'À Propos': '#about',
    'Contact': '#contact'
  };
  return pages[item] || '#';
}

// WhatsApp functions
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
Thank you. I look forward to your response.`;
  
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/3935099854?text=${encodedMessage}`;
  window.open(whatsappUrl, '_blank');
}

function openWhatsAppChannel() {
  window.open('https://whatsapp.com/channel/0000334577', '_blank');
}

// Form submission
async function submitForm(event) {
  event.preventDefault();
  
  const form = event.target;
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);
  
  // Get checkbox values
  const topics = Array.from(form.querySelectorAll('input[name="topics"]:checked'))
    .map(checkbox => checkbox.value);
  
  const submission = {
    ...data,
    topics: topics,
    timestamp: new Date().toISOString(),
    lang: document.documentElement.lang
  };
  
  try {
    const response = await fetch('https://https://marketing.cucina656.workers.dev//submit-form', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(submission)
    });
    
    const result = await response.json();
    
    if (result.success) {
      alert('Thank you for your message! We will get back to you soon.');
      form.reset();
      const modal = bootstrap.Modal.getInstance(document.getElementById('consultationModal'));
      if (modal) modal.hide();
    } else {
      alert('Something went wrong. Please try again.');
    }
  } catch (error) {
    alert('Network error. Please try again.');
  }
}

// ================= MOBILE MENU =================
function toggleMobileMenu() {
  const mobilePanel = document.getElementById('mobileNavPanel');
  const overlay = document.getElementById('mobileOverlay');
  const body = document.body;
  
  if (mobilePanel.classList.contains('active')) {
    closeMobileMenu();
  } else {
    mobilePanel.classList.add('active');
    overlay.classList.add('active');
    body.classList.add('menu-open');
  }
}

function closeMobileMenu() {
  const mobilePanel = document.getElementById('mobileNavPanel');
  const overlay = document.getElementById('mobileOverlay');
  const body = document.body;
  
  mobilePanel.classList.remove('active');
  overlay.classList.remove('active');
  body.classList.remove('menu-open');
}

// Close mobile menu when clicking outside on overlay
document.getElementById('mobileOverlay')?.addEventListener('click', closeMobileMenu);

// ================= SECTION MANAGEMENT =================
let currentSection = 'home';
const sections = ['home', 'how-it-works', 'services', 'opportunities', 'about', 'contact'];

function showSection(sectionId) {
  // Hide current section
  if (currentSection !== 'home') {
    const currentSectionElement = document.getElementById(currentSection + '-section');
    if (currentSectionElement) {
      currentSectionElement.style.display = 'none';
    }
  }
  
  // Hide main content sections
  if (sectionId !== 'home') {
    const mainContent = document.getElementById('mainContent');
    if (mainContent) {
      const sections = mainContent.querySelectorAll('.section');
      sections.forEach(s => s.style.display = 'none');
    }
  }
  
  // Show selected section
  if (sectionId === 'home') {
    // Show main content
    const mainContent = document.getElementById('mainContent');
    if (mainContent) {
      const sections = mainContent.querySelectorAll('.section');
      sections.forEach(s => s.style.display = 'block');
    }
    
    // Hide other sections
    sections.slice(1).forEach(s => {
      const sectionElement = document.getElementById(s + '-section');
      if (sectionElement) {
        sectionElement.style.display = 'none';
      }
    });
  } else {
    const sectionElement = document.getElementById(sectionId + '-section');
    if (sectionElement) {
      sectionElement.style.display = 'block';
      // Scroll to the section
      setTimeout(() => {
        sectionElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    }
  }
  
  // Update active nav links
  updateActiveNavLink(sectionId);
  
  // Update current section
  currentSection = sectionId;
  
  // Update URL hash without scrolling
  history.pushState(null, '', '#' + sectionId);
}

function updateActiveNavLink(sectionId) {
  // Update desktop nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-section') === sectionId) {
      link.classList.add('active');
    }
  });
  
  // Update mobile nav links
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-section') === sectionId) {
      link.classList.add('active');
    }
  });
}

// Handle initial hash
function handleInitialHash() {
  const hash = window.location.hash.substring(1);
  if (hash && sections.includes(hash)) {
    showSection(hash);
  } else {
    showSection('home');
  }
}

// Handle hash changes
window.addEventListener('hashchange', function() {
  const hash = window.location.hash.substring(1);
  if (hash && sections.includes(hash)) {
    showSection(hash);
  }
});

// Close mobile menu when clicking a link
document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    const sectionId = this.getAttribute('data-section');
    showSection(sectionId);
    closeMobileMenu();
  });
});

// Desktop nav link clicks
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const sectionId = this.getAttribute('data-section');
    showSection(sectionId);
  });
});

// ================= DYNAMIC SUBTITLE =================
const subtitleTimeline = [
  { text: "YOUR JOURNEY ABROAD STARTS HERE", start: 0, end: 4 },
  { text: "GLOBAL OPPORTUNITIES AWAIT", start: 4, end: 8 },
  { text: "STUDY, WORK, LIVE ABROAD", start: 8, end: 12 },
  { text: "TRUSTED GUIDANCE", start: 12, end: 16 }
];

function updateSubtitle() {
  const now = Date.now() / 1000 % 16; // 16-second cycle
  const subtitle = document.getElementById('dynamicSubtitle');
  if (!subtitle) return;
  
  for (const item of subtitleTimeline) {
    if (now >= item.start && now < item.end) {
      if (subtitle.textContent !== item.text) {
        subtitle.style.opacity = '0';
        setTimeout(() => {
          subtitle.textContent = item.text;
          subtitle.style.opacity = '1';
        }, 500);
      }
      return;
    }
  }
  
  // Fallback to first subtitle
  if (subtitle.textContent !== subtitleTimeline[0].text) {
    subtitle.style.opacity = '0';
    setTimeout(() => {
      subtitle.textContent = subtitleTimeline[0].text;
      subtitle.style.opacity = '1';
    }, 500);
  }
}

// ================= MARQUEE ANIMATION =================
function setupMarquee() {
  const track = document.getElementById('marqueeTrack');
  if (!track) return;
  
  const items = track.querySelectorAll('.dest-card');
  const itemWidth = 200 + 30; // width + gap
  
  // Duplicate items for seamless loop
  items.forEach(item => {
    const clone = item.cloneNode(true);
    track.appendChild(clone);
  });
  
  let position = 0;
  let isPaused = false;
  let pauseTimer = null;
  
  function animate() {
    if (!isPaused) {
      position -= 0.5; // Slower speed
      track.style.transform = `translateX(${position}px)`;
      
      // Reset position when scrolled halfway
      if (Math.abs(position) >= (items.length * itemWidth) / 2) {
        position = 0;
      }
    }
    
    requestAnimationFrame(animate);
  }
  
  // Pause every 2 seconds for 0.5 seconds
  function startPauseCycle() {
    if (pauseTimer) clearTimeout(pauseTimer);
    
    pauseTimer = setTimeout(() => {
      isPaused = true;
      setTimeout(() => {
        isPaused = false;
        startPauseCycle();
      }, 500); // Pause duration
    }, 2000); // Move duration
  }
  
  animate();
  startPauseCycle();
}

// ================= LOAD TESTIMONIALS =================
async function loadTestimonials() {
  const container = document.getElementById('testimonialsContainer');
  if (!container) return;

  try {
    const response = await fetch('https://marketing.cucina656.workers.dev//api/testimonials');
    const testimonials = await response.json();

    if (testimonials.length > 0) {
      displayTestimonials(testimonials);
    }
    // If no testimonials from DB, keep the default ones
  } catch (error) {
    console.error('Error loading testimonials:', error);
    // Keep default testimonials if fetch fails
  }
}

function displayTestimonials(testimonials) {
  const container = document.getElementById('testimonialsContainer');
  if (!container) return;

  container.innerHTML = testimonials.map(testimonial =>
    `<div class="col-md-4 mb-4">
        <div class="testimonial-card">
          <div class="testimonial-text">${testimonial.text}</div>
          <div class="testimonial-author">
            <img src="${testimonial.image}" alt="${testimonial.author}">
            <div class="author-info">
              <h4>${testimonial.author}</h4>
              <p>${testimonial.role}</p>
            </div>
          </div>
        </div>
      </div>`
  ).join('');
}

// ================= INITIALIZATION =================
document.addEventListener('DOMContentLoaded', function() {
  // Initialize subtitle animation
  updateSubtitle();
  setInterval(updateSubtitle, 1000);
  
  // Initialize marquee
  setupMarquee();
  
  // Load testimonials from database
  loadTestimonials();
  
  // Handle initial page state
  handleInitialHash();
  
  // Prevent mobile scrolling issues
  document.addEventListener('touchmove', function(e) {
    if (document.body.classList.contains('menu-open')) {
      e.preventDefault();
    }
  }, { passive: false });
});