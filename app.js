<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TO Abroad - Your Journey Abroad Starts Here</title>

    <!-- MODERN FONT -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

    <!-- FONT AWESOME -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

    <!-- BOOTSTRAP -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">

    <style>
        :root {
            --primary: #00aaff;
            --primary-dark: #0077cc;
            --dark: #000;
            --card: rgba(255,255,255,0.06);
            --border: rgba(255,255,255,0.12);
            --text: #fff;
            --muted: rgba(255,255,255,0.7);
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        /* ✅ Smooth Scroll FIX */
        html {
            scroll-behavior: smooth;
        }

        body {
            font-family: "Inter", sans-serif;
            background: black;
            color: var(--text);
        }

        a { text-decoration: none; }

        /* ================= NAVBAR ================= */
        header {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 999;
            background: rgba(0,0,0,0.9);
            backdrop-filter: blur(12px);
            border-bottom: 1px solid var(--border);
            padding: 14px 0;
        }

        .nav-container {
            max-width: 1300px;
            margin: auto;
            padding: 0 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .logo img {
            height: 55px;
            object-fit: contain;
        }

        .nav-right {
            display: flex;
            align-items: center;
            gap: 20px;
        }

        .language-switcher {
            display: flex;
            gap: 10px;
        }

        .lang-btn {
            background: transparent;
            border: 1px solid var(--border);
            color: var(--muted);
            padding: 6px 12px;
            border-radius: 8px;
            cursor: pointer;
            font-weight: 600;
            transition: 0.3s;
        }

        .lang-btn.active {
            background: var(--primary);
            color: black;
            border-color: var(--primary);
        }

        .desktop-nav {
            display: flex;
            gap: 25px;
        }

        .desktop-nav a {
            color: var(--muted);
            font-weight: 600;
            transition: 0.3s;
            cursor: pointer;
        }

        .desktop-nav a:hover,
        .desktop-nav a.active {
            color: var(--primary);
        }

        /* Hamburger */
        .hamburger {
            display: none;
            font-size: 1.8rem;
            color: white;
            cursor: pointer;
        }

        /* Mobile menu */
        .mobile-menu {
            position: fixed;
            top: 75px;
            left: 0;
            right: 0;
            background: rgba(0,0,0,0.96);
            padding: 18px;
            border-top: 1px solid var(--border);
            display: none;
            z-index: 999;
        }

        .mobile-scroll-nav {
            display: flex;
            gap: 18px;
            overflow-x: auto;
            padding-bottom: 10px;
        }

        .mobile-scroll-nav a {
            flex-shrink: 0;
            color: white;
            padding: 10px 18px;
            border-radius: 12px;
            border: 1px solid var(--border);
            background: rgba(255,255,255,0.05);
            font-weight: 600;
            transition: 0.3s;
            cursor: pointer;
        }

        .mobile-scroll-nav a:hover {
            background: var(--primary);
            color: black;
        }

        /* ================= HERO SECTION ================= */
        .hero {
            padding-top: 90px;
            min-height: 100vh;
            display: flex;
            gap: 40px;
            padding-left: 40px;
            padding-right: 40px;
            align-items: center;
        }

        .hero-left,
        .hero-right {
            flex: 1;
        }

        /* Video */
        .video-wrapper {
            border-radius: 22px;
            overflow: hidden;
            border: 1px solid var(--border);
            box-shadow: 0 0 35px rgba(0,170,255,0.25);
        }

        video {
            width: 100%;
            height: 480px;
            object-fit: cover;
        }

        /* Subtitles */
        .subtitles-box {
            margin-top: 18px;
            background: var(--card);
            border: 1px solid var(--border);
            border-radius: 16px;
            padding: 18px;
            text-align: center;
            min-height: 90px;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .subtitle-line {
            font-size: 1.2rem;
            font-weight: 700;
            color: var(--primary);
            opacity: 0;
            position: absolute;
            transition: 0.7s;
        }

        .subtitle-line.active {
            opacity: 1;
        }

        /* ================= RIGHT SIDE SLIDER ================= */
        .hero-right h1 {
            font-size: 2.8rem;
            font-weight: 900;
            margin-bottom: 20px;
            line-height: 1.2;
        }

        .hero-right p {
            color: var(--muted);
            margin-bottom: 30px;
            font-size: 1.1rem;
        }

        .slide-card {
            background: var(--card);
            border: 1px solid var(--border);
            border-radius: 22px;
            padding: 30px;
            text-align: center;
            box-shadow: 0 0 30px rgba(0,170,255,0.12);
        }

        .country-image {
            width: 210px;
            height: 210px;
            margin: auto;
            border-radius: 18px;
            overflow: hidden;
            border: 3px solid var(--primary);
        }

        .country-image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .country-name {
            margin-top: 18px;
            font-size: 2rem;
            font-weight: 800;
        }

        /* CTA Buttons */
        .cta-btn {
            margin-top: 20px;
            padding: 16px 34px;
            border-radius: 14px;
            font-weight: 700;
            font-size: 1.1rem;
            border: none;
            cursor: pointer;
            transition: 0.3s;
            display: inline-flex;
            align-items: center;
            gap: 10px;
        }

        .cta-primary {
            background: var(--primary);
            color: black;
            box-shadow: 0 0 20px rgba(0,170,255,0.35);
        }

        .cta-primary:hover {
            transform: translateY(-3px);
            background: white;
        }

        .cta-whatsapp {
            background: #25D366;
            color: white;
            margin-top: 14px;
        }

        .cta-whatsapp:hover {
            transform: translateY(-3px);
            background: #1da851;
        }

        /* Dots */
        .dots {
            margin-top: 18px;
            display: flex;
            justify-content: center;
            gap: 10px;
        }

        .dot {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: rgba(255,255,255,0.25);
            cursor: pointer;
        }

        .dot.active {
            background: var(--primary);
        }

        /* ================= CONTENT SECTIONS ================= */
        .content-section {
            display: none;
            min-height: 100vh;
            padding: 120px 40px 60px;
        }

        .content-section.active {
            display: block;
        }

        .section-title {
            font-size: 2.6rem;
            font-weight: 800;
            color: white;
            text-align: center;
            margin-bottom: 15px;
        }

        .section-subtitle {
            color: rgba(255,255,255,0.7);
            text-align: center;
            font-size: 1.05rem;
            max-width: 700px;
            margin: 0 auto 60px;
        }

        /* Success Stories */
        .success-stories {
            padding: 100px 20px;
            background: #060913;
        }

        .testimonials-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
            max-width: 1100px;
            margin: 0 auto;
        }

        .testimonial-card {
            background: rgba(255,255,255,0.05);
            border-radius: 20px;
            padding: 30px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.25);
        }

        .testimonial-text {
            color: rgba(255,255,255,0.75);
            font-size: 1rem;
            line-height: 1.6;
            margin-bottom: 25px;
        }

        .testimonial-author {
            display: flex;
            align-items: center;
            gap: 15px;
        }

        .author-img {
            width: 55px;
            height: 55px;
            border-radius: 50%;
            object-fit: cover;
        }

        .author-name {
            margin: 0;
            color: white;
            font-weight: 700;
        }

        .author-location {
            margin: 0;
            color: rgba(255,255,255,0.6);
            font-size: 0.9rem;
        }

        /* ================= FOOTER ================= */
        footer {
            background: rgba(0,0,0,0.9);
            border-top: 1px solid var(--border);
            padding: 60px 20px 30px;
            margin-top: auto;
        }

        .footer-container {
            max-width: 1300px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 40px;
        }

        .footer-section h4 {
            color: var(--primary);
            margin-bottom: 20px;
            font-size: 1.2rem;
        }

        .footer-links {
            list-style: none;
            padding: 0;
        }

        .footer-links li {
            margin-bottom: 12px;
        }

        .footer-links a {
            color: var(--muted);
            transition: 0.3s;
            cursor: pointer;
        }

        .footer-links a:hover {
            color: var(--primary);
            padding-left: 5px;
        }

        .contact-info {
            color: var(--muted);
            line-height: 1.8;
        }

        .copyright {
            text-align: center;
            margin-top: 50px;
            padding-top: 20px;
            border-top: 1px solid var(--border);
            color: var(--muted);
            font-size: 0.9rem;
        }

        /* ================= RESPONSIVE ================= */
        @media(max-width: 992px) {
            .hero {
                flex-direction: column;
                padding: 120px 20px 60px;
            }

            video {
                height: 340px;
            }

            .nav-right .desktop-nav {
                display: none;
            }

            .hamburger {
                display: block;
            }

            .content-section {
                padding: 120px 20px 60px;
            }
        }

        @media(min-width: 993px) {
            .mobile-menu {
                display: none !important;
            }
        }

        /* ✅ Modal Background Blur */
        .modal-content {
            background: #ffffff;
            border: none;
            box-shadow: 0 25px 60px rgba(0,0,0,0.25);
            font-family: "Inter", sans-serif;
        }

        /* ✅ Header Styling */
        .modal-header {
            padding: 20px 25px;
            border-bottom: none;
        }

        .modal-title {
            font-size: 1.3rem;
            font-weight: 700;
        }

        /* ✅ Body Padding */
        .modal-body {
            padding: 25px;
        }

        /* ✅ Labels */
        .form-label {
            font-weight: 600;
            font-size: 0.95rem;
            margin-bottom: 6px;
            color: #111827;
        }

        /* ✅ Inputs + Textarea */
        .form-control {
            border-radius: 14px;
            padding: 13px 15px;
            border: 1px solid #e5e7eb;
            font-size: 0.95rem;
            transition: 0.25s;
        }

        /* ✅ Input Focus Glow */
        .form-control:focus {
            border-color: #2563eb;
            box-shadow: 0 0 0 4px rgba(37,99,235,0.2);
        }

        /* ✅ Checkbox spacing */
        .form-check {
            margin-top: 8px;
        }

        .form-check-label {
            font-size: 0.95rem;
            color: #374151;
        }

        /* ✅ Button Modern Look */
        .btn-primary {
            border-radius: 14px;
            padding: 14px;
            font-size: 1rem;
            font-weight: 700;
            background: linear-gradient(90deg, #2563eb, #1d4ed8);
            border: none;
            transition: 0.3s ease;
        }

        /* ✅ Button Hover Effect */
        .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 12px 30px rgba(37,99,235,0.35);
        }

        /* ✅ Modal Animation Smooth */
        .modal.fade .modal-dialog {
            transform: scale(0.95);
            transition: all 0.25s ease;
        }

        .modal.show .modal-dialog {
            transform: scale(1);
        }
    </style>
</head>

<body>
    <!-- NAVBAR -->
    <header>
        <div class="nav-container">
            <div class="logo">
                <img src="https://pub-16a531955ffe4ee698e8cdf896c6b2e2.r2.dev/logo.jpg">
            </div>

            <div class="nav-right">
                <div class="language-switcher">
                    <button class="lang-btn active" data-lang="en">EN</button>
                    <button class="lang-btn" data-lang="fr">FR</button>
                </div>

                <nav class="desktop-nav">
                    <a href="#" class="nav-link active" data-section="home">Home</a>
                    <a href="#" class="nav-link" data-section="how-it-works">How It Works</a>
                    <a href="#" class="nav-link" data-section="services">Services</a>
                    <a href="#" class="nav-link" data-section="opportunities">Opportunities</a>
                    <a href="#" class="nav-link" data-section="about">About</a>
                    <a href="#" class="nav-link" data-section="contact">Contact</a>
                </nav>

                <div class="hamburger" onclick="toggleMenu()">
                    <i class="fas fa-bars"></i>
                </div>
            </div>
        </div>

        <!-- Mobile Menu -->
        <div class="mobile-menu" id="mobileMenu">
            <div class="mobile-scroll-nav">
                <a href="#" class="nav-link" data-section="home">Home</a>
                <a href="#" class="nav-link" data-section="how-it-works">How It Works</a>
                <a href="#" class="nav-link" data-section="services">Services</a>
                <a href="#" class="nav-link" data-section="opportunities">Opportunities</a>
                <a href="#" class="nav-link" data-section="about">About</a>
                <a href="#" class="nav-link" data-section="contact">Contact</a>
            </div>
        </div>
    </header>

    <!-- HOME SECTION -->
    <section id="home" class="content-section active">
        <div class="hero">
            <!-- LEFT VIDEO -->
            <div class="hero-left">
                <div class="video-wrapper">
                    <video autoplay muted loop playsinline>
                        <source src="https://pub-16a531955ffe4ee698e8cdf896c6b2e2.r2.dev/i%5B1%5D.mp4">
                    </video>
                </div>

                <div class="subtitles-box" id="subtitlesTrack"></div>
                
                <!-- WhatsApp CTA -->
                <a href="https://wa.me/393509985488?text=Hello%20TO%20Abroad,%20I%20want%20help%20to%20go%20abroad."
                   target="_blank"
                   class="cta-btn cta-whatsapp">
                    <i class="fab fa-whatsapp"></i> <span data-translate="chat_whatsapp">Chat on WhatsApp</span>
                </a>
            </div>

            <!-- RIGHT SLIDER -->
            <div class="hero-right">
                <h1 data-translate="hero_title">Explore Opportunities Worldwide 🌍</h1>
                <p data-translate="hero_subtitle">Discover countries where your profile fits best for study, work, or relocation.</p>

                <div class="slide-card">
                    <div id="countrySlideArea"></div>

                    <!-- Start Journey Button -->
                    <button class="cta-btn cta-primary" data-bs-toggle="modal" data-bs-target="#consultationModal">
                        🚀 <span data-translate="start_journey">Start Your Journey Now</span>
                    </button>

                    <p style="margin-top: 14px; font-size: 0.95rem; color: rgba(255,255,255,0.7);" data-translate="form_info">
                        Fill the form and our team will contact you quickly.
                    </p>

                    <div class="dots" id="countryDots"></div>
                </div>
            </div>
        </div>

        <!-- SUCCESS STORIES SECTION -->
        <div class="success-stories">
            <div style="max-width: 1100px; margin: auto; text-align: center;">
                <!-- Title -->
                <h2 class="section-title" data-translate="success_stories">Success Stories</h2>
                <p class="section-subtitle" data-translate="success_subtitle">
                    Hear from individuals who achieved their dreams abroad with our guidance.
                </p>

                <!-- Testimonials Grid -->
                <div class="testimonials-grid">
                    <!-- Testimonial 1 -->
                    <div class="testimonial-card">
                        <p class="testimonial-text" data-translate="testimonial_1">
                            "TO Abroad helped me navigate the complex visa process for studying in Germany.
                            Their guidance was precise and their support was continuous throughout my journey."
                        </p>
                        <div class="testimonial-author">
                            <img src="https://randomuser.me/api/portraits/women/32.jpg" class="author-img">
                            <div>
                                <h4 class="author-name">Marie K.</h4>
                                <p class="author-location" data-translate="location_1">Student in Berlin</p>
                            </div>
                        </div>
                    </div>

                    <!-- Testimonial 2 -->
                    <div class="testimonial-card">
                        <p class="testimonial-text" data-translate="testimonial_2">
                            "Moving to Switzerland for work seemed impossible until I connected with TO Abroad.
                            They provided realistic options and step-by-step guidance that made my relocation smooth."
                        </p>
                        <div class="testimonial-author">
                            <img src="https://randomuser.me/api/portraits/men/54.jpg" class="author-img">
                            <div>
                                <h4 class="author-name">David L.</h4>
                                <p class="author-location" data-translate="location_2">Software Engineer in Zurich</p>
                            </div>
                        </div>
                    </div>

                    <!-- Testimonial 3 -->
                    <div class="testimonial-card">
                        <p class="testimonial-text" data-translate="testimonial_3">
                            "As a family looking to relocate, we needed comprehensive support.
                            TO Abroad not only helped with visas but also connected us with local resources.
                            Highly recommended!"
                        </p>
                        <div class="testimonial-author">
                            <img src="https://randomuser.me/api/portraits/women/68.jpg" class="author-img">
                            <div>
                                <h4 class="author-name">Sarah M.</h4>
                                <p class="author-location" data-translate="location_3">Relocated to France</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- HOW IT WORKS SECTION -->
    <section id="how-it-works" class="content-section">
        <div style="max-width: 1100px; margin: auto; text-align: center; padding: 100px 20px;">
            <h2 class="section-title" data-translate="how_it_works_title">Get Started in 3 Simple Steps.</h2>
            <p class="section-subtitle" data-translate="how_it_works_subtitle">
                Moving abroad doesn't have to be confusing. We guide you step by step.
            </p>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 30px; margin-top: 60px;">
                <!-- Step 01 -->
                <div style="background: rgba(255,255,255,0.05); border-radius: 20px; padding: 25px; text-align: left; box-shadow: 0 10px 30px rgba(0,0,0,0.25);">
                    <img src="https://thetoabroad.com/images/new/submit.jpg" style="width: 100%; border-radius: 16px; margin-bottom: 20px;">
                    <h3 style="color: #2563eb; font-size: 1.4rem; font-weight: 800;">01</h3>
                    <h4 style="color: white; font-weight: 700;" data-translate="step1_title">Submit Online Form</h4>
                    <p style="color: rgba(255,255,255,0.7); margin-top: 10px;" data-translate="step1_desc">
                        Tell us about your goals — work, study, or training abroad.
                    </p>
                </div>

                <!-- Step 02 -->
                <div style="background: rgba(255,255,255,0.05); border-radius: 20px; padding: 25px; text-align: left; box-shadow: 0 10px 30px rgba(0,0,0,0.25);">
                    <img src="https://thetoabroad.com/images/new/opportunities.jpg" style="width: 100%; border-radius: 16px; margin-bottom: 20px;">
                    <h3 style="color: #2563eb; font-size: 1.4rem; font-weight: 800;">02</h3>
                    <h4 style="color: white; font-weight: 700;" data-translate="step2_title">We Match Opportunities</h4>
                    <p style="color: rgba(255,255,255,0.7); margin-top: 10px;" data-translate="step2_desc">
                        Our team connects you with the best programs and guidance for your needs.
                    </p>
                </div>

                <!-- Step 03 -->
                <div style="background: rgba(255,255,255,0.05); border-radius: 20px; padding: 25px; text-align: left; box-shadow: 0 10px 30px rgba(0,0,0,0.25);">
                    <img src="https://thetoabroad.com/images/new/jonurney.jpg" style="width: 100%; border-radius: 16px; margin-bottom: 20px;">
                    <h3 style="color: #2563eb; font-size: 1.4rem; font-weight: 800;">03</h3>
                    <h4 style="color: white; font-weight: 700;" data-translate="step3_title">Begin Your Journey</h4>
                    <p style="color: rgba(255,255,255,0.7); margin-top: 10px;" data-translate="step3_desc">
                        Complete requirements, secure your placement, and move to your dream.
                    </p>
                    <button class="cta-btn cta-primary" style="margin-top: 18px; width: 100%;" data-bs-toggle="modal" data-bs-target="#consultationModal">
                        🚀 <span data-translate="start_journey">Start Your Journey</span>
                    </button>
                </div>
            </div>
        </div>
    </section>

    <!-- SERVICES SECTION -->
    <section id="services" class="content-section">
        <div style="max-width: 1100px; margin: auto; padding: 100px 20px;">
            <h2 class="section-title" data-translate="services_title">Our Services</h2>
            <p class="section-subtitle" data-translate="services_subtitle">
                Moving abroad isn't about buying a service — it's about getting the right guidance at the right time.
                At TO Abroad, our support adapts to your goals, background, and destination. Whether you're just
                exploring or ready to move forward, we guide you with clarity and structure.
            </p>

            <h3 style="color: white; margin: 40px 0 20px; font-size: 1.8rem;" data-translate="what_we_support">What We Support You With</h3>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; margin-top: 40px;">
                <!-- Service cards would go here -->
                <div style="background: rgba(255,255,255,0.05); border-radius: 20px; padding: 25px;">
                    <div style="font-size: 2rem; margin-bottom: 15px;">📚</div>
                    <h4 style="color: white; margin-bottom: 10px;" data-translate="service1_title">Study Abroad Guidance</h4>
                    <p style="color: rgba(255,255,255,0.7);" data-translate="service1_desc">
                        Program and university direction, application guidance, document preparation,
                        English-taught pathways, and funding guidance where applicable.
                    </p>
                </div>
            </div>

            <div style="text-align: center; margin-top: 50px;">
                <a href="https://wa.me/39350998548?text=Hello%20TO%20Abroad,%20I%20need%20guidance%20on%20services"
                   target="_blank"
                   class="cta-btn cta-whatsapp">
                    <i class="fab fa-whatsapp"></i> <span data-translate="talk_expert">Talk to an Expert</span>
                </a>
            </div>
        </div>
    </section>

    <!-- OPPORTUNITIES SECTION -->
    <section id="opportunities" class="content-section">
        <div style="max-width: 1100px; margin: auto; padding: 100px 20px; text-align: center;">
            <h2 class="section-title" data-translate="opportunities_title">Pathways to Move, Explore, and Relocate</h2>
            <p class="section-subtitle" data-translate="opportunities_subtitle">
                Opportunity abroad isn't limited to one country or one method.
                There are many ways to move, explore, and position yourself internationally —
                and the right path depends on where you are now and what you're aiming for.
            </p>

            <div style="text-align: center; margin-top: 50px;">
                <a href="https://wa.me/39350998548?text=Hello%20TO%20Abroad,%20I%20want%20to%20explore%20opportunities"
                   target="_blank"
                   class="cta-btn cta-primary">
                    <i class="fab fa-whatsapp"></i> <span data-translate="talk_expert">Talk to an Expert</span>
                </a>
            </div>
        </div>
    </section>

    <!-- ABOUT SECTION -->
    <section id="about" class="content-section">
        <div style="max-width: 1100px; margin: auto; padding: 100px 20px; text-align: center;">
            <h2 class="section-title" data-translate="about_title">About</h2>
            
            <div class="video-wrapper" style="margin-bottom: 40px;">
                <video autoplay muted loop playsinline style="width: 100%; height: 400px; border-radius: 20px;">
                    <source src="https://pub-16a531955ffe4ee698e8cdf896c6b2e2.r2.dev/about.mp4" type="video/mp4">
                </video>
            </div>

            <div style="text-align: center; margin-top: 50px;">
                <a href="https://wa.me/39350998548?text=Hello%20TO%20Abroad,%20I'd%20like%20to%20learn%20more%20about%20you"
                   target="_blank"
                   class="cta-btn cta-primary">
                    <i class="fab fa-whatsapp"></i> <span data-translate="talk_expert">Talk to an Expert</span>
                </a>
            </div>
        </div>
    </section>

    <!-- CONTACT SECTION -->
    <section id="contact" class="content-section">
        <div style="max-width: 1100px; margin: auto; padding: 100px 20px; text-align: center;">
            <h2 class="section-title" data-translate="contact_title">Contact Us</h2>
            <p class="section-subtitle" data-translate="contact_subtitle">
                Ready to start your journey abroad? We're here to help you every step of the way.
            </p>

            <div style="max-width: 600px; margin: 50px auto; text-align: left;">
                <div style="background: rgba(255,255,255,0.05); padding: 30px; border-radius: 20px; margin-bottom: 30px;">
                    <h3 style="color: white; margin-bottom: 20px; font-size: 1.5rem;" data-translate="whatsapp_title">📱 WhatsApp — Fastest way to reach us</h3>
                    <a href="https://wa.me/39350998548" 
                       target="_blank"
                       class="cta-btn cta-whatsapp"
                       style="display: inline-flex; margin-top: 0;">
                        <i class="fab fa-whatsapp"></i> <span data-translate="message_us">Message Us</span>
                    </a>
                </div>

                <div style="background: rgba(255,255,255,0.05); padding: 30px; border-radius: 20px; margin-bottom: 30px;">
                    <h3 style="color: white; margin-bottom: 10px; font-size: 1.5rem;">📧 Email</h3>
                    <p style="color: rgba(255,255,255,0.7); font-size: 1.2rem;">
                        info@toabroad.com
                    </p>
                </div>

                <div style="background: rgba(255,255,255,0.05); padding: 30px; border-radius: 20px; margin-bottom: 30px;">
                    <h3 style="color: white; margin-bottom: 20px; font-size: 1.5rem;" data-translate="consultation_title">Consultation</h3>
                    <p style="color: rgba(255,255,255,0.7); margin-bottom: 20px;" data-translate="consultation_desc">
                        Book a personalized session to discuss your goals and create a tailored plan.
                    </p>
                    <button class="cta-btn cta-primary" 
                            data-bs-toggle="modal" 
                            data-bs-target="#consultationModal"
                            style="width: 100%;">
                        <span data-translate="book_now">Book Now / Start Your Journey</span>
                    </button>
                </div>
            </div>
        </div>
    </section>

    <!-- FOOTER -->
    <footer>
        <div class="footer-container">
            <!-- Quick Links -->
            <div class="footer-section">
                <h4 data-translate="quick_links">Quick Links</h4>
                <ul class="footer-links">
                    <li><a href="#" class="nav-link" data-section="home" data-translate="home_link">Home</a></li>
                    <li><a href="#" class="nav-link" data-section="how-it-works" data-translate="how_it_works_link">How It Works</a></li>
                    <li><a href="#" class="nav-link" data-section="services" data-translate="services_link">Services</a></li>
                    <li><a href="#" class="nav-link" data-section="opportunities" data-translate="opportunities_link">Opportunities</a></li>
                    <li><a href="#" class="nav-link" data-section="about" data-translate="about_link">About</a></li>
                    <li><a href="#" class="nav-link" data-section="contact" data-translate="contact_link">Contact</a></li>
                </ul>
            </div>

            <!-- Contact -->
            <div class="footer-section">
                <h4 data-translate="contact_footer">Contact</h4>
                <div class="contact-info">
                    <p><strong data-translate="whatsapp_label">WhatsApp:</strong> +39 350 998 54</p>
                    <p><strong data-translate="email_label">Email:</strong> info@oad.com</p>
                    <br>
                    <button class="cta-btn cta-primary" 
                            data-bs-toggle="modal" 
                            data-bs-target="#consultationModal"
                            style="padding: 12px 24px; font-size: 1rem;">
                        <span data-translate="book_consultation">Book a Consultation</span>
                    </button>
                </div>
            </div>

            <!-- Additional Info -->
            <div class="footer-section">
                <h4>TO Abroad</h4>
                <div class="contact-info">
                    <p data-translate="footer_desc">Your trusted partner for international mobility and opportunities.</p>
                    <br>
                    <p><strong data-translate="operating_hours">Operating Hours:</strong><br>
                    <span data-translate="weekdays">Mon-Fri: 9:00 AM - 6:00 PM CET</span><br>
                    <span data-translate="saturday">Sat: 10:00 AM - 2:00 PM CET</span></p>
                </div>
            </div>
        </div>

        <div class="copyright">
            © <span data-translate="copyright">Copyright Reserved by oad</span>
        </div>
    </footer>

    <!-- CONSULTATION FORM MODAL -->
    <div class="modal fade" id="consultationModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content" style="border-radius: 18px; overflow: hidden;">
                <div class="modal-header" style="background: #2563eb; color: white;">
                    <h5 class="modal-title" data-translate="modal_title">Book a Consultation</h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body" style="padding: 30px;">
                    <p style="color: #555; margin-bottom: 20px;" data-translate="modal_desc">
                        Tell us what you are exploring and our team will contact you quickly.
                    </p>
                    <form id="consultationForm" onsubmit="submitForm(event)">
                        <div class="mb-3">
                            <label class="form-label" data-translate="full_name">Full Name *</label>
                            <input type="text" class="form-control" name="fullName" required>
                        </div>
                        <div class="mb-3">
                            <label class="form-label" data-translate="email_address">Email Address *</label>
                            <input type="email" class="form-control" name="email" required>
                        </div>
                        <div class="mb-3">
                            <label class="form-label" data-translate="phone_label">Phone / WhatsApp (optional)</label>
                            <input type="text" class="form-control" name="phone">
                        </div>
                        <div class="mb-3">
                            <label class="form-label" data-translate="country_label">Country</label>
                            <input type="text" class="form-control" name="country" placeholder="Example: Italy" data-translate-placeholder="country_placeholder">
                        </div>
                        <div class="mb-3">
                            <label class="form-label" data-translate="topics_label">What would you like to talk about?</label>
                            <div class="form-check">
                                <input class="form-check-input" type="checkbox" name="topics" value="Study abroad">
                                <label class="form-check-label" data-translate="topic1">Study abroad</label>
                            </div>
                            <div class="form-check">
                                <input class="form-check-input" type="checkbox" name="topics" value="Work / Training">
                                <label class="form-check-label" data-translate="topic2">Work / Training</label>
                            </div>
                            <div class="form-check">
                                <input class="form-check-input" type="checkbox" name="topics" value="Visit">
                                <label class="form-check-label" data-translate="topic3">Visit</label>
                            </div>
                            <div class="form-check">
                                <input class="form-check-input" type="checkbox" name="topics" value="Relocation">
                                <label class="form-check-label" data-translate="topic4">Relocation</label>
                            </div>
                            <div class="form-check">
                                <input class="form-check-input" type="checkbox" name="topics" value="Not sure yet">
                                <label class="form-check-label" data-translate="topic5">Not sure yet</label>
                            </div>
                        </div>
                        <div class="mb-3">
                            <label class="form-label" data-translate="message_label">Message</label>
                            <textarea class="form-control" name="message" rows="3"></textarea>
                        </div>
                        <button type="submit" class="btn btn-primary w-100" style="padding: 14px; font-weight: 700;">
                            <span data-translate="send_message">Send Message</span>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>

    <!-- Scripts -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    <script src="app.js"></script>
</body>
</html>