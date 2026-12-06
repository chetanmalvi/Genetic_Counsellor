/**
 * GENESIS Genetic Counselling — Frontend Interactions & Booking Validation
 * Author: Aryan Shah
 * Date: 2026-11-30
 */

const BOOKING_API_URL = "https://script.google.com/macros/s/AKfycbxRJzGneh_1sBBCPPGwlARV5f-1bMkjrgBdZzX38KM3BZhpMfsVl3xruqXa8GrF2XN05g/exec";
const MAX_ADVANCE_DAYS = 60;

const TIME_SLOTS = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
  "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM",
  "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM"
];

const services = [
  {
    title: "Carrier Screening Counselling",
    description: "Identify whether you carry gene variants for inherited conditions that could be passed on to future children.",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`
  },
  {
    title: "Pre-marital Counselling",
    description: "Evaluate shared family health history and inherited risks before marriage to support informed future planning.",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
  },
  {
    title: "Pre-conception Counselling",
    description: "Assess genetic factors, carrier status and reproductive options before planning a pregnancy.",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>`
  },
  {
    title: "Pre-natal Counselling",
    description: "Guidance through screening results, ultrasound findings and diagnostic testing options during pregnancy.",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`
  },
  {
    title: "Pre-test Counselling",
    description: "Understand which genetic test fits your clinical history, along with its accuracy, scope and limitations.",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`
  },
  {
    title: "Post-test Counselling",
    description: "Clear, compassionate explanation of positive, negative or uncertain genetic reports and next medical steps.",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`
  }
];

const areas = [
  "Cardiovascular", "Gastrointestinal", "Endocrinological", "Neuro-muscular",
  "Nephrological", "Reproductive", "Skeletal & Connective Tissue", "ENT",
  "Paediatrics", "Hepatological", "Dermatological", "Haematological",
  "Metabolic", "Immunological"
];

const focusAreas = [
  "Early & Late Onset Diseases", "Rare Diseases", "Oncology",
  "Birth Defects", "Dysmorphic Features", "Cytogenetic Disorders"
];

const conditions = [
  { name: "Down Syndrome", category: "Chromosomal", description: "A chromosomal condition involving an additional copy of chromosome 21." },
  { name: "Turner Syndrome", category: "Chromosomal", description: "A condition involving complete or partial absence of one X chromosome." },
  { name: "Klinefelter Syndrome", category: "Chromosomal", description: "A chromosomal variation commonly involving an additional X chromosome." },
  { name: "Trisomy 13", category: "Chromosomal", description: "A chromosomal condition involving an additional copy of chromosome 13." },
  { name: "Trisomy 18", category: "Chromosomal", description: "A chromosomal condition involving an additional copy of chromosome 18." },
  { name: "Parkinson’s Disease", category: "Neurological", description: "A neurological disorder with genetic contributors in some cases." },
  { name: "Alzheimer’s Disease", category: "Neurological", description: "A neurodegenerative condition with genetic factors in certain forms." },
  { name: "Autism", category: "Neurological", description: "A neurodevelopmental condition with complex genetic contributions." },
  { name: "Duchenne Muscular Dystrophy (DMD)", category: "Neurological", description: "An inherited neuromuscular disorder linked to changes in the DMD gene." },
  { name: "Spinal Muscular Atrophy (SMA)", category: "Neurological", description: "An inherited neuromuscular disorder commonly involving the SMN1 gene." },
  { name: "NOTCH2NLC-related Disorder", category: "Neurological", description: "A disorder associated with repeat expansions in NOTCH2NLC." },
  { name: "Sickle Cell Disease", category: "Haematological", description: "An inherited haemoglobin disorder affecting red blood cells." },
  { name: "Cystic Fibrosis", category: "Metabolic", description: "An inherited condition involving CFTR gene changes." },
  { name: "Tay-Sachs Disease", category: "Metabolic", description: "An inherited metabolic disorder associated with HEXA gene changes." },
  { name: "Marfan Syndrome", category: "Other", description: "An inherited connective tissue condition often involving FBN1." },
  { name: "Retinitis Pigmentosa", category: "Other", description: "A group of inherited retinal disorders." },
  { name: "Neurofibromatosis Type 1", category: "Other", description: "An inherited condition associated with changes in the NF1 gene." },
  { name: "Familial Hypercholesterolemia", category: "Other", description: "An inherited condition associated with high LDL cholesterol." },
  { name: "Hereditary Cancer", category: "Other", description: "Some inherited gene variants increase the risk of certain cancers." }
];

const faqs = [
  ["What is genetic counselling?", "It is a process of understanding genetic risks, testing options and results to support informed healthcare decisions."],
  ["Who should consider genetic counselling?", "Individuals or families with a personal or family history of inherited conditions, or those considering genetic testing or reproductive screening, may find counselling helpful."],
  ["Are online consultations available?", "Yes. 30-minute online consultations can be booked directly through the appointment form above."],
  ["Does genetic counselling mean I need a genetic test?", "No. Counselling helps you understand whether testing is appropriate and its potential benefits, limitations and possible outcomes."]
];

function renderServices() {
  const container = document.getElementById("serviceCards");
  const select = document.getElementById("service");
  if (!container || !select) return;

  container.innerHTML = services.map(service => `
    <article class="feature-card service-card">
      <span class="feature-icon" aria-hidden="true">${service.icon}</span>
      <h3>${service.title}</h3>
      <p>${service.description}</p>
    </article>`).join("");

  services.forEach(service => {
    const option = document.createElement("option");
    option.value = service.title;
    option.textContent = service.title;
    select.appendChild(option);
  });
}

function renderAreas() {
  const areaGrid = document.getElementById("areaGrid");
  const focusList = document.getElementById("focusList");
  const dotIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="4"/></svg>`;

  if (areaGrid) {
    areaGrid.innerHTML = areas.map(area =>
      `<div class="area-item">${dotIcon}<span>${area}</span></div>`).join("");
  }
  if (focusList) {
    focusList.innerHTML = focusAreas.map(area =>
      `<span class="pill">${area}</span>`).join("");
  }
}

let activeFilter = "All";

function initConditionFilters() {
  const filters = document.getElementById("conditionFilters");
  if (!filters) return;

  const categories = ["All", "Chromosomal", "Neurological", "Haematological", "Metabolic", "Other"];
  filters.innerHTML = categories.map(category =>
    `<button type="button" class="filter-button ${category === activeFilter ? "active" : ""}" data-filter="${category}" aria-pressed="${category === activeFilter}">${category}</button>`
  ).join("");

  filters.addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    activeFilter = button.dataset.filter;

    filters.querySelectorAll("[data-filter]").forEach(btn => {
      const isSelected = btn.dataset.filter === activeFilter;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    renderConditionCards();
  });

  renderConditionCards();
}

function renderConditionCards() {
  const container = document.getElementById("conditionCards");
  if (!container) return;

  const visible = conditions.filter(c => activeFilter === "All" || c.category === activeFilter);
  container.innerHTML = visible.map(condition => `
    <article class="feature-card condition-card">
      <span class="pill">${condition.category}</span>
      <h3>${condition.name}</h3>
      <p>${condition.description}</p>
      <a class="condition-link" href="#booking" data-condition="${condition.name}">Discuss with counsellor →</a>
    </article>`).join("");
}

function setupConditionPrefill() {
  const cards = document.getElementById("conditionCards");
  const symptoms = document.getElementById("symptoms");
  if (!cards || !symptoms) return;

  cards.addEventListener("click", event => {
    const link = event.target.closest("[data-condition]");
    if (!link) return;
    const conditionName = link.dataset.condition;
    if (!symptoms.value.trim() || symptoms.dataset.autofilled === "true") {
      symptoms.value = `I would like to discuss ${conditionName}.`;
      symptoms.dataset.autofilled = "true";
    }
  });

  symptoms.addEventListener("input", () => {
    symptoms.dataset.autofilled = "false";
  });
}

function renderFaqs() {
  const list = document.getElementById("faqList");
  if (!list) return;

  list.innerHTML = faqs.map(([question, answer], index) => `
    <article class="faq-item">
      <button class="faq-question" type="button" aria-expanded="false" aria-controls="faq-answer-${index}">
        <span>${question}</span><span class="faq-symbol" aria-hidden="true">＋</span>
      </button>
      <div class="faq-answer" id="faq-answer-${index}">${answer}</div>
    </article>`).join("");
}

function setupNavigation() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  if (!toggle || !nav) return;

  const closeNav = () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeNav));

  document.addEventListener("click", event => {
    if (nav.classList.contains("open") && !nav.contains(event.target) && !toggle.contains(event.target)) {
      closeNav();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      closeNav();
      toggle.focus();
    }
  });
}

function setupFaqs() {
  const list = document.getElementById("faqList");
  if (!list) return;

  list.addEventListener("click", event => {
    const button = event.target.closest(".faq-question");
    if (!button) return;
    const item = button.closest(".faq-item");
    const isOpen = item.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
  });
}

function setupChat() {
  const button = document.getElementById("chatButton");
  const panel = document.getElementById("chatPanel");
  const close = document.getElementById("chatClose");
  const chatBook = document.getElementById("chatBook");
  if (!button || !panel || !close) return;

  const closePanel = () => {
    panel.classList.remove("open");
    button.setAttribute("aria-expanded", "false");
  };

  button.addEventListener("click", () => {
    const isOpen = panel.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
  });

  close.addEventListener("click", closePanel);
  chatBook?.addEventListener("click", closePanel);

  document.addEventListener("click", event => {
    if (panel.classList.contains("open") && !panel.contains(event.target) && !button.contains(event.target)) {
      closePanel();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && panel.classList.contains("open")) {
      closePanel();
      button.focus();
    }
  });
}

function setupBookingForm() {
  const form = document.getElementById("bookingForm");
  const dateInput = document.getElementById("date");
  const timeSelect = document.getElementById("time");
  const message = document.getElementById("formMessage");
  const submitBtn = form?.querySelector(".submit-button");
  if (!form || !dateInput || !timeSelect || !message || !submitBtn) return;

  // Populate 30-minute time slots
  TIME_SLOTS.forEach(slot => {
    const opt = document.createElement("option");
    opt.value = slot;
    opt.textContent = slot;
    opt.dataset.label = slot;
    timeSelect.appendChild(opt);
  });
  const slotOptions = Array.from(timeSelect.options).slice(1);

  // Set min (today) and max (+60 days) dates in local timezone
  const toLocalISO = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const today = new Date();
  const maxDate = new Date(today.getTime() + MAX_ADVANCE_DAYS * 86400000);
  dateInput.min = toLocalISO(today);
  dateInput.max = toLocalISO(maxDate);

  const isValidPhone = val => /^(91|0)?[6-9]\d{9}$/.test(val.replace(/[\s\-()]/g, "").replace(/^\+/, ""));

  const setFieldError = (input, text) => {
    const wrapper = input.closest(".form-field") || input.closest(".consent");
    if (!wrapper) return;
    let err = wrapper.querySelector(".field-error");
    if (text) {
      input.classList.add("invalid");
      if (!err) {
        err = document.createElement("span");
        err.className = "field-error";
        wrapper.appendChild(err);
      }
      err.textContent = text;
    } else {
      input.classList.remove("invalid");
      if (err) err.remove();
    }
  };

  function validateForm() {
    let firstInvalid = null;
    const check = (el, condition, errMsg) => {
      setFieldError(el, condition ? "" : errMsg);
      if (!condition && !firstInvalid) firstInvalid = el;
    };

    const nameEl = form.elements.name;
    const phoneEl = form.elements.phone;
    const waEl = form.elements.whatsapp;
    const emailEl = form.elements.email;
    const serviceEl = form.elements.service;
    const timeEl = form.elements.time;
    const symptomsEl = form.elements.symptoms;
    const consentEl = form.querySelector('.consent input[type="checkbox"]');

    check(nameEl, /^[a-zA-Z][a-zA-Z\s.'-]{1,79}$/.test(nameEl.value.trim()), "Enter a valid full name (letters only, min 2 characters).");
    check(phoneEl, isValidPhone(phoneEl.value.trim()), "Enter a valid 10-digit Indian mobile number.");
    check(waEl, !waEl.value.trim() || isValidPhone(waEl.value.trim()), "Enter a valid 10-digit WhatsApp number or leave blank.");
    check(emailEl, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailEl.value.trim()), "Enter a valid email address.");
    check(serviceEl, Boolean(serviceEl.value), "Please select a consultation type.");
    check(dateInput, Boolean(dateInput.value) && dateInput.value >= dateInput.min && dateInput.value <= dateInput.max, `Select a date between today and the next ${MAX_ADVANCE_DAYS} days.`);
    check(timeEl, Boolean(timeEl.value), "Please select an available 30-minute time slot.");
    check(symptomsEl, symptomsEl.value.trim().length >= 10 && symptomsEl.value.trim().length <= 1000, "Please describe your concern (at least 10 characters).");
    check(consentEl, consentEl.checked, "Please accept the consent checkbox to proceed.");

    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }
    return true;
  }

  const clearOnInteract = e => {
    if (e.target.matches("input, select, textarea")) setFieldError(e.target, "");
  };
  form.addEventListener("input", clearOnInteract);
  form.addEventListener("change", clearOnInteract);

  async function refreshAvailableSlots(selectedDate) {
    if (!selectedDate || !BOOKING_API_URL || BOOKING_API_URL.includes("PASTE_YOUR_WEB_APP_URL_HERE")) return;

    const placeholder = timeSelect.options[0];
    timeSelect.disabled = true;
    timeSelect.value = "";
    placeholder.textContent = "Checking availability...";
    slotOptions.forEach(opt => {
      opt.disabled = false;
      opt.textContent = opt.dataset.label;
    });

    try {
      const res = await fetch(`${BOOKING_API_URL}?date=${encodeURIComponent(selectedDate)}`);
      const result = await res.json();

      if (result.success && Array.isArray(result.bookedSlots)) {
        const bookedSet = new Set(result.bookedSlots);
        let availableCount = 0;

        slotOptions.forEach(opt => {
          if (bookedSet.has(opt.value)) {
            opt.disabled = true;
            opt.textContent = `${opt.dataset.label} (Unavailable)`;
          } else {
            availableCount++;
          }
        });
        placeholder.textContent = availableCount > 0 ? "Choose time" : "No slots available on this date";
      } else {
        placeholder.textContent = "Choose time";
      }
    } catch {
      placeholder.textContent = "Choose time";
    } finally {
      timeSelect.disabled = false;
    }
  }

  dateInput.addEventListener("change", () => {
    if (dateInput.value >= dateInput.min && dateInput.value <= dateInput.max) {
      refreshAvailableSlots(dateInput.value);
    }
  });

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!validateForm()) return;

    if (!BOOKING_API_URL || BOOKING_API_URL.includes("PASTE_YOUR_WEB_APP_URL_HERE")) {
      message.classList.add("show", "error");
      message.textContent = "Booking endpoint is not configured yet.";
      return;
    }

    const formData = Object.fromEntries(new FormData(form).entries());

    submitBtn.disabled = true;
    submitBtn.textContent = "Confirming your slot...";
    message.classList.remove("error");
    message.classList.add("show");
    message.textContent = "Checking availability and booking your 30-minute consultation...";

    try {
      const response = await fetch(BOOKING_API_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (result.success) {
        message.classList.remove("error");
        message.textContent = `${result.message} (Ref: ${result.bookingId})`;
        form.reset();
        slotOptions.forEach(opt => {
          opt.disabled = false;
          opt.textContent = opt.dataset.label;
        });
      } else {
        message.classList.add("error");
        message.textContent = result.message || "Could not book this slot. Please try another time.";
        if (result.code === "SLOT_TAKEN" || result.code === "SLOT_PAST") {
          refreshAvailableSlots(dateInput.value);
        }
      }
    } catch {
      message.classList.add("error");
      message.textContent = "Network error while booking. Please try again in a moment.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Confirm Appointment →";
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderServices();
  renderAreas();
  initConditionFilters();
  setupConditionPrefill();
  renderFaqs();
  setupNavigation();
  setupFaqs();
  setupChat();
  setupBookingForm();

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});