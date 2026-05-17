  // ---- PAGE ROUTING ----
    function showPage(name) {
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      document.getElementById('page-' + name).classList.add('active');
      document.querySelectorAll('[data-page="' + name + '"]').forEach(l => l.classList.add('active'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(initAnimations, 100);
    }

    // ---- NAVBAR ----
    window.addEventListener('scroll', () => {
      document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
    });

    // ---- HAMBURGER ----
    function toggleMenu() {
      document.getElementById('hamburger').classList.toggle('open');
      document.getElementById('mobileMenu').classList.toggle('open');
    }

    // ---- HERO SLIDESHOW ----
    let slideIdx = 0;
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    function goToSlide(i) {
      slides[slideIdx].classList.remove('active');
      dots[slideIdx].classList.remove('active');
      slideIdx = i;
      slides[slideIdx].classList.add('active');
      dots[slideIdx].classList.add('active');
    }
    setInterval(() => goToSlide((slideIdx + 1) % slides.length), 4500);

    // ---- TESTIMONIALS CAROUSEL ----
    let tIdx = 0;
    const tList = document.getElementById('testimonialsList');
    function slideTestimonial(dir) {
      const cards = tList.querySelectorAll('.testimonial-card');
      const visible = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
      const max = cards.length - visible;
      tIdx = Math.max(0, Math.min(tIdx + dir, max));
      tList.style.transform = `translateX(-${tIdx * (360 + 24)}px)`;
    }

    // ---- PRICING TOGGLE ----
    function switchPricing(type) {
      document.querySelectorAll('.pricing-plans').forEach(p => p.classList.remove('active'));
      document.querySelectorAll('.p-tab').forEach(t => t.classList.remove('active'));
      document.getElementById('plans-' + type).classList.add('active');
      event.target.classList.add('active');
    }

    // ---- GALLERY FILTER ----
    function filterGallery(cat, btn) {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.gallery-item').forEach(item => {
        const show = cat === 'all' || item.dataset.cat === cat;
        item.style.display = show ? 'block' : 'none';
      });
    }

    // ---- LIGHTBOX ----
    function openLightbox(imgUrl, caption) {
      const lb = document.getElementById('lightbox');
      const img = document.getElementById('lightboxImg');
      const cap = document.getElementById('lightboxCaption');
      img.innerHTML = `<img src="${imgUrl}" alt="${caption}" style="width:100%;height:100%;object-fit:cover;border-radius:var(--radius-lg);"/>`;
      img.style.background = 'none';
      cap.textContent = caption;
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeLightbox() {
      document.getElementById('lightbox').classList.remove('open');
      document.body.style.overflow = '';
    }

    // ---- CONTACT FORM ----
    function submitContactForm() {
      const name = document.getElementById('cName').value.trim();
      const email = document.getElementById('cEmail').value.trim();
      const msg = document.getElementById('cMessage').value.trim();
      if (!name || !email || !msg) {
        alert('Please fill in your name, email, and message before submitting.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }
      const success = document.getElementById('formSuccess');
      success.classList.add('show');
      ['cName', 'cEmail', 'cPhone', 'cMessage', 'cService'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      setTimeout(() => success.classList.remove('show'), 6000);
    }

    // ---- NEWSLETTER ----
    function subscribeNewsletter() {
      alert(' Thank you for subscribing! Watch your inbox for EcoGrowth farming tips.');
    }

    // ---- SCROLL ANIMATIONS ----
    function initAnimations() {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
      }, { threshold: 0.12 });
      document.querySelectorAll('.page.active .anim').forEach(el => {
        el.classList.remove('visible');
        obs.observe(el);
      });
    }
    document.addEventListener('DOMContentLoaded', () => {
      initAnimations();
      window.addEventListener('scroll', () => {
        document.querySelectorAll('.page.active .anim:not(.visible)').forEach(el => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.88) el.classList.add('visible');
        });
      });
    });


  async function submitContactForm() {
    const name    = document.getElementById('cName').value.trim();
    const phone   = document.getElementById('cPhone').value.trim();
    const email   = document.getElementById('cEmail').value.trim();
    const service = document.getElementById('cService').value;
    const message = document.getElementById('cMessage').value.trim();

    const successBox = document.getElementById('formSuccess');
    const errorBox   = document.getElementById('formError');
    const btn        = document.getElementById('submitBtn');

    // --- Reset state ---
    successBox.style.display = 'none';
    errorBox.style.display   = 'none';

    // --- Validation ---
    if (!name || !phone || !email || !message) {
      errorBox.textContent = '⚠️ Please fill in all required fields (Name, Phone, Email, Message).';
      errorBox.style.display = 'block';
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errorBox.textContent = '⚠️ Please enter a valid email address.';
      errorBox.style.display = 'block';
      return;
    }

    // --- Loading state ---
    btn.disabled     = true;
    btn.textContent  = '⏳ Sending...';

    // --- Web3Forms Payload ---
    const payload = {
      access_key: "af398b68-b137-484a-83f1-8fac8f209731", // 🔑 Replace with your key from https://web3forms.com
      subject: `New Enquiry from ${name} — Ecogrowth`,
      from_name: "Ecogrowth Website",
      name,
      email,
      phone,
      service: service || "Not specified",
      message,
      botcheck: ""          // honeypot spam protection (leave empty)
    };

    try {
      const res  = await fetch("https://api.web3forms.com/submit", {
        method:  "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body:    JSON.stringify(payload)
      });

      const data = await res.json();

      if (data.success) {
        successBox.style.display = 'block';
        // Clear fields on success
        ['cName','cPhone','cEmail','cService','cMessage'].forEach(id => {
          const el = document.getElementById(id);
          el.value = el.tagName === 'SELECT' ? '' : '';
        });
      } else {
        throw new Error(data.message || "Submission failed");
      }

    } catch (err) {
      console.error("Web3Forms error:", err);
      errorBox.textContent = '❌ Something went wrong. Please try again or reach us on WhatsApp.';
      errorBox.style.display = 'block';
    } finally {
      btn.disabled    = false;
      btn.textContent = 'Send Message';
    }
  }
