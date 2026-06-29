// Footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile nav toggle
const toggle = document.querySelector(".nav__toggle");
const links = document.querySelector(".nav__links");
if (toggle) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
}

// Scroll reveal animation
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* =========================================================
   CONTACT FORM
   ---------------------------------------------------------
   OPTIONAL: For real inbox delivery, create a free form at
   https://formspree.io, then paste your endpoint URL below
   (e.g. "https://formspree.io/f/abcdwxyz"). Leave it as an
   empty string "" to use the email-app fallback instead.
   ========================================================= */
const FORMSPREE_ENDPOINT = ""; // <-- paste your Formspree URL here (optional)

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

function setStatus(msg, type) {
  if (!formStatus) return;
  formStatus.textContent = msg;
  formStatus.className = "form__status" + (type ? " form__status--" + type : "");
}

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = new FormData(contactForm);
    const name = (data.get("name") || "").toString().trim();
    const email = (data.get("email") || "").toString().trim();
    const message = (data.get("message") || "").toString().trim();

    // Validation
    if (!name || !email || !message) {
      setStatus("Please fill in all fields.", "error");
      return;
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      setStatus("Please enter a valid email address.", "error");
      return;
    }

    // Option A: Formspree (true inbox delivery) when configured
    if (FORMSPREE_ENDPOINT) {
      try {
        setStatus("Sending\u2026", "");
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data,
        });
        if (res.ok) {
          contactForm.reset();
          setStatus("Thank you! Your message has been sent.", "success");
        } else {
          setStatus("Something went wrong. Please email tahseenanam55@gmail.com directly.", "error");
        }
      } catch (err) {
        setStatus("Network error. Please email tahseenanam55@gmail.com directly.", "error");
      }
      return;
    }

    // Option B: Fallback — open the visitor's email app, pre-filled
    const subject = encodeURIComponent("Portfolio enquiry from " + name);
    const body = encodeURIComponent(
      "Name: " + name + "\nEmail: " + email + "\n\n" + message
    );
    window.location.href =
      "mailto:tahseenanam55@gmail.com?subject=" + subject + "&body=" + body;
    contactForm.reset();
    setStatus(
      "Opening your email app\u2026 if nothing happens, email tahseenanam55@gmail.com directly.",
      "success"
    );
  });
}
