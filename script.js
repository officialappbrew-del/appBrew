// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close the mobile menu after selecting a section
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  });
});

// Keep the copyright year current
document.getElementById("year").textContent = new Date().getFullYear();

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