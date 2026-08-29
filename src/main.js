import "./style.css";

document.querySelector("#app").innerHTML = `
  <header class="navbar">
    <div class="navbar-container">

      <a href="#home" class="logo">
        <span class="logo-icon">E</span>
        <span class="logo-text">EcoKleen</span>
      </a>
      <button class="menu-toggle" id="menu-toggle" aria-label="Open navigation menu">
  <span></span>
  <span></span>
  <span></span>
</button>

      <nav class="nav-links">
        <a href="#home" class="nav-link active">Home</a>
        <a href="#about" class="nav-link">About</a>
        <a href="#services" class="nav-link">Services</a>
        <a href="#why-us" class="nav-link">Why Us</a>
        <a href="#contact" class="nav-link">Contact</a>
      </nav>

      <a href="#contact" class="quote-button">
        Get a Quote
      </a>

    </div>
  </header>

  <main>

    <!-- HERO SECTION -->

    <section class="hero" id="home">

      <div class="hero-container">

        <div class="hero-content">

          <span class="hero-tag">
            PROFESSIONAL FACILITY MANAGEMENT
          </span>

          <h1>
            Clean Spaces.
            <br>
            <span>Better Living.</span>
          </h1>

          <p>
            Reliable cleaning and facility management solutions
            designed for modern homes, businesses, and workspaces.
          </p>

          <div class="hero-buttons">

            <a href="#services" class="primary-button">
              Explore Services
            </a>

            <a href="#contact" class="secondary-button">
              Get a Quote
            </a>

          </div>

          <div class="hero-trust">
            <span class="trust-dot"></span>
            <span>Trusted cleaning solutions</span>
          </div>

        </div>

        <div class="hero-visual">

          <div class="hero-image-container">

            <img
              src="/src/assets/ecokleen-hero.jpeg"
              alt="Professional cleaning service"
            >

          </div>

        </div>

      </div>

    </section>


    <!-- ABOUT SECTION -->

    <section class="about" id="about">

      <div class="about-container">

        <div class="about-image">

          <img
            src="/src/assets/about-ecokleen.jpeg"
            alt="EcoKleen professional cleaning team"
          >

        </div>

        <div class="about-content">

          <span class="section-tag">
            ABOUT ECOKLEEN
          </span>

          <h2>
            More than cleaning.
            <br>
            <span>We create better spaces.</span>
          </h2>

          <p>
            EcoKleen provides professional cleaning and facility
            management solutions designed to keep homes, businesses,
            and workspaces clean, healthy, and welcoming.
          </p>

          <p>
            Our approach combines reliable service, trained
            professionals, and responsible cleaning practices to
            deliver spaces that people can feel good about.
          </p>

          <div class="about-features">

            <div class="about-feature">
              <span>✓</span>
              <p>Professional teams</p>
            </div>

            <div class="about-feature">
              <span>✓</span>
              <p>Reliable service</p>
            </div>

            <div class="about-feature">
              <span>✓</span>
              <p>Eco-conscious approach</p>
            </div>

            <div class="about-feature">
              <span>✓</span>
              <p>Modern cleaning solutions</p>
            </div>

          </div>

        </div>

      </div>

    </section>
<!-- SERVICES SECTION -->

<section class="services" id="services">

  <div class="services-container">

    <div class="services-heading">

      <div>

        <span class="section-tag">
          WHAT WE DO
        </span>

        <h2>
          Services that keep
          <br>
          <span>spaces at their best.</span>
        </h2>

      </div>

      <p>
        From everyday cleaning to complete facility care,
        we provide dependable solutions designed around
        the spaces you use every day.
      </p>

    </div>


    <div class="services-grid">

      <article class="service-card">

        <div class="service-image">
          <img
            src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80"
            alt="Commercial cleaning"
          >

          <span class="service-number">01</span>
        </div>

        <div class="service-content">

          <h3>Commercial Cleaning</h3>

          <p>
            Professional cleaning solutions for offices,
            workplaces, and commercial environments.
          </p>

          <a href="#contact">
            Explore <span>→</span>
          </a>

        </div>

      </article>


      <article class="service-card">

        <div class="service-image">
          <img
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80"
            alt="Residential cleaning"
          >

          <span class="service-number">02</span>
        </div>

        <div class="service-content">

          <h3>Residential Cleaning</h3>

          <p>
            Reliable cleaning services designed to keep
            homes fresh, comfortable, and welcoming.
          </p>

          <a href="#contact">
            Explore <span>→</span>
          </a>

        </div>

      </article>


      <article class="service-card">

        <div class="service-image">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80"
            alt="Facility management"
          >

          <span class="service-number">03</span>
        </div>

        <div class="service-content">

          <h3>Facility Management</h3>

          <p>
            Complete facility care that helps businesses
            maintain efficient and well-managed spaces.
          </p>

          <a href="#contact">
            Explore <span>→</span>
          </a>

        </div>

      </article>


      <article class="service-card">

        <div class="service-image">
          <img
            src="https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=900&q=80"
            alt="Landscaping"
          >

          <span class="service-number">04</span>
        </div>

        <div class="service-content">

          <h3>Landscaping</h3>

          <p>
            Thoughtful landscaping and outdoor maintenance
            for attractive, healthy surroundings.
          </p>

          <a href="#contact">
            Explore <span>→</span>
          </a>

        </div>

      </article>


      <article class="service-card">

        <div class="service-image">
          <img
            src="https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=900&q=80"
            alt="Pest control"
          >

          <span class="service-number">05</span>
        </div>

        <div class="service-content">

          <h3>Pest Control</h3>

          <p>
            Effective pest management solutions designed
            to protect your environment.
          </p>

          <a href="#contact">
            Explore <span>→</span>
          </a>

        </div>

      </article>


      <article class="service-card">

        <div class="service-image">
          <img
            src="https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=900&q=80"
            alt="Deep cleaning"
          >

          <span class="service-number">06</span>
        </div>

        <div class="service-content">

          <h3>Deep Cleaning</h3>

          <p>
            Detailed cleaning for spaces that need
            an extra level of care and attention.
          </p>

          <a href="#contact">
            Explore <span>→</span>
          </a>

        </div>

      </article>

    </div>

  </div>

</section>
<!-- WHY CHOOSE ECOKLEEN -->

<section class="why-us" id="why-us">

  <div class="why-us-container">

    <div class="why-us-content">

      <span class="section-tag">
        WHY ECOKLEEN
      </span>

      <h2>
        Built around
        <br>
        <span>quality, reliability and care.</span>
      </h2>

      <p>
        We believe professional cleaning is about more than
        appearance. It's about creating spaces where people
        can work, live, and feel comfortable.
      </p>

      <div class="why-us-features">

        <div class="why-feature">
          <span class="why-icon">✓</span>

          <div>
            <h3>Reliable & Professional</h3>
            <p>
              Dependable teams committed to consistent service.
            </p>
          </div>
        </div>


        <div class="why-feature">
          <span class="why-icon">✓</span>

          <div>
            <h3>Quality Focused</h3>
            <p>
              Attention to detail in every space we maintain.
            </p>
          </div>
        </div>


        <div class="why-feature">
          <span class="why-icon">✓</span>

          <div>
            <h3>Eco-conscious Approach</h3>
            <p>
              Responsible practices that put the environment first.
            </p>
          </div>
        </div>


        <div class="why-feature">
          <span class="why-icon">✓</span>

          <div>
            <h3>Customer First</h3>
            <p>
              Solutions shaped around the needs of every client.
            </p>
          </div>
        </div>

      </div>

    </div>


    <div class="why-us-image">

      <img
        src="/src/assets/why-ecokleen.jpeg"
        alt="Clean professional workspace"
      >

      <div class="why-us-badge">
        <strong>Quality</strong>
        <span>Every space, every time.</span>
      </div>

    </div>

  </div>

</section>

<!-- TRUST SECTION -->

<section class="trust-section">

  <div class="trust-container">

    <div class="trust-heading">

      <span class="trust-tag">
        OUR COMMITMENT
      </span>

      <h2>
        Cleaner spaces.
        <br>
        <span>Better standards.</span>
      </h2>

      <p>
        Every service is guided by the same commitment to
        quality, reliability, and care.
      </p>

    </div>


    <div class="trust-items">

      <div class="trust-item">

        <div class="trust-icon">
          ✓
        </div>

        <div>
          <h3>Quality Service</h3>

          <p>
            Consistent attention to detail in every space.
          </p>
        </div>

      </div>


      <div class="trust-item">

        <div class="trust-icon">
          ✓
        </div>

        <div>
          <h3>Reliable Teams</h3>

          <p>
            Professional people you can depend on.
          </p>
        </div>

      </div>


      <div class="trust-item">

        <div class="trust-icon">
          ✓
        </div>

        <div>
          <h3>Responsible Practices</h3>

          <p>
            Thoughtful approaches to cleaning and care.
          </p>
        </div>

      </div>


      <div class="trust-item">

        <div class="trust-icon">
          ✓
        </div>

        <div>
          <h3>Client Focus</h3>

          <p>
            Solutions designed around your requirements.
          </p>
        </div>

      </div>

    </div>

  </div>

</section>

<!-- SERVICE EXPLORER -->

<section class="service-explorer" id="service-explorer">

  <div class="explorer-container">

    <div class="explorer-heading">

      <span class="section-tag">
        EXPLORE OUR SERVICES
      </span>

      <h2>
        Solutions for
        <br>
        <span>every kind of space.</span>
      </h2>

      <p>
        Explore our range of cleaning and facility management
        solutions designed around different environments and needs.
      </p>

    </div>


    <div class="explorer">

      <!-- SERVICE LIST -->

      <div class="explorer-list">

        <button
          class="explorer-item active"
          data-service="commercial"
        >
          <span class="explorer-number">01</span>

          <span class="explorer-title">
            Commercial Cleaning
          </span>

          <span class="explorer-arrow">→</span>
        </button>


        <button
          class="explorer-item"
          data-service="residential"
        >
          <span class="explorer-number">02</span>

          <span class="explorer-title">
            Residential Cleaning
          </span>

          <span class="explorer-arrow">→</span>
        </button>


        <button
          class="explorer-item"
          data-service="facility"
        >
          <span class="explorer-number">03</span>

          <span class="explorer-title">
            Facility Management
          </span>

          <span class="explorer-arrow">→</span>
        </button>


        <button
          class="explorer-item"
          data-service="landscaping"
        >
          <span class="explorer-number">04</span>

          <span class="explorer-title">
            Landscaping
          </span>

          <span class="explorer-arrow">→</span>
        </button>


        <button
          class="explorer-item"
          data-service="pest"
        >
          <span class="explorer-number">05</span>

          <span class="explorer-title">
            Pest Control
          </span>

          <span class="explorer-arrow">→</span>
        </button>


        <button
          class="explorer-item"
          data-service="deep"
        >
          <span class="explorer-number">06</span>

          <span class="explorer-title">
            Deep Cleaning
          </span>

          <span class="explorer-arrow">→</span>
        </button>

      </div>


      <!-- SERVICE DISPLAY -->

      <div class="explorer-display">

        <div class="explorer-image-wrapper">

          <img
            id="explorer-image"
            src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80"
            alt="Commercial cleaning"
          >

        </div>


        <div class="explorer-content">

          <span class="explorer-label">
            01 / COMMERCIAL
          </span>

          <h3 id="explorer-title">
            Commercial Cleaning
          </h3>

          <p id="explorer-description">
            Professional cleaning solutions for offices,
            workplaces, and commercial environments.
          </p>

          <a href="#contact" class="explorer-link">
            Discuss your requirements
            <span>→</span>
          </a>

        </div>

      </div>

    </div>

  </div>

</section>

<!-- TESTIMONIALS -->

<section class="testimonials" id="testimonials">

  <div class="testimonials-container">

    <div class="testimonials-heading">

      <span class="section-tag">
        CLIENT EXPERIENCE
      </span>

      <h2>
        Clean spaces.
        <br>
        <span>Confident clients.</span>
      </h2>

    </div>


    <div class="testimonial-slider">

      <button
        class="testimonial-arrow testimonial-prev"
        aria-label="Previous testimonial"
      >
        ←
      </button>


      <div class="testimonial-content">

        <div class="quote-mark">
          “
        </div>

        <blockquote id="testimonial-quote">
          Professional service is about more than
          getting the job done. It's about creating
          an environment people can rely on.
        </blockquote>

        <div class="testimonial-person">

          <div class="testimonial-avatar">
            E
          </div>

          <div>
            <strong id="testimonial-name">
              Client Feedback
            </strong>

            <span id="testimonial-role">
              Testimonial placeholder
            </span>
          </div>

        </div>

      </div>


      <button
        class="testimonial-arrow testimonial-next"
        aria-label="Next testimonial"
      >
        →
      </button>

    </div>


    <div class="testimonial-dots">

      <button
        class="testimonial-dot active"
        data-testimonial="0"
        aria-label="Testimonial 1"
      ></button>

      <button
        class="testimonial-dot"
        data-testimonial="1"
        aria-label="Testimonial 2"
      ></button>

      <button
        class="testimonial-dot"
        data-testimonial="2"
        aria-label="Testimonial 3"
      ></button>

    </div>

  </div>

</section>

<!-- CONTACT CTA -->

<section class="contact" id="contact">

  <div class="contact-container">

    <div class="contact-cta">

      <div class="contact-cta-content">

        <span class="contact-tag">
          GET IN TOUCH
        </span>

        <h2>
          Let's create
          <br>
          <span>cleaner spaces.</span>
        </h2>

        <p>
          Your space deserves professional care.
          Tell us what you need and let's find the right
          solution for you.
        </p>

        <div class="contact-details">

          <div class="contact-detail">
            <span>Email</span>
            <strong>info@ecokleenkenya.com</strong>
          </div>

          <div class="contact-detail">
            <span>Location</span>
            <strong>Kenya</strong>
          </div>

        </div>

      </div>


      <form class="contact-form" id="contact-form">

        <div class="form-heading">

          <span>QUICK ENQUIRY</span>

          <h3>
            How can we help?
          </h3>

        </div>


        <div class="form-group">

          <label for="name">
            Name
          </label>

          <input
            type="text"
            id="name"
            name="name"
            placeholder="Your name"
            required
          >

        </div>


        <div class="form-group">

          <label for="email">
            Email
          </label>

          <input
            type="email"
            id="email"
            name="email"
            placeholder="you@example.com"
            required
          >

        </div>


        <div class="form-group">

          <label for="service">
            Service
          </label>

          <select
            id="service"
            name="service"
            required
          >

            <option value="">
              Select a service
            </option>

            <option value="commercial">
              Commercial Cleaning
            </option>

            <option value="residential">
              Residential Cleaning
            </option>

            <option value="facility">
              Facility Management
            </option>

            <option value="landscaping">
              Landscaping
            </option>

            <option value="pest">
              Pest Control
            </option>

            <option value="deep">
              Deep Cleaning
            </option>

          </select>

        </div>


        <div class="form-group">

          <label for="message">
            Message
          </label>

          <textarea
            id="message"
            name="message"
            rows="4"
            placeholder="Tell us about your requirements..."
            required
          ></textarea>

        </div>


        <button
          type="submit"
          class="submit-button"
        >
          Send Enquiry
          <span>→</span>
        </button>


        <p
          class="form-message"
          id="form-message"
        ></p>

      </form>

    </div>

  </div>

</section>

<!-- FOOTER -->

<footer class="footer">

  <div class="footer-container">

    <div class="footer-main">

      <div class="footer-brand">

        <a href="#home" class="footer-logo">
          <span>E</span>
          EcoKleen
        </a>

        <p>
          Cleaner spaces.
          <br>
          Better standards.
        </p>

        <small>
          Professional cleaning and facility management
          solutions for modern spaces.
        </small>

      </div>


      <div class="footer-navigation">

        <h4>
          Navigation
        </h4>

        <a href="#home">
          Home
        </a>

        <a href="#about">
          About
        </a>

        <a href="#services">
          Services
        </a>

        <a href="#why-us">
          Why Us
        </a>

        <a href="#contact">
          Contact
        </a>

      </div>


      <div class="footer-contact">

        <h4>
          Get in touch
        </h4>

        <a href="mailto:info@ecokleenkenya.com">
          info@ecokleenkenya.com
        </a>

        <span>
          Kenya
        </span>

        <a href="#contact" class="footer-quote">
          Get a Quote
          <span>→</span>
        </a>

      </div>

    </div>


    <div class="footer-bottom">

      <span>
        © 2026 EcoKleen Kenya. All rights reserved.
      </span>

      <span>
        Professional cleaning & facility management
      </span>

    </div>

  </div>

</footer>

  </main>
`;


// =========================
// ABOUT SCROLL REVEAL
// =========================

const aboutSection = document.querySelector("#about");

if (aboutSection) {
  const aboutObserver = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {
          aboutSection.classList.add("about-visible");
          aboutObserver.disconnect();
        }

      });

    },
    {
      threshold: 0.2,
    }
  );

  aboutObserver.observe(aboutSection);
}


// =========================
// ACTIVE NAVIGATION
// =========================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

if (sections.length && navLinks.length) {

  const navObserver = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          navLinks.forEach((link) => {
            link.classList.remove("active");
          });

          navLinks.forEach((link) => {

            if (link.getAttribute("href") === `#${entry.target.id}`) {
              link.classList.add("active");
            }

          });

        }

      });

    },
    {
      threshold: 0.45,
    }
  );

  sections.forEach((section) => {
    navObserver.observe(section);
  });

}
const whyUsSection = document.querySelector("#why-us");

if (whyUsSection) {
  const whyUsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          whyUsSection.classList.add("why-us-visible");
          whyUsObserver.disconnect();
        }
      });
    },
    {
      threshold: 0.2,
    }
  );

  whyUsObserver.observe(whyUsSection);
}
// =========================
// SERVICE EXPLORER
// =========================

const serviceData = {
  commercial: {
    number: "01",
    category: "COMMERCIAL",
    title: "Commercial Cleaning",
    description:
      "Professional cleaning solutions for offices, workplaces, and commercial environments.",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
  },

  residential: {
    number: "02",
    category: "RESIDENTIAL",
    title: "Residential Cleaning",
    description:
      "Reliable cleaning services designed to keep homes fresh, comfortable, and welcoming.",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80",
  },

  facility: {
    number: "03",
    category: "FACILITY MANAGEMENT",
    title: "Facility Management",
    description:
      "Complete facility care that helps businesses maintain efficient and well-managed spaces.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
  },

  landscaping: {
    number: "04",
    category: "LANDSCAPING",
    title: "Landscaping",
    description:
      "Thoughtful landscaping and outdoor maintenance for attractive, healthy surroundings.",
    image:
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1200&q=80",
  },

  pest: {
    number: "05",
    category: "PEST CONTROL",
    title: "Pest Control",
    description:
      "Effective pest management solutions designed to protect your environment.",
    image:
      "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=1200&q=80",
  },

  deep: {
    number: "06",
    category: "DEEP CLEANING",
    title: "Deep Cleaning",
    description:
      "Detailed cleaning for spaces that need an extra level of care and attention.",
    image:
      "https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=1200&q=80",
  },
};


const explorerItems = document.querySelectorAll(".explorer-item");

const explorerImage = document.querySelector("#explorer-image");

const explorerTitle = document.querySelector("#explorer-title");

const explorerDescription = document.querySelector(
  "#explorer-description"
);

const explorerLabel = document.querySelector(
  ".explorer-label"
);


explorerItems.forEach((item) => {

  item.addEventListener("click", () => {

    const selectedService = item.dataset.service;

    const service = serviceData[selectedService];

    if (!service) {
      return;
    }


    // Update active item

    explorerItems.forEach((serviceItem) => {
      serviceItem.classList.remove("active");
    });

    item.classList.add("active");


    // Small image fade

    explorerImage.style.opacity = "0";


    setTimeout(() => {

      explorerImage.src = service.image;

      explorerImage.alt = service.title;

      explorerTitle.textContent = service.title;

      explorerDescription.textContent = service.description;

      explorerLabel.textContent =
        `${service.number} / ${service.category}`;

      explorerImage.style.opacity = "1";

    }, 180);

  });

});
// =========================
// TESTIMONIAL SLIDER
// =========================

const testimonials = [
  {
    quote:
      "Professional service is about more than getting the job done. It's about creating an environment people can rely on.",
    name: "Client Feedback",
    role: "Testimonial placeholder",
  },

  {
    quote:
      "Reliable communication, attention to detail, and a clear commitment to quality make a real difference.",
    name: "Client Feedback",
    role: "Testimonial placeholder",
  },

  {
    quote:
      "A well-maintained environment creates a better experience for everyone who uses the space.",
    name: "Client Feedback",
    role: "Testimonial placeholder",
  },
];


const testimonialQuote =
  document.querySelector("#testimonial-quote");

const testimonialName =
  document.querySelector("#testimonial-name");

const testimonialRole =
  document.querySelector("#testimonial-role");

const testimonialDots =
  document.querySelectorAll(".testimonial-dot");

const previousButton =
  document.querySelector(".testimonial-prev");

const nextButton =
  document.querySelector(".testimonial-next");


let currentTestimonial = 0;


function showTestimonial(index) {

  const testimonial = testimonials[index];

  if (!testimonial) {
    return;
  }

  testimonialQuote.style.opacity = "0";

  setTimeout(() => {

    testimonialQuote.textContent =
      testimonial.quote;

    testimonialName.textContent =
      testimonial.name;

    testimonialRole.textContent =
      testimonial.role;

    testimonialQuote.style.opacity = "1";

  }, 150);


  testimonialDots.forEach((dot) => {
    dot.classList.remove("active");
  });

  testimonialDots[index].classList.add("active");
}


function nextTestimonial() {

  currentTestimonial =
    (currentTestimonial + 1) %
    testimonials.length;

  showTestimonial(currentTestimonial);
}


function previousTestimonial() {

  currentTestimonial =
    (currentTestimonial - 1 + testimonials.length) %
    testimonials.length;

  showTestimonial(currentTestimonial);
}


if (nextButton) {
  nextButton.addEventListener(
    "click",
    nextTestimonial
  );
}


if (previousButton) {
  previousButton.addEventListener(
    "click",
    previousTestimonial
  );
}


testimonialDots.forEach((dot) => {

  dot.addEventListener("click", () => {

    currentTestimonial =
      Number(dot.dataset.testimonial);

    showTestimonial(currentTestimonial);

  });

});
// =========================
// CONTACT FORM
// =========================

const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {

    // Stop the page from refreshing
    event.preventDefault();

    // Show success message
    if (formMessage) {
      formMessage.textContent =
        "Thank you! Your enquiry has been received.";
    }

    // Clear the form
    contactForm.reset();

  });
}
// =========================
// ACTIVE NAVIGATION
// =========================




const navObserver = new IntersectionObserver(
  (entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        const currentId = entry.target.id;

        navLinks.forEach((link) => {

          link.classList.remove("active");

          if (link.getAttribute("href") === `#${currentId}`) {
            link.classList.add("active");
          }

        });

      }

    });

  },
  {
    root: null,

    threshold: 0.25,

    rootMargin: "-90px 0px -55% 0px"
  }
);


sections.forEach((section) => {

  navObserver.observe(section);

});
// =========================
// SCROLL REVEAL ANIMATION
// =========================

const ecoRevealSections =
  document.querySelectorAll("section");


if (ecoRevealSections.length) {

  ecoRevealSections.forEach((section) => {
    section.classList.add("reveal-on-scroll");
  });


  const ecoRevealObserver =
    new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add("revealed");

            ecoRevealObserver.unobserve(
              entry.target
            );

          }

        });

      },
      {
        threshold: 0.12
      }
    );


  ecoRevealSections.forEach((section) => {

    ecoRevealObserver.observe(section);

  });

}
// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle =
  document.querySelector("#menu-toggle");

const mobileNav =
  document.querySelector(".nav-links");


if (menuToggle && mobileNav) {

  menuToggle.addEventListener("click", () => {

    mobileNav.classList.toggle("open");
    menuToggle.classList.toggle("active");

    const isOpen =
      mobileNav.classList.contains("open");

    menuToggle.setAttribute(
      "aria-label",
      isOpen
        ? "Close navigation menu"
        : "Open navigation menu"
    );

  });


  // Close menu after selecting a section

  mobileNav
    .querySelectorAll(".nav-link")
    .forEach((link) => {

      link.addEventListener("click", () => {

        mobileNav.classList.remove("open");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute(
          "aria-label",
          "Open navigation menu"
        );

      });

    });

}