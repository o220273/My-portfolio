/**
 * ==================================================
 * SATTI SRI RAMYA LAKSHMI — PORTFOLIO SCRIPT
 * Theme: Terracotta Editorial
 * ==================================================
 *
 * HOW TO CUSTOMIZE:
 * Update the values inside PORTFOLIO_CONFIG below whenever
 * you add your real resume PDF, contact links, GitHub URLs,
 * project screenshots, or certificate images.
 * Leaving a value as `null` keeps the clean placeholder
 * active with zero broken links or console errors.
 */

const PORTFOLIO_CONFIG = {
  // Example: "assets/resume.pdf"
  resumePath: null,

  // Direct contact profile links
  contactLinks: {
    email: "o220273@rguktong.ac.in",
    github: "https://github.com/o220273",
    linkedin: "https://www.linkedin.com/in/sattisriramyalakshmi?utm_source=share_via&utm_content=profile&utm_medium=member_android"
  },

  // Project repository & live demo links (set real URLs when published)
  projects: {},

  // Project preview images are loaded directly via <img> tags in index.html
  // (assets/project-edutrack.png & assets/project-quizmaster.png)
  projectPreviews: {},

  // Genuine certificate entries
  certificates: {
    academor: {
      title: "Web Development Internship",
      organization: "ACADEMOR",
      date: "2025",
      duration: "01/07/2024 – 31/08/2024",
      issueDate: "19/02/2025",
      certificateId: "ACM23-6199",
      description: "Certificate of Internship Completion awarded to Satti Sri Ramya Lakshmi for completing the 2-month Web Development internship with Academor.",
      image: "assets/certificates/academor-certificate.jpeg"
    }
  },

  // Lightbox gallery items for projects, leadership, volunteering & creative artwork
  gallery: {
    edutrack: {
      kicker: "Project 01 Preview",
      title: "EduTrack – Smart Student Study Planner",
      image: "assets/project-edutrack.png",
      caption: "Dashboard preview showing subjects, pending study tasks, and overall study progress."
    },
    quizmaster: {
      kicker: "Project 02 Preview",
      title: "QuizMaster – Interactive Online Quiz Application",
      image: "assets/project-quizmaster.png",
      caption: "Quiz application interface showing quiz categories, setup fields, and performance snapshot."
    },
    "historical-places": {
      kicker: "Project 03 Preview",
      title: "Historical Places of India – Full Stack Web Application",
      image: "assets/portfolio/historical-places-project.jpg",
      caption: "Original screenshot of the Historical Places of India web application featuring Taj Mahal, Agra and Red Fort, Delhi."
    },
    portfolio: {
      kicker: "Project 04 Preview",
      title: "Personal Portfolio Website",
      image: "assets/project-portfolio.png",
      caption: "Live screenshot of the Terracotta Editorial portfolio hero section with responsive navigation and social links."
    },
    "poster-design": {
      kicker: "Poster Design · 2022–Present",
      title: "Helping Hands Organization, Ongole",
      image: "assets/portfolio/poster-design.jpg",
      caption: "Gandhi Jayanti promotional poster designed for Helping Hands Organization, RGUKT Ongole."
    },
    "community-volunteering": {
      kicker: "Community Volunteering · NSS",
      title: "National Service Scheme Outreach",
      image: "assets/portfolio/community-volunteering.jpg",
      caption: "Community outreach activity focused on education and support for underprivileged children."
    },
    "event-hosting": {
      kicker: "Event Hosting · 2024–Present",
      title: "Higher Education and Competitive Exam Cell (HECEC)",
      image: "assets/portfolio/event-hosting.jpg",
      caption: "Hosting an academic event at the RGUKT AP Ongole campus podium."
    },
    "hecec-coordination": {
      kicker: "Student Coordination · HECEC",
      title: "Higher Education and Competitive Exam Cell",
      image: "assets/portfolio/hecec-coordination.jpg",
      caption: "Coordinating an academic session with students and faculty members."
    },
    "data-reports": {
      kicker: "Data Reports · 2025–2026",
      title: "HECEC Academic Data Reports & Documentation",
      image: "assets/portfolio/data-reports.jpg",
      caption: "Structured academic report prepared for the Higher Education and Competitive Exam Cell at RGUKT Ongole."
    },
    "creative-artwork": {
      kicker: "Creative Side · Visual Arts",
      title: "Painting & Visual Arts",
      image: "assets/portfolio/creative-artwork.jpg",
      caption: "Original hand-painted traditional artwork by Satti Sri Ramya Lakshmi."
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initCurrentYear();
  initHeaderAndProgress();
  initMobileNavigation();
  initActiveNavTracking();
  initScrollReveal();
  initOptionalMedia();
  initModalSystem();
  initContactForm();
});

/* --------------------------------------------------
   1. Dynamic Footer Year
-------------------------------------------------- */
function initCurrentYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* --------------------------------------------------
   2. Sticky Header, Scroll Progress & Back-to-Top
-------------------------------------------------- */
function initHeaderAndProgress() {
  const header = document.getElementById("siteHeader");
  const progressBar = document.getElementById("scrollProgress");
  const backToTopBtn = document.getElementById("backToTop");

  const updateScrollUI = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (header) {
      header.classList.toggle("scrolled", scrollTop > 18);
    }

    if (progressBar && docHeight > 0) {
      const progress = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      progressBar.style.width = `${progress.toFixed(2)}%`;
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", scrollTop > 420);
    }
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* --------------------------------------------------
   3. Responsive Mobile Hamburger Navigation
-------------------------------------------------- */
function initMobileNavigation() {
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  if (!navToggle || !mainNav) return;

  const setMenuState = (isOpen) => {
    navToggle.setAttribute("aria-expanded", String(isOpen));
    mainNav.classList.toggle("open", isOpen);
  };

  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    setMenuState(!expanded);
  });

  // Close menu when a navigation link is selected
  mainNav.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  // Close menu when clicking outside on mobile
  document.addEventListener("click", (event) => {
    const isClickInside =
      mainNav.contains(event.target) || navToggle.contains(event.target);
    if (!isClickInside && mainNav.classList.contains("open")) {
      setMenuState(false);
    }
  });

  // Close menu on Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mainNav.classList.contains("open")) {
      setMenuState(false);
      navToggle.focus();
    }
  });
}

/* --------------------------------------------------
   4. Active Navigation Highlighting (Scroll Spy)
-------------------------------------------------- */
function initActiveNavTracking() {
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  if (!sections.length || !navLinks.length) return;

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      const target = link.getAttribute("href");
      const isActive = target === `#${id}`;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  if ("IntersectionObserver" in window) {
    const visibleSections = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleSections.delete(entry.target.id);
          }
        });

        if (visibleSections.size > 0) {
          const topSection = Array.from(visibleSections.entries()).sort(
            (a, b) => b[1] - a[1]
          )[0][0];
          setActiveLink(topSection);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75]
      }
    );

    sections.forEach((section) => observer.observe(section));
  } else {
    // Fallback for older browsers
    window.addEventListener(
      "scroll",
      () => {
        const scrollPos = window.scrollY + 140;
        let current = sections[0].id;
        sections.forEach((section) => {
          if (scrollPos >= section.offsetTop) {
            current = section.id;
          }
        });
        setActiveLink(current);
      },
      { passive: true }
    );
  }
}

/* --------------------------------------------------
   5. Scroll Reveal Animations
-------------------------------------------------- */
function initScrollReveal() {
  const revealItems = document.querySelectorAll(".reveal");
  if (!revealItems.length) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}

/* --------------------------------------------------
   6. Optional Real Certificate & Project Images
      (Zero 404 console errors when left as null)
-------------------------------------------------- */
function initOptionalMedia() {
  // Replace CSS project mockups when image paths are configured
  Object.entries(PORTFOLIO_CONFIG.projectPreviews).forEach(([key, imagePath]) => {
    if (!imagePath) return;
    const container = document.querySelector(`[data-project-preview="${key}"]`);
    if (!container) return;

    const img = document.createElement("img");
    img.src = imagePath;
    img.alt = `${key} project preview`;
    img.style.borderRadius = "14px";
    img.style.width = "100%";
    img.style.aspectRatio = "16 / 10.5";
    img.style.objectFit = "cover";
    container.innerHTML = "";
    container.appendChild(img);
  });

  // Replace CSS certificate placeholders when image paths are configured
  Object.entries(PORTFOLIO_CONFIG.certificates).forEach(([key, cert]) => {
    if (!cert.image) return;
    const visual = document.querySelector(`[data-cert-visual="${key}"]`);
    if (!visual) return;

    const img = document.createElement("img");
    img.src = cert.image;
    img.alt = `${cert.title} certificate issued by ${cert.organization}`;
    visual.innerHTML = "";
    visual.appendChild(img);
  });

  // Update contact channel labels when real links are configured
  const channelLabels = {
    email: PORTFOLIO_CONFIG.contactLinks.email,
    github: PORTFOLIO_CONFIG.contactLinks.github,
    linkedin: PORTFOLIO_CONFIG.contactLinks.linkedin
  };

  Object.entries(channelLabels).forEach(([key, value]) => {
    if (!value) return;
    const card = document.querySelector(`.channel-card[data-profile-placeholder="${key}"] .channel-value`);
    if (card) {
      card.textContent = value;
    }
  });
}

/* --------------------------------------------------
   7. Accessible Editorial Modal System
      (Certificates, Resume, Projects & Contact Links)
-------------------------------------------------- */
function initModalSystem() {
  const modal = document.getElementById("editorialModal");
  const modalClose = document.getElementById("modalClose");
  const modalKicker = document.getElementById("modalKicker");
  const modalTitle = document.getElementById("modalTitle");
  const modalContent = document.getElementById("modalContent");

  if (!modal || !modalClose || !modalKicker || !modalTitle || !modalContent) return;

  let lastFocusedElement = null;

  const openModal = ({ kicker, title, contentNodes, wide = false }) => {
    lastFocusedElement = document.activeElement;
    modalKicker.textContent = kicker;
    modalTitle.textContent = title;
    modalContent.innerHTML = "";
    contentNodes.forEach((node) => modalContent.appendChild(node));
    const dialog = modal.querySelector(".modal-dialog");
    if (dialog) {
      dialog.classList.toggle("modal-dialog-wide", wide);
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  };

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });

  // Helper to create text/code paragraph safely (no untrusted innerHTML)
  const createParagraph = (text, className = "") => {
    const p = document.createElement("p");
    if (className) p.className = className;
    p.textContent = text;
    return p;
  };

  // Certificate modal triggers (used in Internships & Certificates sections)
  document.querySelectorAll("[data-cert-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const certKey = btn.getAttribute("data-cert-open");
      const cert = PORTFOLIO_CONFIG.certificates[certKey];
      if (!cert) return;

      const nodes = [];

      if (cert.image) {
        const img = document.createElement("img");
        img.src = cert.image;
        img.alt = `${cert.title} certificate issued by ${cert.organization}`;
        img.className = "modal-cert-img";
        nodes.push(img);

        const metaParts = [cert.organization];
        if (cert.duration) metaParts.push(`Duration: ${cert.duration}`);
        if (cert.issueDate) metaParts.push(`Issued: ${cert.issueDate}`);
        if (cert.certificateId) metaParts.push(`ID: ${cert.certificateId}`);
        nodes.push(createParagraph(metaParts.join(" · ")));

        const fullLink = document.createElement("a");
        fullLink.href = cert.image;
        fullLink.target = "_blank";
        fullLink.rel = "noopener noreferrer";
        fullLink.className = "btn btn-outline btn-sm";
        fullLink.style.alignSelf = "flex-start";
        fullLink.textContent = "Open Full Size Certificate";
        nodes.push(fullLink);
      } else {
        nodes.push(createParagraph("Certificate image coming soon.", "modal-hint"));
      }

      openModal({
        kicker: "Verified Certificate",
        title: cert.title,
        contentNodes: nodes,
        wide: Boolean(cert.image)
      });
    });
  });

  // Lightbox gallery triggers (projects, leadership, volunteering & creative work)
  document.querySelectorAll("[data-gallery-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-gallery-open");
      const item = PORTFOLIO_CONFIG.gallery[key];
      if (!item) return;

      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.title;
      img.className = "modal-cert-img";

      const fullLink = document.createElement("a");
      fullLink.href = item.image;
      fullLink.target = "_blank";
      fullLink.rel = "noopener noreferrer";
      fullLink.className = "btn btn-outline btn-sm";
      fullLink.style.alignSelf = "flex-start";
      fullLink.textContent = "Open Full Size Image";

      openModal({
        kicker: item.kicker,
        title: item.title,
        contentNodes: [img, createParagraph(item.caption), fullLink],
        wide: true
      });
    });
  });

  // Download Resume trigger
  document.querySelectorAll("[data-resume-trigger]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (PORTFOLIO_CONFIG.resumePath) {
        const link = document.createElement("a");
        link.href = PORTFOLIO_CONFIG.resumePath;
        link.download = "";
        link.rel = "noopener noreferrer";
        document.body.appendChild(link);
        link.click();
        link.remove();
        return;
      }

      const hint = document.createElement("p");
      hint.className = "modal-hint";
      hint.appendChild(document.createTextNode("Save your updated resume PDF at "));
      const code1 = document.createElement("code");
      code1.textContent = "assets/resume.pdf";
      hint.appendChild(code1);
      hint.appendChild(document.createTextNode(", then update "));
      const code2 = document.createElement("code");
      code2.textContent = "PORTFOLIO_CONFIG.resumePath";
      hint.appendChild(code2);
      hint.appendChild(document.createTextNode(' to "assets/resume.pdf" inside script.js.'));

      openModal({
        kicker: "Resume",
        title: "Resume PDF Not Attached Yet",
        contentNodes: [
          createParagraph("To keep this portfolio accurate and avoid broken downloads, the Download Resume button activates once an actual PDF file is connected."),
          hint
        ]
      });
    });
  });

  // Project GitHub / Live Demo link triggers
  document.querySelectorAll("[data-project-link]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-project-link");
      const entry = PORTFOLIO_CONFIG.projects[key];
      if (!entry) return;

      if (entry.url) {
        window.open(entry.url, "_blank", "noopener,noreferrer");
        return;
      }

      openModal({
        kicker: "Project Link Placeholder",
        title: entry.label,
        contentNodes: [
          createParagraph(entry.note),
          createParagraph("Only real repository and live deployment URLs should be linked here.", "modal-hint")
        ]
      });
    });
  });

  // Contact channel placeholder triggers (Email, GitHub, LinkedIn)
  document.querySelectorAll("[data-profile-placeholder]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-profile-placeholder");
      const value = PORTFOLIO_CONFIG.contactLinks[key];

      if (value) {
        if (key === "email") {
          window.location.href = `mailto:${value}`;
        } else {
          window.open(value, "_blank", "noopener,noreferrer");
        }
        return;
      }

      const labels = {
        email: "Email Address",
        github: "GitHub Profile",
        linkedin: "LinkedIn Profile"
      };

      const hint = document.createElement("p");
      hint.className = "modal-hint";
      hint.appendChild(document.createTextNode("Set "));
      const code = document.createElement("code");
      code.textContent = `PORTFOLIO_CONFIG.contactLinks.${key}`;
      hint.appendChild(code);
      hint.appendChild(document.createTextNode(" in script.js to activate this link immediately."));

      openModal({
        kicker: "Contact Placeholder",
        title: `${labels[key] || "Profile"} Link Not Set`,
        contentNodes: [
          createParagraph("No personal contact details have been invented. Add your preferred link when you are ready to publish."),
          hint
        ]
      });
    });
  });
}

/* --------------------------------------------------
   8. Contact Form Client-Side Validation
-------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  if (!form || !feedback) return;

  const fields = {
    fullName: {
      input: document.getElementById("fullName"),
      error: document.getElementById("fullNameError"),
      validate: (value) => {
        if (!value) return "Please enter your full name.";
        if (value.length < 2) return "Name should be at least 2 characters.";
        return "";
      }
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("emailError"),
      validate: (value) => {
        if (!value) return "Please enter your email address.";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailRegex.test(value)) return "Please enter a valid email address.";
        return "";
      }
    },
    subject: {
      input: document.getElementById("subject"),
      error: document.getElementById("subjectError"),
      validate: (value) => {
        if (!value) return "Please enter a subject.";
        if (value.length < 3) return "Subject should be at least 3 characters.";
        return "";
      }
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("messageError"),
      validate: (value) => {
        if (!value) return "Please write a message.";
        if (value.length < 10) return "Message should be at least 10 characters.";
        return "";
      }
    }
  };

  const setFieldError = (field, message) => {
    field.error.textContent = message;
    if (message) {
      field.input.setAttribute("aria-invalid", "true");
    } else {
      field.input.removeAttribute("aria-invalid");
    }
  };

  const validateSingleField = (key) => {
    const field = fields[key];
    const value = field.input.value.trim();
    const message = field.validate(value);
    setFieldError(field, message);
    return !message;
  };

  // Track post-submit state so resetting the form doesn't trigger premature blur errors
  let justSubmitted = false;

  // Validate dynamically as the user corrects input
  Object.keys(fields).forEach((key) => {
    const { input } = fields[key];
    input.addEventListener("blur", () => {
      if (justSubmitted && !input.value.trim()) return;
      validateSingleField(key);
    });
    input.addEventListener("input", () => {
      justSubmitted = false;
      if (input.getAttribute("aria-invalid") === "true") {
        validateSingleField(key);
      }
      if (!feedback.hidden) {
        feedback.hidden = true;
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const results = Object.keys(fields).map((key) => validateSingleField(key));
    const isValid = results.every(Boolean);

    feedback.classList.remove("is-success", "is-error");

    if (!isValid) {
      const firstInvalid = Object.values(fields).find(
        (field) => field.input.getAttribute("aria-invalid") === "true"
      );
      if (firstInvalid) firstInvalid.input.focus();

      feedback.textContent = "Please review the highlighted fields above and try again.";
      feedback.classList.add("is-error");
      feedback.hidden = false;
      return;
    }

    const senderName = fields.fullName.input.value.trim();
    feedback.textContent =
      `Thank you, ${senderName}! Your message passed local validation. ` +
      "Note: No email backend is connected yet, so no email was actually sent.";
    feedback.classList.add("is-success");
    feedback.hidden = false;
    justSubmitted = true;
    form.reset();

    Object.values(fields).forEach((field) => setFieldError(field, ""));
  });
}
