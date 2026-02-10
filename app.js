/**
 * TO ABROAD - Complete JavaScript
 * Connects frontend site with Worker backend
 */

// ============================================================================
// CONFIGURATION
// ============================================================================
const CONFIG = {
    // Worker API URL (Replace with your actual Worker URL)
    WORKER_URL: 'https://toabroad-api.workers.dev',
    
    // Fallback URLs if Worker fails
    FALLBACK_ENABLED: true,
    
    // Timeout for API calls (10 seconds)
    API_TIMEOUT: 10000,
    
    // Debug mode
    DEBUG: true
};

// ============================================================================
// TRANSLATIONS (Matching your site)
// ============================================================================
const translations = {
    en: {
        // Navigation
        home: "Home",
        how_it_works: "How It Works",
        services: "Services",
        opportunities: "Opportunities",
        about: "About",
        contact: "Contact",
        work_with_us: "Work with Us",
        
        // Hero Section
        dream_title: "Dreaming of Life Abroad?",
        dream_subtitle: "TO Abroad Helps You Study, Work, and Relocate Worldwide — With Confidence.",
        start_journey: "Start Your Journey Now",
        chat_whatsapp: "Chat on WhatsApp",
        
        // Slider
        slide1: "Study Abroad Opportunities",
        slide2: "Work & Training Programs",
        slide3: "Visa & Relocation Guidance",
        slide4: "Scholarship Guidance",
        
        // Country Cards
        countries_title: "Explore Our 13+ Destination Countries",
        scroll_hint: "Drag or use arrows to explore",
        country_germany: "Germany",
        germany_programs: "Tuition-free Universities",
        country_switzerland: "Switzerland",
        switzerland_programs: "Hospitality Excellence",
        country_france: "France",
        france_programs: "Affordable Education",
        country_italy: "Italy",
        italy_programs: "Art & Design Schools",
        country_netherlands: "Netherlands",
        netherlands_programs: "English-Taught Programs",
        country_spain: "Spain",
        spain_programs: "Language & Culture",
        country_uk: "United Kingdom",
        uk_programs: "Global Universities",
        country_canada: "Canada",
        canada_programs: "PR Pathways",
        country_usa: "USA",
        usa_programs: "Top Universities Worldwide",
        country_denmark: "Denmark",
        denmark_programs: "English-Friendly Programs",
        country_russia: "Russia",
        russia_programs: "Affordable STEM Programs",
        country_finland: "Finland",
        finland_programs: "World-Class Education",
        country_poland: "Poland",
        poland_programs: "Growing EU Hub",
        
        // Stats
        stat_universities: "Univ",
        stat_postgrad: "Post-Grad",
        stat_salary: "Salary",
        stat_placement: "Placement",
        stat_tuition: "Tuition/Year",
        stat_work: "Work Visa",
        stat_programs: "Programs",
        stat_courses: "Courses",
        stat_search: "Job Search",
        stat_cert: "Certified",
        stat_ranking: "Ranking",
        stat_graduate: "Graduate",
        stat_months: "Months",
        stat_approval: "Approval",
        stat_access: "Access",
        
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
        
        // Services
        services_title: "Our Services",
        services_intro: "Moving abroad is not about buying a service — it's about getting the right guidance at the right time.<br><br>At TO Abroad, our support adapts to your goal, your background, and your destination. Some people need full guidance from start to arrival.",
        support_adapts: "Support That Adapts to You",
        support_adapts_desc: "You may need one service or several.<br>You may join the journey at different stages.<br>Our role is to guide you through what applies to your situation — clearly, calmly, and professionally.",
        who_we_support: "Who We Support",
        services_cta_title: "Not Sure Which Support You Need?",
        services_cta_desc: "That's completely normal.<br>Let's talk about your goal and identify the most suitable next steps together.",
        talk_expert: "Talk to an Expert",
        book_consultation: "Book a Consultation",
        
        // Opportunities
        opportunities_title: "Opportunities Abroad",
        opportunities_subtitle: "Moving abroad is not one single path.<br>People relocate through study, training, exposure programs, visits, and structured opportunities — depending on their goal, profile, and timing.",
        explore_options: "Explore Your Options",
        opportunity_intro_title: "Opportunity Is Not One Thing",
        opportunity_intro_text: "Opportunity abroad does not only mean studying or working.<br>It can mean:",
        opportunity_intro_li1: "relocating through education",
        opportunity_intro_li2: "exploring through short-term programs or visits",
        opportunity_intro_li3: "gaining exposure through training or fellowships",
        opportunity_intro_li4: "positioning yourself for long-term opportunities",
        opportunity_intro_closing: "The right path depends on where you are now and what you are aiming for.",
        types_opportunities: "Types of Opportunities",
        type1_title: "Education-Based Pathways",
        type1_desc: "Academic programs that allow relocation through structured learning, often opening doors to long-term stay and experience.",
        type2_title: "Training & Exposure Pathways",
        type2_desc: "Programs focused on skills, professional exposure, or hands-on learning, sometimes used as a stepping stone to relocation.",
        type3_title: "Visit & Short-Term Pathways",
        type3_desc: "Opportunities that allow individuals to enter a country for exploration, orientation, or short programs before making long-term decisions.",
        type4_title: "Funded & Supported Pathways",
        type4_desc: "Some opportunities include funding or financial support connected to education, training, or institutional programs.",
        regions_title: "Regions Where Opportunities Commonly Exist",
        region1_title: "Europe",
        region1_desc: "Structured systems supporting education, training, visits, and long-term relocation pathways.",
        region2_title: "Asia",
        region2_desc: "Academic, training, and institution-supported opportunities offering exposure and mobility options.",
        region3_title: "Middle East",
        region3_desc: "Visit, work-related, and exposure-based opportunities in selected sectors and environments.",
        region4_title: "Africa",
        region4_desc: "Regional programs, fellowships, training, and mobility opportunities across selected countries.",
        region5_title: "North America",
        region5_desc: "Some pathways may exist depending on profile and timing, though access is more limited and selective.",
        preparation_title: "Opportunity Favors the Prepared",
        preparation_intro: "Opportunities rarely appear fully formed.<br>They are accessed through preparation, clarity, and correct positioning.",
        we_guide_title: "We guide and support:",
        guide1: "understanding which pathway fits your goal",
        guide2: "preparing documents and profiles",
        guide3: "planning the right sequence of steps",
        guide4: "avoiding common mistakes",
        preparation_applies: "This applies whether you aim to: <strong>study, visit, train, or relocate long-term</strong>",
        get_guidance: "Get Guidance",
        our_role_title: "We Don't Push One Route",
        our_role_desc: "We don't push everyone toward the same destination or method.<br>Our role is to:",
        role1: "Listen to Your Goal",
        role1_desc: "Understand your unique situation and aspirations",
        role2: "Explain Available Pathways",
        role2_desc: "Present clear options with their requirements and possibilities",
        role3: "Help You Choose Wisely",
        role3_desc: "Guide you toward the most suitable path for your profile",
        role4: "Guide Preparation Step by Step",
        role4_desc: "Support you through each stage of the process",
        final_cta_title: "Not Sure Which Path Fits You?",
        final_cta_desc: "You don't need to have everything figured out, TOabroad is here for you<br>Start with a conversation.",
        talk_to_us: "Talk to Us",
        
        // About
        about_title: "About TO Abroad",
        different_title: "What Makes TO Abroad Different",
        different_text: "Choosing TO Abroad means partnering with a team that truly understands your dreams and guides you every step of the way. We combine experience, transparency, and real global connections to help you achieve your goal of working, studying, or settling abroad with confidence.",
        different1: "Personalized Guidance",
        different1_desc: "No rigid packages, only customized support that adapts to your unique situation.",
        different2: "Global Network",
        different2_desc: "Access to opportunities across multiple countries through our established connections.",
        different3: "End-to-End Support",
        different3_desc: "From initial consultation to arrival and settlement, we're with you at every step.",
        
        // Contact
        contact_title: "Contact Us",
        contact_intro: "If you have questions about moving abroad, preparation, or next steps, you're welcome to reach out.<br>We believe conversations should be clear, calm, and helpful.",
        primary_contact: "Primary Contact — Online",
        primary_contact_desc: "Fill out our contact form and we'll get back to you within 24 hours with personalized guidance.",
        contact_form: "📝 Contact Form",
        quick_contact: "Quick Contact — WhatsApp",
        quick_contact_desc: "Prefer WhatsApp? You can reach us directly on WhatsApp for quick questions or initial guidance.",
        message_whatsapp: "Message on WhatsApp",
        
        // Footer
        navigation: "Navigation",
        get_in_touch: "Get In Touch",
        hours: "Mon-Fri: 9:00 AM - 6:00 PM CET",
        copyright: "© 2026 TO Abroad. All rights reserved.",
        footer_disclaimer: "Your journey abroad starts with the right guidance.",
        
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
        
        // Work with Us Form
        work_with_us_title: "Work With Us",
        work_with_us_intro: "We collaborate with individuals and organizations who value clear guidance and ethical international mobility support.",
        work_with_us_subtitle: "If you're interested in working together, share your idea below.",
        country_location: "Country / Location",
        type_of_collaboration: "Type of Collaboration",
        message_proposal: "Message / Proposal",
        work_form_note: "We review collaboration inquiries carefully and will respond if there is a potential fit.",
        
        // API Messages
        submitting: "Submitting...",
        success_submission: "Thank you! Your submission has been received.",
        error_submission: "Error submitting. Please try again.",
        loading_testimonials: "Loading success stories...",
        no_testimonials: "No testimonials available yet.",
        network_error: "Network error. Please try again.",
        form_required: "Please fill in all required fields."
    },
    
    fr: {
        // Navigation
        home: "Accueil",
        how_it_works: "Comment ça marche",
        services: "Services",
        opportunities: "Opportunités",
        about: "À propos",
        contact: "Contact",
        work_with_us: "Travailler avec nous",
        
        // Hero Section
        dream_title: "Vous rêvez de vivre à l'étranger ?",
        dream_subtitle: "TO Abroad vous aide à étudier, travailler et vous installer dans le monde entier — en toute confiance.",
        start_journey: "Commencez votre voyage maintenant",
        chat_whatsapp: "Discuter sur WhatsApp",
        
        // Slider
        slide1: "Opportunités d'études à l'étranger",
        slide2: "Programmes de travail et formation",
        slide3: "Conseils Visa & Relocalisation",
        slide4: "Conseils en Bourses",
        
        // Country Cards
        countries_title: "Explorez nos 13+ pays de destination",
        scroll_hint: "Faites glisser ou utilisez les flèches pour explorer",
        country_germany: "Allemagne",
        germany_programs: "Universités sans frais de scolarité",
        country_switzerland: "Suisse",
        switzerland_programs: "Excellence en Hôtellerie",
        country_france: "France",
        france_programs: "Éducation abordable",
        country_italy: "Italie",
        italy_programs: "Écoles d'art et de design",
        country_netherlands: "Pays-Bas",
        netherlands_programs: "Programmes enseignés en anglais",
        country_spain: "Espagne",
        spain_programs: "Langue et culture",
        country_uk: "Royaume-Uni",
        uk_programs: "Universités mondiales",
        country_canada: "Canada",
        canada_programs: "Voies de résidence permanente",
        country_usa: "États-Unis",
        usa_programs: "Meilleures universités mondiales",
        country_denmark: "Danemark",
        denmark_programs: "Programmes anglophones",
        country_russia: "Russie",
        russia_programs: "Programmes STEM abordables",
        country_finland: "Finlande",
        finland_programs: "Éducation de classe mondiale",
        country_poland: "Pologne",
        poland_programs: "Pôle européen en croissance",
        
        // Stats
        stat_universities: "Univ",
        stat_postgrad: "Post-Grad",
        stat_salary: "Salaire",
        stat_placement: "Placement",
        stat_tuition: "Frais scolarité",
        stat_work: "Visa travail",
        stat_programs: "Programmes",
        stat_courses: "Cours",
        stat_search: "Recherche emploi",
        stat_cert: "Certifié",
        stat_ranking: "Classement",
        stat_graduate: "Diplômé",
        stat_months: "Mois",
        stat_approval: "Approbation",
        stat_access: "Accès",
        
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
        
        // Services
        services_title: "Nos Services",
        services_intro: "Partir à l'étranger ne consiste pas à acheter un service — il s'agit d'obtenir le bon accompagnement au bon moment.<br><br>Chez TO Abroad, notre soutien s'adapte à votre objectif, votre parcours et votre destination. Certaines personnes ont besoin d'un accompagnement complet du début à l'arrivée.",
        support_adapts: "Un Soutien Qui S'adapte à Vous",
        support_adapts_desc: "Vous pourriez avoir besoin d'un service ou de plusieurs.<br>Vous pourriez rejoindre le parcours à différentes étapes.<br>Notre rôle est de vous guider à travers ce qui s'applique à votre situation — clairement, calmement et professionnellement.",
        who_we_support: "Qui Nous Soutenons",
        services_cta_title: "Vous n'êtes pas sûr du soutien dont vous avez besoin ?",
        services_cta_desc: "C'est tout à fait normal.<br>Parlons de votre objectif et identifions ensemble les prochaines étapes les plus appropriées.",
        talk_expert: "Parler à un Expert",
        book_consultation: "Réserver une Consultation",
        
        // Opportunities
        opportunities_title: "Opportunités à l'Étranger",
        opportunities_subtitle: "Déménager à l'étranger n'est pas un chemin unique.<br>Les gens se relocalisent par des études, des formations, des programmes d'exposition, des visites et des opportunités structurées — en fonction de leur objectif, profil et calendrier.",
        explore_options: "Explorer vos options",
        opportunity_intro_title: "L'opportunité n'est pas une seule chose",
        opportunity_intro_text: "Une opportunité à l'étranger ne signifie pas seulement étudier ou travailler.<br>Cela peut signifier :",
        opportunity_intro_li1: "se relocaliser par l'éducation",
        opportunity_intro_li2: "explorer via des programmes ou visites de courte durée",
        opportunity_intro_li3: "acquérir de l'expérience par la formation ou les bourses",
        opportunity_intro_li4: "se positionner pour des opportunités à long terme",
        opportunity_intro_closing: "Le bon chemin dépend de là où vous êtes maintenant et de ce que vous visez.",
        types_opportunities: "Types d'opportunités",
        type1_title: "Parcours basés sur l'éducation",
        type1_desc: "Programmes académiques permettant une relocalisation par un apprentissage structuré, ouvrant souvent la porte à un séjour et une expérience à long terme.",
        type2_title: "Parcours de formation et d'exposition",
        type2_desc: "Programmes axés sur les compétences, l'exposition professionnelle ou l'apprentissage pratique, parfois utilisés comme tremplin vers la relocalisation.",
        type3_title: "Parcours de visite et court terme",
        type3_desc: "Opportunités permettant aux individus d'entrer dans un pays pour l'exploration, l'orientation ou des programmes courts avant de prendre des décisions à long terme.",
        type4_title: "Parcours financés et soutenus",
        type4_desc: "Certaines opportunités incluent un financement ou un soutien financier lié à l'éducation, la formation ou des programmes institutionnels.",
        regions_title: "Régions où les opportunités existent couramment",
        region1_title: "Europe",
        region1_desc: "Systèmes structurés soutenant l'éducation, la formation, les visites et les voies de relocalisation à long terme.",
        region2_title: "Asie",
        region2_desc: "Opportunités académiques, de formation et soutenues par des institutions offrant des options d'exposition et de mobilité.",
        region3_title: "Moyen-Orient",
        region3_desc: "Opportunités de visite, liées au travail et basées sur l'exposition dans des secteurs et environnements sélectionnés.",
        region4_title: "Afrique",
        region4_desc: "Programmes régionaux, bourses, formation et opportunités de mobilité dans certains pays.",
        region5_title: "Amérique du Nord",
        region5_desc: "Certaines voies peuvent exister selon le profil et le calendrier, bien que l'accès soit plus limité et sélectif.",
        preparation_title: "L'opportunité favorise les préparés",
        preparation_intro: "Les opportunités apparaissent rarement pleinement formées.<br>Elles sont accessibles par la préparation, la clarté et le positionnement correct.",
        we_guide_title: "Nous guidons et soutenons :",
        guide1: "comprendre quelle voie correspond à votre objectif",
        guide2: "préparer les documents et profils",
        guide3: "planifier la bonne séquence d'étapes",
        guide4: "éviter les erreurs courantes",
        preparation_applies: "Cela s'applique que vous visiez à : <strong>étudier, visiter, vous former ou vous installer à long terme</strong>",
        get_guidance: "Obtenir des conseils",
        our_role_title: "Nous ne poussons pas une seule voie",
        our_role_desc: "Nous ne poussons pas tout le monde vers la même destination ou méthode.<br>Notre rôle est de :",
        role1: "Écouter votre objectif",
        role1_desc: "Comprendre votre situation unique et vos aspirations",
        role2: "Expliquer les voies disponibles",
        role2_desc: "Présenter des options claires avec leurs exigences et possibilités",
        role3: "Vous aider à choisir judicieusement",
        role3_desc: "Vous guider vers le chemin le plus adapté à votre profil",
        role4: "Guider la préparation étape par étape",
        role4_desc: "Vous accompagner à chaque étape du processus",
        final_cta_title: "Vous ne savez pas quelle voie vous convient ?",
        final_cta_desc: "Vous n'avez pas besoin de tout comprendre, TOabroad est là pour vous<br>Commencez par une conversation.",
        talk_to_us: "Parlez-nous",
        
        // About
        about_title: "À propos de TO Abroad",
        different_title: "Ce qui rend TO Abroad différent",
        different_text: "Choisir TO Abroad signifie s'associer à une équipe qui comprend vraiment vos rêves et vous guide à chaque étape. Nous combinons expérience, transparence et véritables connexions mondiales pour vous aider à atteindre votre objectif de travailler, étudier ou vous installer à l'étranger avec confiance.",
        different1: "Conseils Personnalisés",
        different1_desc: "Pas de forfaits rigides, seulement un soutien personnalisé qui s'adapte à votre situation unique.",
        different2: "Réseau Mondial",
        different2_desc: "Accès à des opportunités dans plusieurs pays grâce à nos connexions établies.",
        different3: "Soutien de Bout en Bout",
        different3_desc: "De la consultation initiale à l'arrivée et à l'installation, nous sommes avec vous à chaque étape.",
        
        // Contact
        contact_title: "Contactez-nous",
        contact_intro: "Si vous avez des questions sur le déménagement à l'étranger, la préparation ou les prochaines étapes, vous êtes invités à nous contacter.<br>Nous croyons que les conversations doivent être claires, calmes et utiles.",
        primary_contact: "Contact Principal — En ligne",
        primary_contact_desc: "Remplissez notre formulaire de contact et nous vous répondrons dans les 24 heures avec un accompagnement personnalisé.",
        contact_form: "📝 Formulaire de Contact",
        quick_contact: "Contact Rapide — WhatsApp",
        quick_contact_desc: "Vous préférez WhatsApp ? Vous pouvez nous joindre directement sur WhatsApp pour des questions rapides ou un premier accompagnement.",
        message_whatsapp: "Message sur WhatsApp",
        
        // Footer
        navigation: "Navigation",
        get_in_touch: "Contactez-nous",
        hours: "Lun-Ven: 9h00 - 18h00 CET",
        copyright: "© 2026 TO Abroad. Tous droits réservés.",
        footer_disclaimer: "Votre voyage à l'étranger commence avec le bon accompagnement.",
        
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
        
        // Work with Us Form
        work_with_us_title: "Travailler avec nous",
        work_with_us_intro: "Nous collaborons avec des particuliers et des organisations qui valorisent un accompagnement clair et un soutien éthique à la mobilité internationale.",
        work_with_us_subtitle: "Si vous êtes intéressé par une collaboration, partagez votre idée ci-dessous.",
        country_location: "Pays / Localisation",
        type_of_collaboration: "Type de collaboration",
        message_proposal: "Message / Proposition",
        work_form_note: "Nous examinons attentivement les demandes de collaboration et répondrons en cas de compatibilité potentielle.",
        
        // API Messages
        submitting: "Envoi en cours...",
        success_submission: "Merci ! Votre soumission a été reçue.",
        error_submission: "Erreur d'envoi. Veuillez réessayer.",
        loading_testimonials: "Chargement des témoignages...",
        no_testimonials: "Aucun témoignage disponible pour le moment.",
        network_error: "Erreur réseau. Veuillez réessayer.",
        form_required: "Veuillez remplir tous les champs obligatoires."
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
// UTILITY FUNCTIONS
// ============================================================================

// Enhanced fetch with timeout and error handling
async function apiFetch(endpoint, options = {}) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), CONFIG.API_TIMEOUT);
    
    try {
        const url = `${CONFIG.WORKER_URL}${endpoint}`;
        
        const response = await fetch(url, {
            ...options,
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
            console.error(`API Error (${endpoint}):`, error);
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
// CORE SITE FUNCTIONALITY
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
// WORKER API INTEGRATION
// ============================================================================

// Load testimonials from Worker
async function loadTestimonials() {
    try {
        const data = await apiFetch('/api/testimonials');
        
        if (data.success && data.testimonials && data.testimonials.length > 0) {
            updateTestimonialsUI(data.testimonials);
            testimonialsLoaded = true;
        } else if (data.fallback) {
            // Use hardcoded testimonials as fallback
            useHardcodedTestimonials();
        }
    } catch (error) {
        console.error('Failed to load testimonials:', error);
        useHardcodedTestimonials();
    }
}

// Update testimonials UI with data from Worker
function updateTestimonialsUI(testimonials) {
    const testimonialsGrid = document.querySelector('.testimonials-grid');
    if (!testimonialsGrid) return;
    
    testimonialsGrid.innerHTML = testimonials.map(testim
