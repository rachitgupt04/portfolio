const nav = document.querySelector(".top-nav");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = navLinks ? [...navLinks.querySelectorAll("a")] : [];
const sectionNodes = document.querySelectorAll(".fade-in");
const allNavLinks = document.querySelectorAll(".nav-links a");
const motionToggle = document.querySelector("#motionToggle");
const profilePhoto = document.querySelector("#profilePhoto");
const profileFallback = document.querySelector("#profileFallback");
const photoWrap = document.querySelector(".profile-photo-wrap");
const hero = document.querySelector(".hero");
const rings = document.querySelector(".tech-rings");
const particles = document.querySelector(".tech-particles");

window.addEventListener("scroll", () => {
  if (nav) {
    nav.classList.toggle("scrolled", window.scrollY > 4);
  }
});

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}

allNavLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navLinks) {
      navLinks.classList.remove("open");
      if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", "false");
      }
    }
  });
});

document.addEventListener("click", (event) => {
  const clickedInsideNav = event.target.closest(".top-nav");
  if (!clickedInsideNav && navLinks) {
    navLinks.classList.remove("open");
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
    }
  }
});

if (profilePhoto && profileFallback && photoWrap) {
  profilePhoto.addEventListener("error", () => {
    photoWrap.classList.add("show-fallback");
    profileFallback.setAttribute("aria-hidden", "false");
  });
}

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
const storedMotionPref = localStorage.getItem("motionMode");
const shouldReduce =
  storedMotionPref === "off" || (storedMotionPref === null && prefersReduced.matches);
if (shouldReduce) {
  document.body.classList.add("reduced-motion");
}

if (motionToggle) {
  const syncMotionToggle = () => {
    const isReduced = document.body.classList.contains("reduced-motion");
    motionToggle.textContent = isReduced ? "Motion: Off" : "Motion: On";
    motionToggle.setAttribute("aria-pressed", isReduced ? "false" : "true");
  };

  syncMotionToggle();

  motionToggle.addEventListener("click", () => {
    document.body.classList.toggle("reduced-motion");
    const isReduced = document.body.classList.contains("reduced-motion");
    localStorage.setItem("motionMode", isReduced ? "off" : "on");
    syncMotionToggle();
  });
}

if (hero && rings && particles) {
  hero.addEventListener("mousemove", (event) => {
    if (document.body.classList.contains("reduced-motion")) {
      return;
    }
    const rect = hero.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    rings.style.transform = `translate(${x * 16}px, ${y * 16}px)`;
    particles.style.transform = `translate(${x * -10}px, ${y * -10}px)`;
  });

  hero.addEventListener("mouseleave", () => {
    rings.style.transform = "translate(0, 0)";
    particles.style.transform = "translate(0, 0)";
  });
}

const activateNavLink = () => {
  if (!navItems.length) {
    return;
  }

  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  if (currentPage === "assignment.html") {
    navItems.forEach((item) => {
      const href = item.getAttribute("href") || "";
      item.classList.toggle(
        "active",
        href === "assignment.html" || href.endsWith("assignment.html")
      );
    });
    return;
  }

  const inPageItems = navItems.filter((item) => item.getAttribute("href")?.startsWith("#"));
  let activeHash = "#about";

  inPageItems.forEach((item) => {
    const target = document.querySelector(item.getAttribute("href"));
    if (!target) {
      return;
    }
    const rect = target.getBoundingClientRect();
    if (rect.top <= 180 && rect.bottom >= 180) {
      activeHash = item.getAttribute("href");
    }
  });

  navItems.forEach((item) => {
    item.classList.toggle("active", item.getAttribute("href") === activeHash);
  });
};

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  {
    threshold: 0.18,
  }
);

sectionNodes.forEach((section) => observer.observe(section));
activateNavLink();
window.addEventListener("scroll", activateNavLink);
