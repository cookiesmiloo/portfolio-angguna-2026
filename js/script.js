const sectionIds = ["home", "about", "portfolio", "education", "certifications", "contact"];
const sections = sectionIds.map((id) => document.getElementById(id));
const navLinks = [...document.querySelectorAll("[data-section-link]")];
const menuButton = document.querySelector(".menu-toggle");
const navPanel = document.querySelector(".nav-panel");
const themeButton = document.querySelector(".theme-toggle");
const dialog = document.querySelector("#project-dialog");
const toast = document.querySelector(".toast");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let toastTimer;
let pendingSection = null;
let pendingTimer;
let visibleSection = "home";

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation menu");
  navPanel.classList.remove("open");
  document.body.classList.remove("menu-open");
}

menuButton.addEventListener("click", () => {
  const willOpen = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(willOpen));
  menuButton.setAttribute(
    "aria-label",
    willOpen ? "Close navigation menu" : "Open navigation menu",
  );
  navPanel.classList.toggle("open", willOpen);
  document.body.classList.toggle("menu-open", willOpen);
});

function setTheme(theme, persist = true) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";
  themeButton.setAttribute("aria-pressed", String(isDark));
  themeButton.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  if (persist) localStorage.setItem("portfolio-theme", theme);
}

setTheme(document.documentElement.dataset.theme || "light", false);

themeButton.addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

const systemTheme = matchMedia("(prefers-color-scheme: dark)");
systemTheme.addEventListener("change", (event) => {
  if (!localStorage.getItem("portfolio-theme")) {
    setTheme(event.matches ? "dark" : "light", false);
  }
});

function setActiveSection(id, syncHash = false) {
  navLinks.forEach((link) => {
    const active = link.dataset.sectionLink === id;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });

  if (syncHash && window.location.hash !== `#${id}`) {
    history.replaceState(null, "", `#${id}`);
  }
}

function beginAnchorNavigation(id) {
  if (!sectionIds.includes(id)) return;
  clearTimeout(pendingTimer);
  pendingSection = id;
  setActiveSection(id);
  closeMenu();
  pendingTimer = setTimeout(() => {
    pendingSection = null;
    setActiveSection(visibleSection, true);
  }, 1500);
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => {
    beginAnchorNavigation(link.getAttribute("href").slice(1));
  });
});

function restoreHashPosition() {
  const requested = window.location.hash.slice(1);
  const id = sectionIds.includes(requested) ? requested : "home";

  if (requested !== id) {
    history.replaceState(null, "", `#${id}`);
  }

  beginAnchorNavigation(id);
  requestAnimationFrame(() => {
    document.getElementById(id).scrollIntoView({
      behavior: reducedMotion.matches ? "auto" : "smooth",
      block: "start",
    });
  });
}

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      visibleSection = id;

      if (pendingSection && pendingSection !== id) return;
      if (pendingSection === id) {
        clearTimeout(pendingTimer);
        pendingSection = null;
      }

      setActiveSection(id, true);
    });
  },
  {
    rootMargin: "-22% 0px -68% 0px",
    threshold: 0,
  },
);

sections.forEach((section) => sectionObserver.observe(section));

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    const filterGroup = button.closest(".filters");
    const portfolioSection = button.closest("#portfolio");
    const cards = [...portfolioSection.querySelectorAll(".project-card")];
    const selected = button.dataset.filter;
    let visibleCount = 0;

    filterGroup.querySelectorAll(".filter").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    cards.forEach((card) => {
      const visible = selected === "all" || card.dataset.category === selected;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    portfolioSection.querySelector(".empty-filter").hidden = visibleCount !== 0;
  });
});

document.querySelectorAll(".project-open").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".project-card");
    const sourceImage = card.querySelector("img");
    const dialogImage = dialog.querySelector("#dialog-image");
    dialogImage.src = sourceImage.src;
    dialogImage.alt = sourceImage.alt;
    dialog.querySelector("#dialog-category").textContent = card.querySelector(".badge").textContent;
    dialog.querySelector("#dialog-title").textContent = card.querySelector("h3").textContent;
    dialog.querySelector("#dialog-description").textContent =
      card.querySelector(".project-body > p").textContent;
    dialog.querySelector("#dialog-tools").textContent = card.querySelector("small").textContent;
    dialog.showModal();
    document.body.classList.add("dialog-open");
  });
});

function closeDialog() {
  dialog.close();
  document.body.classList.remove("dialog-open");
}

dialog.querySelector(".dialog-close").addEventListener("click", closeDialog);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
});
dialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3400);
}

document.querySelectorAll("[data-placeholder]").forEach((control) => {
  control.addEventListener("click", () => {
    const messages = {
      cv: "The CV file has not been supplied yet.",
      email: "The email address has not been supplied yet.",
      linkedin: "The LinkedIn profile URL has not been supplied yet.",
      behance: "The Behance profile URL has not been supplied yet.",
      instagram: "The Instagram profile URL has not been supplied yet.",
      whatsapp: "The WhatsApp number has not been supplied yet.",
    };
    showToast(messages[control.dataset.placeholder]);
  });
});

window.addEventListener("hashchange", restoreHashPosition);
window.addEventListener("resize", () => {
  if (window.innerWidth > 1100) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navPanel.classList.contains("open")) closeMenu();
});

restoreHashPosition();
