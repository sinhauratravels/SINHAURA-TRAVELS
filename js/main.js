/* ==========================================================================
   SINHAURA TRAVELS — Interactive Functionality
   ========================================================================== */

(function () {
  "use strict";

  const data = window.SINHAURA_DATA;
  if (!data) return;

  const header = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  const servicesGrid = document.getElementById("servicesGrid");
  const destinationsGrid = document.getElementById("destinationsGrid");
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const experiencesGrid = document.getElementById("experiencesGrid");
  const destCheckboxesContainer = document.getElementById("destCheckboxes");

  const enquiryForm = document.getElementById("tripEnquiryForm");
  const formStatus = document.getElementById("formStatus");
  const arrivalInput = document.getElementById("arrivalDate");
  const departureInput = document.getElementById("departureDate");
  const additionalReqInput = document.getElementById("additionalRequirements");
  const whatsappFormBtn = document.getElementById("sendViaWhatsAppBtn");

  // Destination Modal Elements
  const destModal = document.getElementById("destinationModal");
  const destModalImg = document.getElementById("modalDestImg");
  const destModalRegion = document.getElementById("modalDestRegion");
  const destModalTitle = document.getElementById("modalDestTitle");
  const destModalDesc = document.getElementById("modalDestDesc");
  const destModalAttractions = document.getElementById("modalDestAttractions");
  const destModalPlanBtn = document.getElementById("modalPlanVisitBtn");
  const destModalWaBtn = document.getElementById("modalWaBtn");

  // Reviews Modal Elements
  const reviewsModal = document.getElementById("reviewsModal");
  const openReviewsBtn = document.getElementById("openReviewsModalBtn");

  /* ------------------------------------------------------------------------
     1. Sticky Header & Mobile Navigation
     ------------------------------------------------------------------------ */
  function handleScrollHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 36);
  }

  window.addEventListener("scroll", handleScrollHeader, { passive: true });
  handleScrollHeader();

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      primaryNav.classList.toggle("is-open", !expanded);
    });

    primaryNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navToggle.setAttribute("aria-expanded", "false");
        primaryNav.classList.remove("is-open");
      });
    });
  }

  // Active nav highlighting on scroll
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href");
      return id && id.startsWith("#") ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            navLinks.forEach((l) =>
              l.classList.toggle("is-active", l.getAttribute("href") === id)
            );
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  /* ------------------------------------------------------------------------
     2. Render Services, Destinations, Experiences & Form Checkboxes
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderServices() {
    if (!servicesGrid) return;
    servicesGrid.innerHTML = data.services
      .map(
        (srv) => `
      <article class="service-card">
        <div class="service-card__media">
          <img src="${escapeHtml(srv.image)}" alt="${escapeHtml(srv.alt)}" loading="lazy" />
          <span class="service-card__tag">${escapeHtml(srv.tag)}</span>
        </div>
        <div class="service-card__body">
          <h3 class="service-card__title">${escapeHtml(srv.title)}</h3>
          <p class="service-card__desc">${escapeHtml(srv.description)}</p>
          <ul class="service-card__list">
            ${srv.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
          <p class="service-card__note">${escapeHtml(srv.note)}</p>
          <a href="#plan-your-trip" class="btn btn--outline-forest btn--sm js-enquire-service" data-service="${escapeHtml(srv.title)}">
            Enquire About This Service
          </a>
        </div>
      </article>
    `
      )
      .join("");
  }

  function renderDestinations() {
    if (!destinationsGrid) return;
    destinationsGrid.innerHTML = data.destinations
      .map(
        (dest) => `
      <article class="dest-card" data-region="${escapeHtml(dest.region)}" data-dest-id="${escapeHtml(dest.id)}">
        <div class="dest-card__media">
          <img src="${escapeHtml(dest.image)}" alt="${escapeHtml(dest.alt)}" loading="lazy" />
          <span class="dest-card__region">${escapeHtml(dest.regionLabel)}</span>
        </div>
        <div class="dest-card__body">
          <h3 class="dest-card__title">${escapeHtml(dest.name)}</h3>
          <p class="dest-card__desc">${escapeHtml(dest.description)}</p>
          <p class="dest-card__attractions"><strong>Main Attractions:</strong> ${escapeHtml(dest.attractions)}</p>
          <div class="dest-card__actions">
            <button type="button" class="btn btn--outline-forest btn--sm js-explore-dest" data-dest-id="${escapeHtml(dest.id)}">
              Explore This Destination
            </button>
            <a href="#plan-your-trip" class="btn btn--gold btn--sm js-plan-dest" data-dest-name="${escapeHtml(dest.name)}">
              Plan a Visit
            </a>
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  function renderExperiences() {
    if (!experiencesGrid) return;
    experiencesGrid.innerHTML = data.experiences
      .map(
        (exp) => `
      <article class="exp-card ${exp.featured ? "exp-card--featured" : ""}">
        <div class="exp-card__media">
          <img src="${escapeHtml(exp.image)}" alt="${escapeHtml(exp.alt)}" loading="lazy" />
          <span class="exp-card__badge">${escapeHtml(exp.badge)}</span>
        </div>
        <div class="exp-card__body">
          <h3 class="exp-card__title">${escapeHtml(exp.title)}</h3>
          <p class="exp-card__desc">${escapeHtml(exp.description)}</p>
          <p class="exp-card__custom">Customised to your dates, group size, pace &amp; preferences</p>
          <a href="#plan-your-trip" class="btn btn--gold btn--sm js-enquire-exp" data-exp-title="${escapeHtml(exp.title)}" data-exp-dests="${escapeHtml(exp.destinations.join("|"))}">
            Request Customised Package
          </a>
        </div>
      </article>
    `
      )
      .join("");
  }

  function renderDestinationCheckboxes() {
    if (!destCheckboxesContainer) return;
    destCheckboxesContainer.innerHTML = data.destinations
      .map(
        (dest) => `
      <label class="check-pill">
        <input type="checkbox" name="Preferred Destinations" value="${escapeHtml(dest.name)}" />
        <span>${escapeHtml(dest.name)}</span>
      </label>
    `
      )
      .join("");
  }

  renderServices();
  renderDestinations();
  renderExperiences();
  renderDestinationCheckboxes();

  /* ------------------------------------------------------------------------
     3. Destination Region Filter
     ------------------------------------------------------------------------ */
  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const region = btn.getAttribute("data-filter");
      filterButtons.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });

      const cards = destinationsGrid.querySelectorAll(".dest-card");
      cards.forEach(function (card) {
        const match = region === "all" || card.getAttribute("data-region") === region;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  /* ------------------------------------------------------------------------
     4. Pre-fill Helper (Destinations / Services / Experiences -> Form)
     ------------------------------------------------------------------------ */
  function selectDestinationCheckboxes(names) {
    if (!destCheckboxesContainer) return;
    const boxes = destCheckboxesContainer.querySelectorAll('input[type="checkbox"]');
    boxes.forEach((box) => {
      if (names.includes(box.value)) {
        box.checked = true;
      }
    });
  }

  function appendNoteToRequirements(note) {
    if (!additionalReqInput) return;
    const existing = additionalReqInput.value.trim();
    if (!existing.includes(note)) {
      additionalReqInput.value = existing ? existing + "\n" + note : note;
    }
  }

  document.addEventListener("click", function (e) {
    const planDest = e.target.closest(".js-plan-dest");
    if (planDest) {
      const name = planDest.getAttribute("data-dest-name");
      if (name) {
        selectDestinationCheckboxes([name]);
        appendNoteToRequirements("Interested in visiting: " + name);
      }
      return;
    }

    const expBtn = e.target.closest(".js-enquire-exp");
    if (expBtn) {
      const title = expBtn.getAttribute("data-exp-title");
      const dests = (expBtn.getAttribute("data-exp-dests") || "").split("|").filter(Boolean);
      if (dests.length) selectDestinationCheckboxes(dests);
      if (title) appendNoteToRequirements("Interested in experience: " + title);
      return;
    }

    const srvBtn = e.target.closest(".js-enquire-service");
    if (srvBtn) {
      const title = srvBtn.getAttribute("data-service");
      if (title) appendNoteToRequirements("Service enquiry: " + title);
      return;
    }

    const exploreBtn = e.target.closest(".js-explore-dest");
    if (exploreBtn) {
      const id = exploreBtn.getAttribute("data-dest-id");
      const dest = data.destinations.find((d) => d.id === id);
      if (dest) openDestinationModal(dest);
    }
  });

  /* ------------------------------------------------------------------------
     5. Modals (Destination Details & Guest Reviews)
     ------------------------------------------------------------------------ */
  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.add("is-open");
    modalEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove("is-open");
    modalEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function openDestinationModal(dest) {
    if (!destModal) return;
    destModalImg.src = dest.image;
    destModalImg.alt = dest.alt;
    destModalRegion.textContent = dest.regionLabel;
    destModalTitle.textContent = dest.name;
    destModalDesc.textContent = dest.description;
    destModalAttractions.innerHTML =
      "<strong>Main Attractions:</strong> " + escapeHtml(dest.attractions);

    destModalPlanBtn.setAttribute("data-dest-name", dest.name);
    const waText = encodeURIComponent(
      "Hello SINHAURA TRAVELS! I would like to include " +
        dest.name +
        " in my Sri Lanka travel itinerary."
    );
    destModalWaBtn.href = data.whatsappBase + "?text=" + waText;

    openModal(destModal);
  }

  if (destModalPlanBtn) {
    destModalPlanBtn.addEventListener("click", function () {
      const name = destModalPlanBtn.getAttribute("data-dest-name");
      if (name) {
        selectDestinationCheckboxes([name]);
        appendNoteToRequirements("Interested in visiting: " + name);
      }
      closeModal(destModal);
    });
  }

  if (openReviewsBtn) {
    openReviewsBtn.addEventListener("click", function () {
      openModal(reviewsModal);
    });
  }

  document.querySelectorAll(".modal-backdrop").forEach(function (backdrop) {
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop || e.target.closest(".js-modal-close")) {
        closeModal(backdrop);
      }
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop.is-open").forEach(closeModal);
    }
  });

  /* ------------------------------------------------------------------------
     6. Enquiry Form Validation, Email Dispatch & WhatsApp Builder
     ------------------------------------------------------------------------ */
  if (arrivalInput) {
    const todayIso = new Date().toISOString().split("T")[0];
    arrivalInput.min = todayIso;
    arrivalInput.addEventListener("change", function () {
      if (departureInput && arrivalInput.value) {
        departureInput.min = arrivalInput.value;
        if (departureInput.value && departureInput.value < arrivalInput.value) {
          departureInput.value = arrivalInput.value;
        }
      }
    });
  }

  function collectFormSummary() {
    const fd = new FormData(enquiryForm);
    const selectedDests = fd.getAll("Preferred Destinations");
    return {
      fullName: (fd.get("Full Name") || "").toString().trim(),
      email: (fd.get("Email Address") || "").toString().trim(),
      whatsapp: (fd.get("WhatsApp Number") || "").toString().trim(),
      nationality: (fd.get("Nationality") || "").toString().trim(),
      arrival: (fd.get("Arrival Date") || "").toString().trim(),
      departure: (fd.get("Departure Date") || "").toString().trim(),
      adults: (fd.get("Number of Adults") || "2").toString().trim(),
      children: (fd.get("Number of Children") || "0").toString().trim(),
      destinations: selectedDests.length ? selectedDests.join(", ") : "Flexible / Open to recommendations",
      transport: (fd.get("Type of Transportation") || "").toString().trim(),
      accommodation: (fd.get("Accommodation Preference") || "").toString().trim(),
      budget: (fd.get("Estimated Budget") || "").toString().trim() || "To be discussed",
      requirements: (fd.get("Additional Requirements") || "").toString().trim() || "None specified"
    };
  }

  function buildWhatsAppSummary(s) {
    return (
      "Hello SINHAURA TRAVELS! I would like to request a personalised Sri Lanka travel plan.\n\n" +
      "*Guest Details*\n" +
      "Name: " + (s.fullName || "-") + "\n" +
      "Email: " + (s.email || "-") + "\n" +
      "WhatsApp: " + (s.whatsapp || "-") + "\n" +
      "Nationality: " + (s.nationality || "-") + "\n\n" +
      "*Trip Preferences*\n" +
      "Arrival: " + (s.arrival || "-") + "\n" +
      "Departure: " + (s.departure || "-") + "\n" +
      "Travellers: " + s.adults + " Adult(s), " + s.children + " Child(ren)\n" +
      "Preferred Destinations: " + s.destinations + "\n" +
      "Transportation: " + (s.transport || "-") + "\n" +
      "Accommodation: " + (s.accommodation || "-") + "\n" +
      "Estimated Budget: " + s.budget + "\n" +
      "Additional Requirements: " + s.requirements
    );
  }

  function showFormStatus(type, htmlContent) {
    if (!formStatus) return;
    formStatus.className = "form-status is-visible form-status--" + type;
    formStatus.innerHTML = htmlContent;
    formStatus.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  if (whatsappFormBtn && enquiryForm) {
    whatsappFormBtn.addEventListener("click", function () {
      const summary = collectFormSummary();
      const text = encodeURIComponent(buildWhatsAppSummary(summary));
      window.open(data.whatsappBase + "?text=" + text, "_blank", "noopener");
    });
  }

  if (enquiryForm) {
    enquiryForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      if (!enquiryForm.checkValidity()) {
        enquiryForm.reportValidity();
        return;
      }

      const summary = collectFormSummary();
      if (summary.departure && summary.arrival && summary.departure < summary.arrival) {
        showFormStatus(
          "error",
          "<strong>Please check your travel dates:</strong> Your departure date should be on or after your arrival date."
        );
        return;
      }

      const submitBtn = enquiryForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.textContent : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "SENDING ENQUIRY...";
      }

      const waUrl = data.whatsappBase + "?text=" + encodeURIComponent(buildWhatsAppSummary(summary));
      const mailSubject = encodeURIComponent("Sri Lanka Travel Plan Enquiry - " + summary.fullName);
      const mailBody = encodeURIComponent(buildWhatsAppSummary(summary));
      const mailtoUrl = "mailto:" + data.email + "?subject=" + mailSubject + "&body=" + mailBody;

      try {
        // Static-host friendly email forwarding via FormSubmit AJAX endpoint
        const payload = new FormData(enquiryForm);
        payload.set("Preferred Destinations", summary.destinations);
        payload.append("_subject", "New Sri Lanka Travel Enquiry from " + summary.fullName);
        payload.append("_captcha", "false");
        payload.append("_template", "table");

        const response = await fetch("https://formsubmit.co/ajax/" + data.email, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: payload
        });

        if (response.ok) {
          showFormStatus(
            "success",
            "<strong>Thank you, " +
              escapeHtml(summary.fullName) +
              "!</strong> Your personalised travel plan request has been sent to SINHAURA TRAVELS (<code>" +
              escapeHtml(data.email) +
              "</code>). We will reply shortly.<br><br>" +
              "Want an even faster reply? <a href=\"" +
              waUrl +
              "\" target=\"_blank\" rel=\"noopener\" style=\"text-decoration:underline;font-weight:600;\">Send this same itinerary summary on WhatsApp</a>."
          );
          enquiryForm.reset();
        } else {
          throw new Error("Remote form service returned status " + response.status);
        }
      } catch (_err) {
        // Graceful offline / local file:// fallback so visitor is never stuck
        showFormStatus(
          "success",
          "<strong>Your travel plan summary is ready, " +
            escapeHtml(summary.fullName) +
            ".</strong> Choose how you would like to deliver it directly to SINHAURA TRAVELS:<br><br>" +
            "<a href=\"" +
            waUrl +
            "\" target=\"_blank\" rel=\"noopener\" class=\"btn btn--whatsapp btn--sm\" style=\"margin-right:8px;margin-bottom:6px;\">Send via WhatsApp (+94 70 100 1078)</a>" +
            "<a href=\"" +
            mailtoUrl +
            "\" class=\"btn btn--outline-forest btn--sm\" style=\"margin-bottom:6px;\">Open in Email App (" +
            escapeHtml(data.email) +
            ")</a>"
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  }
})();
