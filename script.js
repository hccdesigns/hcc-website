document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");

  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    });
  });

  const revealItems = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(item => revealObserver.observe(item));

  const filterButtons = document.querySelectorAll(".filter-button");
  const galleryItems = document.querySelectorAll(".gallery-item");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      const filter = button.dataset.filter;
      galleryItems.forEach(item => {
        const matches = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("hidden", !matches);
      });
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxTitle = document.querySelector(".lightbox-title");
  const lightboxPreview = document.querySelector(".lightbox-preview");
  const closeLightbox = document.querySelector(".lightbox-close");

  galleryItems.forEach(item => {
    item.addEventListener("click", () => {
      lightboxTitle.textContent = item.dataset.title;
      const art = item.querySelector(".gallery-art");
      lightboxPreview.className = "lightbox-preview " + [...art.classList].filter(c => c.startsWith("art-")).join(" ");
      lightbox.showModal();
    });
  });

  closeLightbox.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) lightbox.close();
  });

  const testimonials = document.querySelectorAll(".testimonial");
  const dots = document.querySelectorAll(".dot");
  let currentTestimonial = 0;
  let testimonialTimer;

  function showTestimonial(index) {
    testimonials.forEach((item, i) => item.classList.toggle("active", i === index));
    dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
    currentTestimonial = index;
  }

  function startTestimonialTimer() {
    clearInterval(testimonialTimer);
    testimonialTimer = setInterval(() => {
      showTestimonial((currentTestimonial + 1) % testimonials.length);
    }, 5000);
  }

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showTestimonial(index);
      startTestimonialTimer();
    });
  });

  startTestimonialTimer();

  const form = document.getElementById("orderForm");
  const success = document.querySelector(".form-success");

  form.addEventListener("submit", event => {
    event.preventDefault();
    success.classList.remove("show");

    let valid = true;
    const requiredFields = form.querySelectorAll("[required]");

    requiredFields.forEach(field => {
      const error = field.parentElement.querySelector(".error");
      field.classList.remove("invalid");
      error.textContent = "";

      if (!field.value.trim()) {
        field.classList.add("invalid");
        error.textContent = "This field is required.";
        valid = false;
      } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
        field.classList.add("invalid");
        error.textContent = "Enter a valid email address.";
        valid = false;
      }
    });

    if (valid) {
      success.classList.add("show");
      form.reset();
      success.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });

  document.getElementById("year").textContent = new Date().getFullYear();
});
