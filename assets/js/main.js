
import './menu.js';

class General {
  constructor() {
    this.testVariable = 'script working';
    this.init();
  }

  init() {
    // For test purposes only
    console.log(this.testVariable);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new General();
});


/* =========================================
   LA JUNTA_ARCHIVE — EDITORIAL LEGAL PAGES
   Privacy Policy + Imprint

   Desktop: sticky section index
   Mobile: compact sticky navigation
========================================= */

(() => {

  function initLegalPage() {

    /* =========================================
       1. DETECT LEGAL PAGE
    ========================================= */

    const slug = window.location.pathname
      .split("/")
      .filter(Boolean)
      .pop();

    if (!["privacy-policy", "imprint"].includes(slug)) {
      return;
    }

    const isImprint = slug === "imprint";

    const page = document.querySelector(
      "#main .text_1col"
    );

    if (!page || page.dataset.legalEnhanced === "true") {
      return;
    }


    /* =========================================
       2. FIND EXISTING ACF CONTENT
    ========================================= */

    const column = page.querySelector(
      ".row > .col-lg-10"
    );

    const row = column?.closest(".row");
    const container = row?.parentElement;
    const rte = column?.querySelector(".rte");

    const originalTitle = column?.querySelector(
      ":scope > h2"
    );

    if (!column || !row || !container || !rte) {
      return;
    }

    const originalNodes = Array.from(rte.children);

    const sectionPattern = /^\s*\d{1,2}\.\s*/;

    const headings = originalNodes.filter(
      (element) =>
        /^H[2-4]$/.test(element.tagName) &&
        sectionPattern.test(element.textContent)
    );

    if (!headings.length) {
      return;
    }


    /* =========================================
       3. ACTIVATE EDITORIAL LAYOUT
    ========================================= */

    page.dataset.legalEnhanced = "true";

    document.body.classList.add("la-legal-page");

    page.classList.add("legal-page");
    container.classList.add("legal-page__container");
    row.classList.add("legal-page__layout");
    column.classList.add("legal-page__body");


    /* =========================================
       4. CREATE EDITORIAL HERO
    ========================================= */

    const hero = document.createElement("header");

    hero.className = "legal-page__hero";
    hero.id = "legal-top";

    const legalNumber = isImprint ? "002" : "001";

    hero.innerHTML = `
      <div class="legal-page__meta">
        <span>
          LA JUNTA_ARCHIVE © ${new Date().getFullYear()}
        </span>
        <span>LEGAL / ${legalNumber}</span>
      </div>

      <p class="legal-page__eyebrow">
        INFORMATION & TRANSPARENCY
      </p>
    `;

    /* Main title */

    const title = document.createElement("h1");

    title.className = "legal-page__title";

    const fallbackTitle = isImprint
      ? "Imprint"
      : "Privacy Policy";

    title.textContent = (
      originalTitle?.textContent.trim() || fallbackTitle
    ).replace(/\.$/, "") + ".";

    hero.appendChild(title);

    /* Editorial subtitle */

    const description = document.createElement("p");

    description.className = "legal-page__description";

    description.textContent = isImprint
      ? "Legal information and editorial responsibility."
      : "How we collect, use and protect information.";

    hero.appendChild(description);

    /* Remove duplicate original heading */

    originalTitle?.remove();

    /* Insert hero above content */

    container.insertBefore(hero, row);


    /* =========================================
       5. CREATE DESKTOP SECTION NAVIGATION
    ========================================= */

    const nav = document.createElement("nav");

    nav.className = "legal-page__index";

    nav.setAttribute(
      "aria-label",
      isImprint
        ? "Imprint sections"
        : "Privacy Policy sections"
    );

    const totalSections = String(
      headings.length
    ).padStart(2, "0");

    /* Index label */

    const label = document.createElement("p");

    label.className = "legal-page__index-label";

    label.textContent =
      `INDEX / ${totalSections} SECTIONS`;

    /* Section list */

    const list = document.createElement("ol");

    list.className = "legal-page__index-list";

    /* Desktop back-to-top link */

    const back = document.createElement("a");

    back.className = "legal-page__back";
    back.href = "#legal-top";
    back.textContent = "BACK TO TOP ↑";


    /* =========================================
       6. CREATE MOBILE STICKY NAVIGATION
    ========================================= */

    const mobileControls = document.createElement("div");

    mobileControls.className =
      "legal-page__mobile-controls";

    /* Section selector */

    const mobileSelect = document.createElement("select");

    mobileSelect.className =
      "legal-page__mobile-select";

    mobileSelect.setAttribute(
      "aria-label",
      "Jump to a legal section"
    );

    /* Scroll to page footer */

    const endLink = document.createElement("a");

    endLink.className =
      "legal-page__mobile-action";

    endLink.href = "#colophon";
    endLink.textContent = "END ↓";

    endLink.setAttribute(
      "aria-label",
      "Go to the page footer"
    );

    /* Scroll to page top */

    const topLink = document.createElement("a");

    topLink.className =
      "legal-page__mobile-action";

    topLink.href = "#legal-top";
    topLink.textContent = "TOP ↑";

    topLink.setAttribute(
      "aria-label",
      "Back to the top of the page"
    );

    mobileControls.append(
      mobileSelect,
      endLink,
      topLink
    );

    /* Assemble complete navigation */

    nav.append(
      label,
      list,
      back,
      mobileControls
    );

    row.prepend(nav);


    /* =========================================
       7. ORGANIZE CONTENT INTO SECTIONS
    ========================================= */

    const headingSet = new Set(headings);

    const sections = [];
    const navigationLinks = [];

    let currentSection = null;
    let sectionIndex = 0;

    originalNodes.forEach((node) => {

      if (headingSet.has(node)) {

        sectionIndex += 1;

        const number = String(
          sectionIndex
        ).padStart(2, "0");

        /* Remove original heading number */

        const cleanTitle = node.textContent
          .replace(sectionPattern, "")
          .trim();

        /* Create semantic section */

        currentSection = document.createElement(
          "section"
        );

        currentSection.className =
          "legal-page__section";

        currentSection.id =
          `legal-section-${number}`;

        /* Section eyebrow */

        const eyebrow = document.createElement("span");

        eyebrow.className =
          "legal-page__section-number";

        eyebrow.textContent =
          `SECTION ${number} / ${totalSections}`;

        /* Reuse original heading */

        node.textContent = cleanTitle;

        node.classList.add(
          "legal-page__section-title"
        );

        currentSection.append(
          eyebrow,
          node
        );

        rte.appendChild(currentSection);

        sections.push(currentSection);


        /* =====================================
           DESKTOP INDEX ITEM
        ===================================== */

        const item = document.createElement("li");

        const link = document.createElement("a");

        const linkNumber = document.createElement(
          "span"
        );

        const linkText = document.createElement(
          "span"
        );

        link.href =
          `#legal-section-${number}`;

        linkNumber.className =
          "legal-page__index-number";

        linkNumber.textContent = number;

        linkText.textContent = cleanTitle;

        link.append(
          linkNumber,
          linkText
        );

        item.appendChild(link);
        list.appendChild(item);

        navigationLinks.push(link);


        /* =====================================
           MOBILE SELECT OPTION
        ===================================== */

        const option = document.createElement("option");

        option.value =
          `legal-section-${number}`;

        option.textContent =
          `${number} — ${cleanTitle}`;

        mobileSelect.appendChild(option);

      } else if (currentSection) {

        /* Keep all original content */

        currentSection.appendChild(node);

      }

    });


    /* =========================================
       8. SCROLL BEHAVIOR
    ========================================= */

    function prefersReducedMotion() {
      return window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
    }

    function scrollToElement(element) {
      if (!element) {
        return;
      }

      element.scrollIntoView({
        behavior: prefersReducedMotion()
          ? "auto"
          : "smooth",
        block: "start"
      });
    }


    /* =========================================
       9. MOBILE SECTION SELECTOR
    ========================================= */

    mobileSelect.addEventListener("change", () => {

      const target = document.getElementById(
        mobileSelect.value
      );

      scrollToElement(target);

    });


    /* =========================================
       10. END AND TOP BUTTONS
    ========================================= */

    endLink.addEventListener("click", (event) => {

      const footer = document.getElementById(
        "colophon"
      );

      if (!footer) {
        return;
      }

      event.preventDefault();

      scrollToElement(footer);

    });

    topLink.addEventListener("click", (event) => {

      event.preventDefault();

      scrollToElement(hero);

    });


    /* =========================================
       11. AUTOMATIC ACTIVE SECTION TRACKING
    ========================================= */

    function syncActiveSection() {

      if (!sections.length) {
        return;
      }

      const navHeight = nav.getBoundingClientRect().height;

      const threshold = window.matchMedia(
        "(max-width: 900px)"
      ).matches
        ? navHeight + 30
        : 140;

      let activeSection = sections[0];

      sections.forEach((section) => {

        const position = section.getBoundingClientRect();

        if (position.top <= threshold) {
          activeSection = section;
        }

      });

      /* Update mobile dropdown */

      if (mobileSelect.value !== activeSection.id) {
        mobileSelect.value = activeSection.id;
      }

      /* Update desktop navigation accessibility */

      navigationLinks.forEach((link) => {

        const isActive =
          link.getAttribute("href") ===
          `#${activeSection.id}`;

        if (isActive) {

          link.setAttribute(
            "aria-current",
            "location"
          );

        } else {

          link.removeAttribute("aria-current");

        }

      });

    }


    /* =========================================
       12. OPTIMIZED SCROLL LISTENER
    ========================================= */

    let scrollScheduled = false;

    function scheduleNavigationSync() {

      if (scrollScheduled) {
        return;
      }

      scrollScheduled = true;

      window.requestAnimationFrame(() => {

        syncActiveSection();

        scrollScheduled = false;

      });

    }

    window.addEventListener(
      "scroll",
      scheduleNavigationSync,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      scheduleNavigationSync
    );

    /* Set initial active section */

    syncActiveSection();

  }


  /* =========================================
     13. INITIALIZE WHEN DOM IS READY
  ========================================= */

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initLegalPage
    );

  } else {

    initLegalPage();

  }

})();
