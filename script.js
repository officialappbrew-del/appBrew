if (!document.getElementById("menuToggle")) { /* page has no nav */ }

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// The inline fallback owns the mobile-nav listeners to avoid duplicate toggles.

// Keep the copyright year current
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Student directory search and pagination
(function initStudentDirectory() {
  const grid = document.getElementById("studentGrid");
  const search = document.getElementById("studentSearch");
  const results = document.getElementById("studentResults");
  const pagination = document.getElementById("studentPagination");
  const pageList = document.getElementById("studentPageList");
  const prev = document.getElementById("studentPrev");
  const next = document.getElementById("studentNext");
  if (!grid || !search || !pagination) return;

  const cards = Array.from(grid.querySelectorAll(".student-card"));
  let currentPage = 1;

  function pageSize() {
    return 10;
  }

  function render() {
    const query = search.value.trim().toLowerCase();
    const matches = cards.filter((card) => card.textContent.toLowerCase().includes(query));
    const size = pageSize();
    const pageCount = Math.max(1, Math.ceil(matches.length / size));
    currentPage = Math.min(currentPage, pageCount);

    cards.forEach((card) => { card.hidden = true; });
    const start = (currentPage - 1) * size;
    matches.slice(start, start + size).forEach((card) => { card.hidden = false; });

    if (results) {
      results.textContent = matches.length
        ? `${matches.length} student${matches.length === 1 ? "" : "s"} found`
        : "No students match your search";
    }

    pageList.innerHTML = "";
    for (let page = 1; page <= pageCount; page += 1) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `student-page-btn${page === currentPage ? " active" : ""}`;
      button.textContent = String(page);
      button.setAttribute("aria-label", `Show student page ${page}`);
      if (page === currentPage) button.setAttribute("aria-current", "page");
      button.addEventListener("click", () => { currentPage = page; render(); });
      pageList.appendChild(button);
    }

    prev.disabled = currentPage === 1;
    next.disabled = currentPage === pageCount;
    pagination.hidden = matches.length <= 10;
  }

  search.addEventListener("input", () => { currentPage = 1; render(); });
  prev.addEventListener("click", () => { if (currentPage > 1) { currentPage -= 1; render(); } });
  next.addEventListener("click", () => { currentPage += 1; render(); });
  window.addEventListener("resize", render);
  render();
})();

// Contact form: validate, then open the user's email app addressed to appbrew Labs
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

if (contactForm && formNote) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();

    const mailSubject = encodeURIComponent(`${subject} — from ${name}`);
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href = `mailto:official.appbrew@gmail.com?subject=${mailSubject}&body=${mailBody}`;

    formNote.textContent = `Thanks${name ? ", " + name : ""}! Your email app is opening with the message addressed to official.appbrew@gmail.com.`;
    formNote.classList.add("success-message");
    contactForm.reset();
  });
}

// Animate the statistic counters when the section becomes visible
const counters = document.querySelectorAll("[data-count]");

function animateCounter(element) {
  const target = Number(element.dataset.count);
  const duration = 900;
  const startTime = performance.now();

  function updateCounter(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    element.textContent = Math.floor(progress * target);
    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target;
    }
  }

  requestAnimationFrame(updateCounter);
}

if ("IntersectionObserver" in window) {
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  counters.forEach((counter) => counterObserver.observe(counter));
} else {
  counters.forEach((counter) => {
    counter.textContent = counter.dataset.count;
  });
}

// Background video: load only on desktop + good network + not reduced motion
(function initBackgroundVideo() {
  const video = document.querySelector(".bg-video");
  if (!video) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = window.matchMedia("(max-width: 800px)").matches;
  const conn = navigator.connection || {};
  const slowConnection =
    conn.saveData ||
    /2g/.test(conn.effectiveType || "") ||
    (conn.downlink && conn.downlink < 1.5);

  // Any condition met → do not load video, poster image serves as background
  if (reducedMotion || isMobile || slowConnection) {
    return;
  }

  // Load video after page load, not blocking first paint
  window.addEventListener("load", () => {
    // Double-check network status before loading
    if (conn.saveData || /2g/.test(conn.effectiveType || "")) return;

    video.load();

    video.addEventListener("canplay", () => {
      video.classList.add("is-ready");
      document.body.classList.add("bg-video-active");
      video.play().catch(() => {
        // Autoplay blocked (e.g., some browsers' power-saving mode)
        video.classList.remove("is-ready");
        document.body.classList.remove("bg-video-active");
      });
    }, { once: true });

    video.addEventListener("error", () => {
      // Video failed to load, silently fall back to poster
      video.style.display = "none";
    }, { once: true });
  }, { once: true });
})();

// =============================================
// BESTIT TRAINING CENTER — GALLERY
// =============================================
(function initGallery() {
  const galleryImages = ["assets/conference1.jpeg", "assets/conference2.jpeg", "assets/conference3.jpeg", "assets/conference4.jpeg"];
  let currentImageIndex = 0;
  const mainImg = document.getElementById("galleryMainImg");
  const thumbnailsContainer = document.getElementById("thumbnailsContainer");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  if (!mainImg || !thumbnailsContainer) return;

  function updateGallery(index) {
    currentImageIndex = (index + galleryImages.length) % galleryImages.length;
    mainImg.src = galleryImages[currentImageIndex];
    mainImg.onerror = function () {
      this.src = "https://placehold.co/800x400/1e293b/25D366?text=BestIT+Training+Center+PH";
    };
    document.querySelectorAll(".thumbnail").forEach((thumb, i) => {
      thumb.classList.toggle("active", i === currentImageIndex);
    });
  }

  function buildThumbnails() {
    thumbnailsContainer.innerHTML = "";
    galleryImages.forEach((img, idx) => {
      const thumb = document.createElement("img");
      thumb.src = img;
      thumb.className = "thumbnail" + (idx === 0 ? " active" : "");
      thumb.alt = "BestIT Training Center in Port Harcourt — photo " + (idx + 1);
      thumb.loading = "lazy";
      thumb.addEventListener("click", () => updateGallery(idx));
      thumb.onerror = function () {
        this.src = "https://placehold.co/80x60/1e293b/25D366?text=Photo";
      };
      thumbnailsContainer.appendChild(thumb);
    });
  }

  if (prevBtn) prevBtn.addEventListener("click", () => updateGallery(currentImageIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => updateGallery(currentImageIndex + 1));

  buildThumbnails();
  mainImg.src = galleryImages[0];
})();

// =============================================
// BESTIT TRAINING CENTER — COURSE CATALOGUE
// Reads data from courses-data.js via window.BESTIT_COURSES
// =============================================
(function initTrainingCatalogue() {
  const COURSE_PAGES = { 1:"courses/course-python-programming-mastery.html", 2:"courses/course-advanced-python-automation.html", 3:"courses/course-data-analytics.html", 4:"courses/course-data-science-python.html", 5:"courses/course-frontend-development-react.html", 6:"courses/course-backend-development.html", 7:"courses/course-fullstack-web-developer.html", 8:"courses/course-machine-learning-ai.html", 9:"courses/course-deep-learning-tensorflow.html", 10:"courses/course-aws-cloud-practitioner.html", 11:"courses/course-devops-docker-kubernetes.html", 12:"courses/course-generative-ai-llms.html", 13:"courses/course-sql-for-data-analysis.html", 14:"courses/course-javascript-masterclass.html", 15:"courses/course-natural-language-processing.html", 16:"courses/course-data-structures-algorithms.html", 17:"courses/course-java-programming.html", 18:"courses/course-cyber-security.html" };
  function coursePageUrl(id){ return COURSE_PAGES[id] || "#training"; }

  const courseGrid = document.getElementById("courseGrid");
  const filterButtons = document.getElementById("filterButtons");
  if (!courseGrid || !window.BESTIT_COURSES) return;

  const { categories, courses: allCourses } = window.BESTIT_COURSES;

  const WHATSAPP_NUMBER = "2348146955393";
  const BASE_WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=`;

  function formatNaira(amount) {
    return new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", minimumFractionDigits: 0 }).format(amount);
  }

  // Build filter buttons from the categories list so the two stay in sync
  function buildFilterButtons() {
    if (!filterButtons) return;
    filterButtons.innerHTML = categories.map((cat, i) => `
      <button class="filter-btn${i === 0 ? " active" : ""}" data-filter="${cat.key}">
        <i class="${cat.icon}"></i> ${cat.label}
      </button>
    `).join("");

    filterButtons.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeFilter = btn.getAttribute("data-filter");
        renderCourses();
      });
    });
  }

  let activeFilter = "all";

  function renderCourses() {
    const filtered = activeFilter === "all"
      ? allCourses
      : allCourses.filter((c) => c.category === activeFilter);

    courseGrid.innerHTML = filtered.map((course) => `
      <div class="course-card">
        <div class="course-tag ${course.tagClass}">${course.tag}</div>
        <div class="course-title"><a href="${coursePageUrl(course.id)}">${course.title}</a></div>
        <div class="course-desc">${course.desc}</div>
        <div class="course-meta">
          <span><i class="fas fa-calendar-alt"></i> Virtual / Physical • 4–12 weeks</span>
          <span><i class="fas fa-certificate"></i> Certificate</span>
        </div>
        <div class="course-price-row">
          <span class="course-price">${formatNaira(course.priceNgn)}</span>
          <span class="course-old-price">${formatNaira(course.oldPriceNgn)}</span>
        </div>
        <div class="course-actions">
          <button class="btn-enroll-wa" data-course-id="${course.id}" data-course-name="${course.title}"><i class="fab fa-whatsapp"></i> Enroll</button>
          <button class="btn-details" data-course-id="${course.id}" data-course-name="${course.title}"><i class="fas fa-info-circle"></i> Details</button>
        </div>
      </div>
    `).join("");
    attachCourseButtons();
  }

  function attachCourseButtons() {
    document.querySelectorAll(".btn-enroll-wa").forEach((btn) => {
      btn.addEventListener("click", () => {
        const name = btn.getAttribute("data-course-name");
        const msg = `Hello BestIT Training Center in Port Harcourt (appbrew Labs), I'm interested in enrolling for "${name}" (Virtual or Physical training at PH center). Please share payment details (Naira) and next steps.`;
        window.open(`${BASE_WHATSAPP_URL}${encodeURIComponent(msg)}`, "_blank", "noopener");
      });
    });

    document.querySelectorAll(".btn-details").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.getAttribute("data-course-id"), 10);
        window.location.href = coursePageUrl(id);
      });
    });
  }

  const modal = document.getElementById("courseDetailsModal");
  const modalTitle = document.getElementById("modalCourseTitle");
  const modalBody = document.getElementById("modalBodyContent");
  const modalWa = document.getElementById("modalWhatsAppLink");
  const modalOutline = document.getElementById("modalOutlineLink");
  const closeBtn = document.getElementById("closeModalBtn");

  function openCourseDetailsModal(course) {
    modalTitle.innerHTML = `${course.title} <span style="font-size:0.75rem; background:#eef2ff; padding:2px 8px; border-radius:30px; color:#4451d8;">${course.tag}</span>`;
    modalBody.innerHTML = `
      <div class="modal-pill-row">
        <span class="modal-pill virtual"><i class="fas fa-laptop-house"></i> Virtual Live</span>
        <span class="modal-pill physical"><i class="fas fa-building"></i> Physical (Port Harcourt)</span>
        <p class="modal-pill-note"><i class="fas fa-map-marker-alt"></i> Attend virtually OR in-person at BestIT Training Center in Port Harcourt</p>
      </div>
      <h3><i class="fas fa-book-open"></i> Full Curriculum</h3>
      ${course.scope}
      <h3><i class="fas fa-briefcase"></i> Career Opportunities</h3>
      <p>${course.opportunities}</p>
      <h3><i class="fas fa-money-bill-wave"></i> Investment (🇳🇬 Naira)</h3>
      <p><strong>${formatNaira(course.priceNgn)}</strong> <span style="text-decoration:line-through; color:#94a3b8;">${formatNaira(course.oldPriceNgn)}</span> (Early bird discount)</p>
      <p><i class="fas fa-check-circle"></i> Flexible payment plans available (2–3 installments).</p>
    `;

    const msg = `Hello BestIT Training Center in Port Harcourt (appbrew Labs), I've reviewed the details for "${course.title}" and I want to enroll (Virtual or Physical at PH). Please guide me on payment.`;
    modalWa.href = `${BASE_WHATSAPP_URL}${encodeURIComponent(msg)}`;
    if (modalOutline) modalOutline.href = coursePageUrl(course.id);
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) closeModal();
  });

  // Custom consultation CTA
  const ctaRequestBtn = document.getElementById("ctaRequestBtn");
  if (ctaRequestBtn) {
    ctaRequestBtn.addEventListener("click", () => {
      const msg = "Hello BestIT Training Center in Port Harcourt (appbrew Labs), I need a custom learning plan (Virtual or Physical at PH center). Please share details.";
      window.open(`${BASE_WHATSAPP_URL}${encodeURIComponent(msg)}`, "_blank", "noopener");
    });
  }

  buildFilterButtons();
  renderCourses();
})();