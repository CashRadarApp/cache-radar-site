
(() => {
  "use strict";

  // ==========================================
  // INTRODUCTION ANIMÉE
  // ==========================================

  const intro = document.querySelector("#intro");
  const introSkip = document.querySelector("#intro-skip");
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (intro) {
    const storageKey = "cacheRadarIntroSeen";
    let alreadySeen = false;

    try {
      alreadySeen = sessionStorage.getItem(storageKey) === "true";
    } catch (error) {
      // Le site reste fonctionnel si le stockage est indisponible.
    }

    const hideIntroImmediately = () => {
      intro.classList.add("is-hidden");
      intro.setAttribute("aria-hidden", "true");
      intro.hidden = true;
      document.body.classList.remove("intro-active");

      if ("inert" in intro) intro.inert = true;
    };

    if (alreadySeen) {
      hideIntroImmediately();
    } else {
      document.body.classList.add("intro-active");
      intro.setAttribute("aria-hidden", "false");

      if ("inert" in intro) intro.inert = false;

      let introClosed = false;

      const closeIntro = () => {
        if (introClosed) return;
        introClosed = true;

        try {
          sessionStorage.setItem(storageKey, "true");
        } catch (error) {
          // Pas de blocage si le stockage est indisponible.
        }

        intro.classList.add("intro-exit");
        document.body.classList.remove("intro-active");

        if (introSkip) {
          introSkip.disabled = true;
        }

        window.setTimeout(() => {
          intro.classList.add("is-hidden");
          intro.setAttribute("aria-hidden", "true");
          intro.hidden = true;

          if ("inert" in intro) intro.inert = true;
        }, reduceMotion ? 0 : 700);
      };

      if (introSkip) {
        introSkip.addEventListener("click", closeIntro);
      }

      // Durée de l'introduction avant l'arrivée sur le site.
      window.setTimeout(closeIntro, reduceMotion ? 1000 : 4800);
    }
  }

  // ==========================================
  // MENU MOBILE
  // ==========================================

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (menuButton && nav) {
    const closeMenu = () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    };

    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        nav.classList.contains("open") &&
        !nav.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  // ==========================================
  // FAQ : UNE SEULE RÉPONSE OUVERTE
  // ==========================================

  const faqItems = document.querySelectorAll(".faq-list details");

  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;

      faqItems.forEach((other) => {
        if (other !== item) {
          other.open = false;
        }
      });
    });
  });

  // ==========================================
  // ANNÉE AUTOMATIQUE
  // ==========================================

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // ==========================================
  // ANIMATIONS AU DÉFILEMENT
  // ==========================================

  if (!reduceMotion && "IntersectionObserver" in window) {
    const elements = document.querySelectorAll(
      [
        ".feature-card",
        ".step",
        ".vip-panel",
        ".trust-card",
        ".faq-list details",
        ".final-cta",
        ".experience-card",
        ".quiz-card",
        ".progress-card",
        ".referral-card",
        ".section-heading"
      ].join(",")
    );

    elements.forEach((element) => {
      element.classList.add("reveal-pending");
    });

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });
  }
})();
