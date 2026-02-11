/**
 * TO ABROAD - Fixed JavaScript
 * Connects frontend site with Worker backend
 */

// ============================================================================
// CONFIGURATION - FIXED!
// ============================================================================
const CONFIG = {
    // Worker API URL - CORRECT URL!
    WORKER_URL: 'https://marketing.cucina656.workers.dev',
    
    // Fallback URLs if Worker fails
    FALLBACK_ENABLED: true,
    
    // Timeout for API calls (10 seconds)
    API_TIMEOUT: 10000,
    
    // Debug mode
    DEBUG: true
};

// ============================================================================
// TRANSLATIONS (Keep your existing translations)
// ============================================================================
const translations = {
    en: {
        // ... keep ALL your existing English translations ...
    },
    fr: {
        // ... keep ALL your existing French translations ...
    }
};

// ============================================================================
// STATE MANAGEMENT
// ============================================================================
let currentLang = 'en';
let sliderIndex = 0;
let aboutSliderIndex = 0;
let testimonialsLoaded = false;

// ============================================================================
// UTILITY FUNCTIONS - FIXED!
// ============================================================================

// Enhanced fetch with timeout and error handling - FIXED WITH CORS!
async function apiFetch(endpoint, options = {}) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), CONFIG.API_TIMEOUT);
    
    try {
        const url = `${CONFIG.WORKER_URL}${endpoint}`;
        
        if (CONFIG.DEBUG) {
            console.log(`🌐 API Call: ${url}`, options);
        }
        
        const response = await fetch(url, {
            ...options,
            mode: 'cors',  // FIX: Add CORS mode
            credentials: 'omit',  // FIX: Don't send credentials
            signal: controller.signal,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                ...options.headers
            }
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        return await response.json();
        
    } catch (error) {
        clearTimeout(timeoutId);
        
        if (CONFIG.DEBUG) {
            console.error(`❌ API Error (${endpoint}):`, error);
        }
        
        if (CONFIG.FALLBACK_ENABLED) {
            return { success: false, error: error.message, fallback: true };
        }
        
        throw error;
    }
}

// Escape HTML to prevent XSS
function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>"']/g, c =>
        ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[c])
    );
}

// Show notification
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.getElementById('global-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.id = 'global-notification';
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            ${message}
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles if not already present
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 9999;
                animation: slideIn 0.3s ease-out;
            }
            .notification-content {
                background: ${type === 'success' ? '#10b981' : '#ef4444'};
                color: white;
                padding: 15px 20px;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                display: flex;
                align-items: center;
                justify-content: space-between;
                min-width: 300px;
            }
            .notification-close {
                background: none;
                border: none;
                color: white;
                font-size: 20px;
                cursor: pointer;
                margin-left: 15px;
            }
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(styles);
    }
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
    
    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });
}

// ============================================================================
// CORE SITE FUNCTIONALITY (Keep your existing functions)
// ============================================================================

// Initialize slider
function initSlider() {
    const slides = document.getElementById('slides');
    const dotsContainer = document.getElementById('sliderDots');
    
    if (!slides || !dotsContainer) return;
    
    const slideCount = slides.children.length;
    dotsContainer.innerHTML = '';
    
    for (let i = 0; i < slideCount; i++) {
        const dot = document.createElement('div');
        dot.className = 'slider-dot';
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }
    
    // Auto-slide every 4 seconds
    setInterval(() => {
        sliderIndex = (sliderIndex + 1) % slideCount;
        updateSlider();
    }, 4000);
}

function goToSlide(index) {
    const slides = document.getElementById('slides');
    const slideCount = slides.children.length;
    
    if (index >= slideCount) sliderIndex = 0;
    else if (index < 0) sliderIndex = slideCount - 1;
    else sliderIndex = index;
    
    updateSlider();
}

function updateSlider() {
    const slides = document.getElementById('slides');
    const dots = document.querySelectorAll('.slider-dot');
    
    if (slides) {
        slides.style.transform = `translateX(-${sliderIndex * 100}%)`;
    }
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === sliderIndex);
    });
}

// Country cards scrolling
function scrollCards(amount) {
    const container = document.getElementById('countryCards');
    if (container) {
        container.scrollBy({
            left: amount,
            behavior: 'smooth'
        });
    }
}

// Toggle mobile menu
function toggleMenu() {
    const menu = document.getElementById('menu');
    if (menu.style.display === 'flex') {
        menu.style.display = 'none';
    } else {
        menu.style.display = 'flex';
    }
}

// Show section
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // Close mobile menu
    document.getElementById('menu').style.display = 'none';
    
    // Load testimonials when viewing success stories
    if (sectionId === 'home' && !testimonialsLoaded) {
        loadTestimonials();
    }
}

// ============================================================================
// WORKER API INTEGRATION - FIXED!
// ============================================================================

// Load testimonials from Worker - FIXED!
async function loadTestimonials() {
    console.log('🔄 Loading testimonials from backend...');
    
    try {
        const data = await apiFetch('/api/testimonials');
        
        if (data.success && data.testimonials && data.testimonials.length > 0) {
            console.log('✅ Loaded', data.testimonials.length, 'testimonials');
            updateTestimonialsUI(data.testimonials);
            testimonialsLoaded = true;
        } else if (data.fallback) {
            console.log('⚠️ Using fallback testimonials');
            useHardcodedTestimonials();
        } else {
            console.log('⚠️ No testimonials data');
            useHardcodedTestimonials();
        }
    } catch (error) {
        console.error('❌ Failed to load testimonials:', error);
        useHardcodedTestimonials();
    }
}

// Update testimonials UI with data from Worker - COMPLETED!
function updateTestimonialsUI(testimonials) {
    const testimonialsGrid = document.querySelector('.testimonials-grid');
    if (!testimonialsGrid) {
        console.error('❌ Testimonials grid not found');
        return;
    }
    
    testimonialsGrid.innerHTML = testimonials.map(testimonial => `
        <div class="testimonial-card">
            <p class="testimonial-text">"${escapeHTML(testimonial.text)}"</p>
            <div class="testimonial-author">
                ${testimonial.image_url ? 
                    `<img src="${testimonial.image_url}" class="author-img" alt="${escapeHTML(testimonial.author)}">` : 
                    `<img src="https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'men' : 'women'}/${Math.floor(Math.random() * 100)}.jpg" class="author-img">`
                }
                <div>
                    <h4 class="author-name">${escapeHTML(testimonial.author)}</h4>
                    <p class="author-location">${escapeHTML(testimonial.role)}</p>
                </div>
            </div>
        </div>
    `).join('');
    
    console.log('✅ Updated testimonials UI');
}

// Fallback to hardcoded testimonials
function useHardcodedTestimonials() {
    const testimonialsGrid = document.querySelector('.testimonials-grid');
    if (!testimonialsGrid) return;
    
    testimonialsGrid.innerHTML = `
        <div class="testimonial-card">
            <p class="testimonial-text" data-translate="testimonial_1">${translations[currentLang].testimonial_1}</p>
            <div class="testimonial-author">
                <img src="https://randomuser.me/api/portraits/women/32.jpg" class="author-img">
                <div>
                    <h4 class="author-name">Marie K.</h4>
                    <p class="author-location" data-translate="location_1">${translations[currentLang].location_1}</p>
                </div>
            </div>
        </div>
        <div class="testimonial-card">
            <p class="testimonial-text" data-translate="testimonial_2">${translations[currentLang].testimonial_2}</p>
            <div class="testimonial-author">
                <img src="https://randomuser.me/api/portraits/men/54.jpg" class="author-img">
                <div>
                    <h4 class="author-name">David L.</h4>
                    <p class="author-location" data-translate="location_2">${translations[currentLang].location_2}</p>
                </div>
            </div>
        </div>
        <div class="testimonial-card">
            <p class="testimonial-text" data-translate="testimonial_3">${translations[currentLang].testimonial_3}</p>
            <div class="testimonial-author">
                <img src="https://randomuser.me/api/portraits/women/68.jpg" class="author-img">
                <div>
                    <h4 class="author-name">Sarah M.</h4>
                    <p class="author-location" data-translate="location_3">${translations[currentLang].location_3}</p>
                </div>
            </div>
        </div>
    `;
}

// Submit consultation form - FIXED!
async function submitConsultationForm(formData) {
    try {
        console.log('📤 Submitting consultation form:', formData);
        
        const response = await apiFetch('/submit-form', {
            method: 'POST',
            body: JSON.stringify({
                ...formData,
                formType: 'consultation'
            })
        });
        
        return response;
        
    } catch (error) {
        console.error('❌ Form submission error:', error);
        return { success: false, error: error.message };
    }
}

// Submit work with us form - FIXED!
async function submitWorkWithUsForm(formData) {
    try {
        console.log('📤 Submitting work with us form:', formData);
        
        const response = await apiFetch('/submit-form', {
            method: 'POST',
            body: JSON.stringify({
                ...formData,
                formType: 'work-with-us'
            })
        });
        
        return response;
        
    } catch (error) {
        console.error('❌ Form submission error:', error);
        return { success: false, error: error.message };
    }
}

// ============================================================================
// FORM SETUP - UPDATED!
// ============================================================================

// Setup consultation form
function setupForm() {
    const form = document.getElementById('consultationForm');
    if (!form) {
        console.log('❌ Consultation form not found');
        return;
    }
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        console.log('📝 Consultation form submitted');
        
        // Collect form data
        const formData = {
            fullName: form.fullName.value,
            email: form.email.value,
            phone: form.phone.value || '',
            country: form.country.value || '',
            topics: Array.from(form.querySelectorAll('input[name="topics"]:checked')).map(cb => cb.value),
            message: form.message.value || ''
        };
        
        // Basic validation
        if (!formData.fullName || !formData.email) {
            showNotification(translations[currentLang].form_required, 'error');
            return;
        }
        
        const submitBtn = form.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
        // Show loading
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>${translations[currentLang].submitting}</span>`;
        
        // Submit to backend
        const result = await submitConsultationForm(formData);
        
        if (result.success) {
            showNotification(translations[currentLang].success_submission, 'success');
            form.reset();
            closeModal();
        } else {
            showNotification(`${translations[currentLang].error_submission}: ${result.error || ''}`, 'error');
        }
        
        // Reset button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    });
}

// Setup work with us form
function setupWorkWithUsForm() {
    const form = document.getElementById('workWithUsForm');
    if (!form) {
        console.log('❌ Work with us form not found');
        return;
    }
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        console.log('📝 Work with us form submitted');
        
        const formData = {
            fullName: form.fullName.value,
            email: form.email.value,
            country: form.country.value,
            collaborationType: form.collaborationType.value,
            message: form.message.value
        };
        
        // Basic validation
        if (!formData.fullName || !formData.email) {
            showNotification(translations[currentLang].form_required, 'error');
            return;
        }
        
        const submitBtn = form.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>${translations[currentLang].submitting}</span>`;
        
        const result = await submitWorkWithUsForm(formData);
        
        if (result.success) {
            showNotification(translations[currentLang].success_submission, 'success');
            form.reset();
        } else {
            showNotification(`${translations[currentLang].error_submission}: ${result.error || ''}`, 'error');
        }
        
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    });
}

// ============================================================================
// INITIALIZATION - FIXED!
// ============================================================================

// Initialize when DOM loads
document.addEventListener('DOMContentLoaded', function() {

    console.log('🚀 Initializing TO Abroad site...');
    
    // Initialize core functionality
    initSlider();
    
    // Setup navigation
    const menuLinks = document.querySelectorAll('.menu a, .footer-links a');
    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href')) return;
            e.preventDefault();
            const sectionId = this.getAttribute('onclick').match(/'([^']+)'/)[1];
            showSection(sectionId);
        });
    });
    
    // Setup language switcher
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            currentLang = lang;
            
            // Update translations
            const langData = translations[currentLang];
            document.querySelectorAll('[data-translate]').forEach(element => {
                const key = element.getAttribute('data-translate');
                if (langData[key]) {
                    if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                        element.placeholder = langData[key];
                    } else {
                        element.innerHTML = langData[key];
                    }
                }
            });
            
            langButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Setup forms with API integration
    setupForm();
    setupWorkWithUsForm();
    
    // Load testimonials from API
    loadTestimonials();
    
    // Setup country cards scrolling
    const container = document.getElementById('countryCards');
    const progressBar = document.getElementById('scrollProgress');
    
    if (container && progressBar) {
        container.addEventListener('scroll', () => {
            const scrollPercentage = (container.scrollLeft / (container.scrollWidth - container.clientWidth)) * 100;
            progressBar.style.width = `${scrollPercentage}%`;
        });
    }
    
    // Setup scroll arrows
    document.querySelectorAll('.scroll-indicator').forEach(indicator => {
        indicator.addEventListener('click', function() {
            const direction = this.classList.contains('scroll-left') ? -1 : 1;
            scrollCards(direction * 200);
        });
    });
    
    // Modal functions
    window.openModal = function() {
        document.getElementById('modalOverlay').style.display = 'flex';
    };
    
    window.closeModal = function() {
        document.getElementById('modalOverlay').style.display = 'none';
    };
    
    // Close modal when clicking outside
    document.getElementById('modalOverlay').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });
    
    console.log('✅ Site initialized successfully');
});

// Fallback if DOMContentLoaded already fired
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

function init() {
    console.log('🚀 Initializing TO Abroad site...');
    
    // Call all initialization functions
    initSlider();
    setupForm();
    setupWorkWithUsForm();
    loadTestimonials();
    
    // Set up other event listeners...
}
