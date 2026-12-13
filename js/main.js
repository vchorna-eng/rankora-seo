"use strict";

// Зміна стилю карток і створення нового DOM-елемента.
document.querySelectorAll(".service-card, .case-card").forEach((card) => {
  card.style.borderLeft = "4px solid var(--accent)";
});
const main = document.querySelector("main");
const note = document.createElement("p");
note.className = "js-note";
note.textContent = "Порада: клавіші ↑ та ↓ змінюють розмір тексту.";
main.append(note);

// Поточна дата у футері.
const today = new Date();
const date = document.querySelector("#current-date");
date.textContent = today.toLocaleDateString("uk-UA");

// Розкриття додаткового тексту.
const more = document.querySelector("#more-toggle");
if (more) {
  const content = document.querySelector("#more-text");
  more.addEventListener("click", () => {
    content.hidden = !content.hidden;
    more.setAttribute("aria-expanded", String(!content.hidden));
    more.textContent = content.hidden ? "Показати більше" : "Показати менше";
  });
}

// Перемикання теми та збереження вибору.
const themeButton = document.querySelector("#theme-toggle");
const themeKey = "rankora-theme";
function applyTheme(theme) {
  const light = theme === "light";
  document.body.classList.toggle("light-theme", light);
  themeButton.textContent = light ? "Темна тема" : "Світла тема";
  themeButton.setAttribute("aria-pressed", String(light));
  document.querySelector(".brand img").src = light ? "images/logo-light.svg" : "images/logo.svg";
}
let savedTheme = "dark";
try { savedTheme = localStorage.getItem(themeKey) || "dark"; } catch (error) { /* Сховище може бути недоступним. */ }
applyTheme(savedTheme);
themeButton.hidden = false;
themeButton.addEventListener("click", () => {
  const theme = document.body.classList.contains("light-theme") ? "dark" : "light";
  applyTheme(theme);
  try { localStorage.setItem(themeKey, theme); } catch (error) { /* Тема працює без сховища. */ }
});

// Підсвічування навігації за допомогою подій миші.
document.querySelectorAll(".nav-list a").forEach((link) => {
  link.addEventListener("mouseenter", () => link.classList.add("js-nav-hover"));
  link.addEventListener("mouseleave", () => link.classList.remove("js-nav-hover"));
});

// Зміна розміру шрифту клавішами зі стрілками.
let fontSize = 16;
const fontStatus = document.createElement("div");
fontStatus.className = "font-status";
fontStatus.setAttribute("role", "status");
fontStatus.hidden = true;
document.body.append(fontStatus);
let statusTimer;
document.addEventListener("keydown", (event) => {
  if (event.target.closest("input, textarea, select, button, [contenteditable='true']")) return;
  if (!["ArrowUp", "ArrowDown"].includes(event.key)) return;
  event.preventDefault();
  fontSize = Math.max(13, Math.min(21, fontSize + (event.key === "ArrowUp" ? 1 : -1)));
  document.documentElement.style.fontSize = `${fontSize}px`;
  fontStatus.textContent = `Розмір тексту: ${fontSize} px`;
  fontStatus.hidden = false;
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => { fontStatus.hidden = true; }, 2500);
});

// Контактна форма: зчитування, перевірка та повідомлення.
const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.noValidate = true;
  contactForm.classList.add("js-validation");
  const fields = [
    { input: document.querySelector("#client-name"), error: document.querySelector("#name-error"), valid: (v) => v.length >= 3 },
    { input: document.querySelector("#client-email"), error: document.querySelector("#email-error"), valid: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
    { input: document.querySelector("#client-message"), error: document.querySelector("#message-error"), valid: (v) => v.length >= 10 }
  ];
  const result = document.querySelector("#form-result");
  function showError(field, invalid) {
    field.input.classList.toggle("is-invalid", invalid);
    field.input.setAttribute("aria-invalid", String(invalid));
    field.error.classList.toggle("is-visible", invalid);
  }
  fields.forEach((field) => field.input.addEventListener("input", () => {
    if (field.input.classList.contains("is-invalid")) showError(field, !field.valid(field.input.value.trim()));
    result.hidden = true;
  }));
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const [name, email, message] = fields.map((field) => field.input.value.trim());
    const errors = fields.map((field) => {
      const invalid = !field.valid(field.input.value.trim());
      showError(field, invalid);
      return invalid;
    });
    result.hidden = false;
    result.classList.toggle("is-error", errors.some(Boolean));
    if (errors.some(Boolean)) {
      result.textContent = "Виправте помилки у полях форми.";
      fields[errors.indexOf(true)].input.focus();
      return;
    }
    console.log("Демонстраційна заявка:", { name, email, message });
    contactForm.reset();
    fields.forEach((field) => showError(field, false));
    result.textContent = "Форма успішно надіслана! (Демонстрація, без передачі даних.)";
  });
}

// Калькулятор умовної вартості послуг.
const budgetForm = document.querySelector("#budget-form");
if (budgetForm) {
  const prices = { seo: 600, links: 400, audit: 250, content: 350 };
  const factors = { basic: 1, standard: 1.5, advanced: 2 };
  const budgetResult = document.querySelector("#budget-result");
  budgetForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const service = document.querySelector("#service").value;
    const scope = document.querySelector("#scope").value;
    const total = prices[service] * factors[scope];
    budgetResult.textContent = `Орієнтовний бюджет: ${total.toLocaleString("uk-UA")} USD`;
    budgetResult.hidden = false;
  });
  budgetForm.addEventListener("change", () => { budgetResult.hidden = true; });
}
