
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


const translations = {
    en: {
        
    },
    fr: {
        
    }
};


let currentLang = 'en';
let sliderIndex = 0;
let aboutSliderIndex = 0;
let testimonialsLoaded = false;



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
            mode: 'cors', 
            credentials: 'omit', 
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


function showNotification(message, type = 'success') {
   
    const existingNotification = document.getElementById('global-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    
    const notification = document.createElement('div');
    notification.id = 'global-notification';
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            ${message}
            <button class="notification-close">&times;</button>
        </div>
    `;
    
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
    
  
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
    
  
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });
}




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

function scrollCards(amount) {
    const container = document.getElementById('countryCards');
    if (container) {
        container.scrollBy({
            left: amount,
            behavior: 'smooth'
        });
    }
}


function toggleMenu() {
    const menu = document.getElementById('menu');
    if (menu.style.display === 'flex') {
        menu.style.display = 'none';
    } else {
        menu.style.display = 'flex';
    }
}


function showSection(sectionId) {
  
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    document.getElementById('menu').style.display = 'none';
    
    if (sectionId === 'home' && !testimonialsLoaded) {
        loadTestimonials();
    }
}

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
        
     
        if (!formData.fullName || !formData.email) {
            showNotification(translations[currentLang].form_required, 'error');
            return;
        }
        
        const submitBtn = form.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
      
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>${translations[currentLang].submitting}</span>`;
        
        
        const result = await submitConsultationForm(formData);
        
        if (result.success) {
            showNotification(translations[currentLang].success_submission, 'success');
            form.reset();
            closeModal();
        } else {
            showNotification(`${translations[currentLang].error_submission}: ${result.error || ''}`, 'error');
        }
        
       
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    });
}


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


document.addEventListener('DOMContentLoaded', function() {

    console.log('🚀 Initializing TO Abroad site...');
    
    
    initSlider();
    
 
    const menuLinks = document.querySelectorAll('.menu a, .footer-links a');
    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href')) return;
            e.preventDefault();
            const sectionId = this.getAttribute('onclick').match(/'([^']+)'/)[1];
            showSection(sectionId);
        });
    });
    
  
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            currentLang = lang;
            
          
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
    
  
    setupForm();
    setupWorkWithUsForm();
    
   
    loadTestimonials();
    
    const container = document.getElementById('countryCards');
    const progressBar = document.getElementById('scrollProgress');
    
    if (container && progressBar) {
        container.addEventListener('scroll', () => {
            const scrollPercentage = (container.scrollLeft / (container.scrollWidth - container.clientWidth)) * 100;
            progressBar.style.width = `${scrollPercentage}%`;
        });
    }
    

    document.querySelectorAll('.scroll-indicator').forEach(indicator => {
        indicator.addEventListener('click', function() {
            const direction = this.classList.contains('scroll-left') ? -1 : 1;
            scrollCards(direction * 200);
        });
    });
    
    
    window.openModal = function() {
        document.getElementById('modalOverlay').style.display = 'flex';
    };
    
    window.closeModal = function() {
        document.getElementById('modalOverlay').style.display = 'none';
    };
    
    
    document.getElementById('modalOverlay').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });
    
    console.log('✅ Site initialized successfully');
});

