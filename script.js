const WHATSAPP_NUMBER = "917061433010";

function openEnquiry(product) {
  const message = `Hello Priya Mushroom Farm,\n\nI am interested in: ${product}\n\nPlease share the price, current availability and further details.\n\nThank you.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
}

// Render Lucide icons
if (window.lucide) lucide.createIcons();

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
menuToggle?.addEventListener("click", () => {
  const open = mobileNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  menuToggle.innerHTML = open ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
  lucide.createIcons();
});
mobileNav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mobileNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.innerHTML = '<i data-lucide="menu"></i>';
  lucide.createIcons();
}));

// Header and scroll progress
const header = document.getElementById("header");
const progress = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 30);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
}, { passive: true });

// Scroll reveal
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal,.reveal-left,.reveal-right").forEach(el => revealObserver.observe(el));

// Product filtering
document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".product-card").forEach(card => {
      card.hidden = !(filter === "all" || card.dataset.category === filter);
    });
  });
});

// Product enquiry buttons and custom enquiry CTAs
document.querySelectorAll("[data-product]").forEach(button => {
  button.addEventListener("click", () => openEnquiry(button.dataset.product));
});
document.querySelectorAll("[data-enquire]").forEach(button => {
  button.addEventListener("click", () => openEnquiry(button.dataset.enquire));
});

// WhatsApp contact form
document.getElementById("enquiryForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const product = document.getElementById("customerProduct").value;
  const message = document.getElementById("customerMessage").value.trim();
  if (!name || !product || !message) return;
  const text = `Hello Priya Mushroom Farm!\n\nName: ${name}\nProduct: ${product}\nMessage: ${message}\n\nPlease share more details.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
});

// Gallery lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
document.querySelectorAll(".gallery-item").forEach(item => {
  item.addEventListener("click", () => {
    lightboxImage.src = item.dataset.image;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
  document.body.style.overflow = "";
}
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeLightbox(); });

// Current year
document.getElementById("year").textContent = new Date().getFullYear();



// ===== PAGE LOADER =====

const pageLoader = document.getElementById("pageLoader");

// Prevent scrolling while loading
document.body.style.overflow = "hidden";

function hidePageLoader() {
  if (!pageLoader) return;

  pageLoader.classList.add("loader-hidden");
  document.body.style.overflow = "";
}

// Hide after complete page load
if (document.readyState === "complete") {
  hidePageLoader();
} else {
  window.addEventListener("load", hidePageLoader, {
    once: true
  });
}
