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

// Form submission
async function submitForm(event) {
    event.preventDefault();

    const form = event.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    // Get checkbox values
    const topics = Array.from(
        form.querySelectorAll('input[name="topics"]:checked')
    ).map(checkbox => checkbox.value);

    const submission = {
        ...data,
        topics: topics,
        timestamp: new Date().toISOString(),
        lang: document.documentElement.lang
    };

    try {
        const response = await fetch(
            'https://marketing.cucina656.workers.dev/submit-form',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(submission)
            }
        );

        const result = await response.json();

        if (result.success) {
            alert('Thank you for your message! We will get back to you soon.');
            form.reset();

            const modal = bootstrap.Modal.getInstance(
                document.getElementById('consultationModal')
            );
            if (modal) modal.hide();
        } else {
            alert('Something went wrong. Please try again.');
        }
    } catch (error) {
        alert('Network error. Please try again.');
    }
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Load testimonials
async function loadTestimonials() {
    const container = document.getElementById('testimonialsContainer');
    if (!container) return;

    try {
        const response = await fetch(
            'https://marketing.cucina656.workers.dev/api/testimonials'
        );

        const result = await response.json();

        if (result.success && result.testimonials.length > 0) {
            displayTestimonials(result.testimonials);
        }

    } catch (error) {
        console.error('Error loading testimonials:', error);
    }
}

function displayTestimonials(testimonials) {
    const container = document.getElementById('testimonialsContainer');
    if (!container) return;

    container.innerHTML = testimonials.map(testimonial => `
        <div class="col-md-4 mb-4">
            <div class="testimonial-card">
                <div class="testimonial-text">
                    ${testimonial.text}
                </div>

                <div class="testimonial-author">
                    <img
                        src="${testimonial.image}"
                        alt="${testimonial.author}"
                        onerror="this.src='https://randomuser.me/api/portraits/lego/1.jpg';"
                    >

                    <div class="author-info">
                        <h4>${testimonial.author}</h4>
                        <p>${testimonial.role}</p>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', function () {
    // Load testimonials
    loadTestimonials();
    
    // Set active nav link based on scroll position
    function setActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                document.querySelectorAll('.desktop-nav a').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    // Listen for scroll events
    window.addEventListener('scroll', setActiveNavLink);
    
    // Set initial active link
    setActiveNavLink();
});