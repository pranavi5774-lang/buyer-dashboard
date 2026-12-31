"use strict";

const STORAGE_KEY = "gstRegistrationHelper.v1";
const THEME_KEY = "gstRegistrationHelper.theme";

const stepContent = [
  { title: "Choose your business details", description: "Start with the business structure and names you will use on the GST portal." },
  { title: "Add PAN and registration details", description: "Use the PAN card name and confirm the correct start date." },
  { title: "Enter the business address", description: "The principal place is where the business is managed or carried on." },
  { title: "Add bank account details", description: "Use an account that belongs to the business or authorised signatory." },
  { title: "Set up the authorised signatory", description: "This is the person who may sign and submit the registration application." },
  { title: "Prepare HSN or SAC details", description: "Choose likely codes to discuss and verify. HSN/SAC labels are for preparation only." },
  { title: "Review and prepare", description: "Check the summary and collect the documents specific to your business type." }
];

const hsnSacs = [
  { code: "6204", label: "Women's clothing", type: "goods" },
  { code: "5208", label: "Woven cotton fabric", type: "goods" },
  { code: "8471", label: "Computers and data processing equipment", type: "goods" },
  { code: "9972", label: "Residential, commercial or industrial property services", type: "services" },
  { code: "9983", label: "Professional, technical and business support services", type: "services" },
  { code: "9961", label: "Passenger transport services", type: "services" }
];

let currentStep = 1;
let language = "en";
let data = loadData();

function loadData() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch (_) {
    return {};
  }
}

function saveData(showStatus = true) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  if (showStatus) {
    document.getElementById("saveStatus").textContent = "Saved locally";
  }
}

function escapeHtml(value) {
  return String(value || "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function collectFormData() {
  const form = document.getElementById("gstForm");
  const formData = new FormData(form);
  for (const [key, value] of formData.entries()) data[key] = value;
  const checkedCode = form.querySelector("input[name='hsnCode']:checked");
  data.hsnCode = checkedCode ? checkedCode.value : "";
  return data;
}

function populateForm() {
  document.querySelectorAll("#gstForm input, #gstForm select, #gstForm textarea").forEach(field => {
    if (field.type === "radio" || field.type === "checkbox") {
      field.checked = field.value === data[field.name];
    } else if (data[field.name] !== undefined) {
      field.value = data[field.name];
    }
  });
  renderCodeOptions();
}

function validateStep(step) {
  const view = document.querySelector(`[data-view="${step}"]`);
  if (!view) return true;
  let valid = true;

  view.querySelectorAll("[required]").forEach(field => {
    field.setCustomValidity("");
    if (!field.checkValidity()) {
      field.setCustomValidity(field.validity.valueMissing ? "This information is required." : "Enter the information in the requested format.");
      valid = false;
    }
  });

  if (step === 1 && !document.querySelector("input[name='businessType']:checked")) valid = false;
  if (!valid) {
    const invalid = view.querySelector(":invalid");
    if (invalid) invalid.focus();
  }

  document.querySelectorAll(".error").forEach(error => error.textContent = "");
  validatePan("pan", "panError", "Enter a valid PAN: 5 letters, 4 numbers, 1 letter.");
  validatePin();
  validateEmail();
  validateMobile("mobile", "mobileError");
  validateIfsc();
  validatePan("signatoryPan", "signatoryPanError", "Enter a valid signatory PAN.");
  validateMobile("signatoryMobile", "signatoryMobileError");

  if (view.querySelector(".error:not(:empty)") || view.querySelector("[aria-invalid='true']")) valid = false;
  return valid;
}

function setFieldError(fieldId, errorId, message) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  if (!field || !error) return;
  if (field.value && message) {
    error.textContent = message;
    field.setAttribute("aria-invalid", "true");
  } else {
    error.textContent = "";
    field.removeAttribute("aria-invalid");
  }
}

function validatePan(fieldId, errorId, message) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  const value = field.value.trim().toUpperCase();
  setFieldError(fieldId, errorId, value && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(value) ? message : "");
  if (value) field.value = value;
}
function validatePin() {
  const field = document.getElementById("pin");
  setFieldError("pin", "pinError", field && field.value && !/^([1-9])[0-9]{5}$/.test(field.value) ? "Enter a 6-digit PIN code beginning with 1 to 9." : "");
}
function validateEmail() {
  const field = document.getElementById("email");
  setFieldError("email", "emailError", field && field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(field.value) ? "Enter an email address in the format name@example.com." : "");
}
function validateMobile(fieldId, errorId) {
  const field = document.getElementById(fieldId);
  setFieldError(fieldId, errorId, field && field.value && !/^[6-9][0-9]{9}$/.test(field.value) ? "Enter a 10-digit Indian mobile number beginning with 6, 7, 8 or 9." : "");
}
function validateIfsc() {
  const field = document.getElementById("ifsc");
  if (field && field.value) field.value = field.value.toUpperCase();
  setFieldError("ifsc", "ifscError", field && field.value && !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(field.value) ? "Enter a valid IFSC: 4 letters, 0, then 6 letters or numbers." : "");
}

function showStep(step) {
  currentStep = step;
  document.querySelectorAll(".step-view").forEach(view => view.hidden = Number(view.dataset.view) !== step);
  document.querySelectorAll("#stepList li").forEach((item, index) => {
    item.classList.toggle("active", index + 1 === step);
    item.classList.toggle("complete", index + 1 < step);
  });
  document.getElementById("stepHeading").textContent = stepContent[step - 1].title;
  document.getElementById("stepDescription").textContent = stepContent[step - 1].description;
  document.getElementById("stepLabel").textContent = `Step ${step} of 7`;
  document.getElementById("progressBar").style.width = `${step / 7 * 100}%`;
  document.getElementById("backButton").hidden = step === 1;
  document.getElementById("nextButton").textContent = step === 7 ? "Finish preparation" : "Continue";
  if (step === 7) renderReview();
  window.scrollTo({ top: 0, behavior: "smooth" });
  document.getElementById("stepHeading").focus?.();
}

function checklistFor(type) {
  const base = [
    "PAN card",
    "Proof of principal place address",
    "Photograph of authorised signatory",
    "Bank statement or cancelled cheque",
    "Email and mobile access"
  ];
  const extras = {
    sole: ["Applicant identity and address proof", "Ownership or occupation proof"],
    partnership: ["Partnership deed", "Partners' identity and address proof"],
    llp: ["Certificate of incorporation", "LLP agreement", "Board or partner approval"],
    trust: ["Registration certificate", "Trust deed", "Authorisation letter"]
  };
  return [...base, ...(extras[type] || extras.sole)];
}

function renderReview() {
  const list = checklistFor(data.businessType);
  document.getElementById("checklistSection").innerHTML = `
    <h2>Document checklist</h2>
    <div class="checklist">${list.map((item, i) => `<label><input type="checkbox" id="doc-${i}"><span>${escapeHtml(item)}</span></label>`).join("")}</div>`;
  document.getElementById("summarySection").innerHTML = `
    <h2>Preparation summary</h2>
    <dl>
      ${[
        ["Business", data.tradeName], ["Legal name", data.legalName], ["PAN", data.pan], ["State", data.state],
        ["Address", `${data.address || ""}, ${data.city || ""} - ${data.pin || ""}`], ["Email", data.email],
        ["Mobile", data.mobile], ["Bank", data.bankName], ["IFSC", data.ifsc], ["Authorised signatory", data.signatoryName],
        ["HSN/SAC", data.hsnCode], ["Goods or services", data.goodsServices]
      ].map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value || "Not entered")}</dd></div>`).join("")}
    </dl>`;
}

function renderCodeOptions(query = "") {
  const type = data.goodsServices;
  const q = query.trim().toLowerCase();
  const options = hsnSacs.filter(item => (!type || type === "both" || item.type === type) && (!q || `${item.code} ${item.label}`.toLowerCase().includes(q)));
  document.getElementById("codeOptions").innerHTML = options.length ? options.map(item => `
    <label><input type="radio" name="hsnCode" value="${item.code}" ${data.hsnCode === item.code ? "checked" : ""}><span><b>${item.code}</b><small>${item.label}</small></span></label>
  `).join("") : '<p class="field-help">No sample code matches. Enter the code only after checking official guidance.</p>';
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

function clearData() {
  if (!confirm("Clear all entered GST preparation data from this browser?")) return;
  localStorage.removeItem(STORAGE_KEY);
  data = {};
  document.getElementById("gstForm").reset();
  populateForm();
  showStep(1);
  showToast("All local data cleared.");
}

document.addEventListener("DOMContentLoaded", () => {
  populateForm();
  showStep(1);
  if (localStorage.getItem(THEME_KEY) === "dark") document.body.classList.add("dark");

  document.getElementById("gstForm").addEventListener("submit", event => {
    event.preventDefault();
    collectFormData();
    if (!validateStep(currentStep)) {
      showToast("Please correct the highlighted fields.");
      return;
    }
    saveData();
    if (currentStep < 7) showStep(currentStep + 1);
    else showToast("Preparation complete. Review your checklist before visiting the official portal.");
  });

  document.getElementById("gstForm").addEventListener("input", event => {
    collectFormData();
    saveData();
  });
  document.getElementById("gstForm").addEventListener("change", event => {
    collectFormData();
    saveData();
    if (event.target.id === "goodsServices") renderCodeOptions(document.getElementById("hsnSearch").value);
  });
  document.getElementById("backButton").addEventListener("click", () => showStep(currentStep - 1));
  document.getElementById("stepList").addEventListener("click", event => {
    const item = event.target.closest("li");
    if (!item) return;
    const target = Number(item.dataset.step);
    if (target <= currentStep || target === currentStep + 1) showStep(target);
  });
  document.getElementById("hsnSearch").addEventListener("input", event => renderCodeOptions(event.target.value));
  document.getElementById("clearData").addEventListener("click", clearData);
  document.getElementById("printSummary").addEventListener("click", () => {
    collectFormData();
    renderReview();
    showStep(7);
    setTimeout(() => window.print(), 100);
  });
  document.getElementById("loadSample").addEventListener("click", () => {
    data = {
      businessType:"sole", tradeName:"Asha Stationery", legalName:"Asha Patil", pan:"ABCDE1234F", state:"Maharashtra",
      commencement:"2026-01-15", address:"18 Market Road", city:"Pune", pin:"411001", email:"asha@example.com",
      mobile:"9876543210", bankName:"Demo Bank", accountName:"Asha Patil", accountNumber:"123456789012",
      ifsc:"SBIN0001234", signatoryName:"Asha Patil", designation:"Owner", signatoryPan:"ABCDE1234F",
      signatoryMobile:"9876543210", goodsServices:"goods", hsnCode:"5208",
      codeNotes:"Cotton fabric for small retail"
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    populateForm();
    showStep(1);
    showToast("Fictional sample data loaded.");
  });
  document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  });
  document.getElementById("languageToggle").addEventListener("click", () => {
    language = language === "en" ? "hi" : "en";
    document.getElementById("languageToggle").textContent = language === "en" ? "हिंदी" : "English";
    document.documentElement.lang = language === "hi" ? "hi" : "en";
  });
});
