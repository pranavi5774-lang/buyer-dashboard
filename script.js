"use strict";

const STORAGE_KEY = "internationalBuyerFinder.buyers.v1";
const THEME_KEY = "internationalBuyerFinder.theme";

const demoBuyers = [
  {id:"D001",company:"Aster Retail Group",contact:"Emily Carter",country:"United States",city:"Chicago",email:"emily@asterretail.com",phone:"+1 312 555 0184",website:"https://asterretail.com",category:"Textiles",buyerType:"Retailer",source:"API",verification:"Valid Format",leadStatus:"Interested",createdAt:"2026-12-28"},
  {id:"D002",company:"NordTrade Imports",contact:"Lukas Berg",country:"Germany",city:"Hamburg",email:"lukas@nordtrade.de",phone:"+49 40 555 0192",website:"https://nordtrade.de",category:"Industrial Goods",buyerType:"Importer",source:"Manual",verification:"Valid Format",leadStatus:"Contacted",createdAt:"2026-12-26"},
  {id:"D003",company:"Emirates Supply House",contact:"Sara Al Nuaimi",country:"United Arab Emirates",city:"Dubai",email:"sara@emiratessupply.ae",phone:"+971 4 555 0147",website:"https://emiratessupply.ae",category:"Machinery",buyerType:"Distributor",source:"API",verification:"Valid Format",leadStatus:"New",createdAt:"2026-12-25"},
  {id:"D004",company:"Sakura Global Trading",contact:"Kenji Sato",country:"Japan",city:"Tokyo",email:"k.sato@sakuraglobal.jp",phone:"+81 3 5555 0142",website:"https://sakuraglobal.jp",category:"Automotive Parts",buyerType:"Importer",source:"Manual",verification:"Valid Format",leadStatus:"Follow-up",createdAt:"2026-12-21"},
  {id:"D005",company:"Bluewave Distributors",contact:"Noah Williams",country:"Australia",city:"Sydney",email:"noah@bluewave.com.au",phone:"+61 2 5550 1390",website:"https://bluewave.com.au",category:"Consumer Goods",buyerType:"Distributor",source:"API",verification:"Valid Format",leadStatus:"Converted",createdAt:"2026-12-18"},
  {id:"D006",company:"Maple Continental",contact:"Olivia Martin",country:"Canada",city:"Toronto",email:"olivia@maplecontinental.ca",phone:"+1 416 555 0171",website:"https://maplecontinental.ca",category:"Food & Beverage",buyerType:"Wholesaler",source:"Manual",verification:"Valid Format",leadStatus:"Contacted",createdAt:"2026-12-16"},
  {id:"D007",company:"Pacific Meridian Ltd",contact:"James Chen",country:"Singapore",city:"Singapore",email:"james@pacificmeridian.sg",phone:"+65 6555 0188",website:"https://pacificmeridian.sg",category:"Electronics",buyerType:"Importer",source:"API",verification:"Valid Format",leadStatus:"Interested",createdAt:"2026-11-29"},
  {id:"D008",company:"Atlas Home & Living",contact:"Lucas Bernard",country:"France",city:"Paris",email:"lucas@atlasliving.fr",phone:"+33 1 55 55 01 20",website:"https://atlasliving.fr",category:"Furniture",buyerType:"Retailer",source:"Manual",verification:"Valid Format",leadStatus:"New",createdAt:"2026-11-24"},
  {id:"D009",company:"Southern Star Commerce",contact:"Ana Ribeiro",country:"Brazil",city:"São Paulo",email:"ana@southernstar.br",phone:"+55 11 5555 0188",website:"https://southernstar.com.br",category:"Textiles",buyerType:"Distributor",source:"API",verification:"Valid Format",leadStatus:"Follow-up",createdAt:"2026-11-18"},
  {id:"D010",company:"Greenfield Foods BV",contact:"Daan de Vries",country:"Netherlands",city:"Amsterdam",email:"daan@greenfieldfoods.nl",phone:"+31 20 555 0148",website:"https://greenfieldfoods.nl",category:"Food & Beverage",buyerType:"Wholesaler",source:"Manual",verification:"Valid Format",leadStatus:"Rejected",createdAt:"2026-10-30"},
  {id:"D011",company:"Crown City Suppliers",contact:"Amelia Jones",country:"United Kingdom",city:"Manchester",email:"amelia@crowncity.co.uk",phone:"+44 161 555 0107",website:"https://crowncity.co.uk",category:"Consumer Goods",buyerType:"Wholesaler",source:"API",verification:"Valid Format",leadStatus:"Converted",createdAt:"2026-10-19"},
  {id:"D012",company:"Korea Materials Connect",contact:"Min-Jun Park",country:"South Korea",city:"Seoul",email:"mjpark@kmaterials.kr",phone:"+82 2 555 0133",website:"https://kmaterials.kr",category:"Industrial Goods",buyerType:"Importer",source:"Manual",verification:"Valid Format",leadStatus:"Contacted",createdAt:"2026-09-27"},
  {id:"D013",company:"Mediterranean Trade Hub",contact:"Marco Rossi",country:"Italy",city:"Milano",email:"marco@medtradehub.it",phone:"+39 02 555 0140",website:"https://medtradehub.it",category:"Furniture",buyerType:"Distributor",source:"API",verification:"Not Checked",leadStatus:"New",createdAt:"2026-09-12"},
  {id:"D014",company:"Harbor Light Wholesale",contact:"Daniel Kim",country:"United States",city:"Seattle",email:"daniel@harborlight.us",phone:"+1 206 555 0196",website:"https://harborlight.us",category:"Electronics",buyerType:"Wholesaler",source:"Manual",verification:"Invalid Format",leadStatus:"Follow-up",createdAt:"2026-08-23"},
  {id:"D015",company:"Cape Trade Partners",contact:"Thandi Nkosi",country:"South Africa",city:"Cape Town",email:"thandi@capetrade.co.za",phone:"+27 21 555 0178",website:"https://capetrade.co.za",category:"Machinery",buyerType:"Importer",source:"API",verification:"Valid Format",leadStatus:"Interested",createdAt:"2026-08-10"}
];

let buyers = loadBuyers();
let fetchedApiBuyers = [];
const charts = {};

function loadBuyers() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : structuredClone(demoBuyers);
  } catch (error) {
    console.warn("Could not read saved buyers; demo data loaded.", error);
    return structuredClone(demoBuyers);
  }
}
function saveBuyers() { localStorage.setItem(STORAGE_KEY, JSON.stringify(buyers)); }
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
}
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || "").trim());
}
function getCategories() { return [...new Set(["Textiles","Industrial Goods","Machinery","Automotive Parts","Consumer Goods","Food & Beverage","Electronics","Furniture",...buyers.map(b => b.category).filter(Boolean)])]; }

function showToast(message, color = "bg-primary") {
  const toastEl = document.getElementById("appToast");
  toastEl.className = `toast align-items-center text-white border-0 ${color}`;
  document.getElementById("toastMessage").textContent = message;
  if (window.bootstrap) bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2600 }).show();
}

function navigate(sectionId) {
  document.querySelectorAll(".content-section").forEach(section => section.classList.toggle("active", section.id === sectionId));
  document.querySelectorAll(".nav-link").forEach(link => link.classList.toggle("active", link.dataset.section === sectionId));
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarOverlay").classList.remove("show");
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (["dashboard","reports"].includes(sectionId)) requestAnimationFrame(renderCharts);
}

function populateFilters() {
  const countries = [...new Set(buyers.map(b => b.country).filter(Boolean))].sort();
  const categories = getCategories();
  for (const select of [document.querySelector("#searchForm select[name='country']"), document.getElementById("buyerCountryFilter")]) {
    if (!select) continue;
    const first = select.options[0]?.text || "All countries";
    select.innerHTML = `<option value="">${first}</option>` + countries.map(c => `<option>${escapeHtml(c)}</option>`).join("");
  }
  document.querySelectorAll("#searchForm select[name='category'], #manualForm select[name='category']").forEach(select => {
    const all = select.name === "category" && select.closest("#searchForm");
    select.innerHTML = (all ? '<option value="">All categories</option>' : '<option value="">Select category</option>') + categories.map(c => `<option>${escapeHtml(c)}</option>`).join("");
  });
  document.getElementById("emailBuyer").innerHTML = '<option value="">Select a buyer</option>' + buyers.map(b => `<option value="${b.id}">${escapeHtml(b.company)} — ${escapeHtml(b.contact)}</option>`).join("");
}

function summaryCard(title, value, icon, iconClass, trend) {
  return `<div class="col-sm-6 col-xl-4 col-xxl-2"><div class="summary-card"><div class="summary-top"><span>${title}</span><div class="summary-icon ${iconClass}"><i class="bi ${icon}"></i></div></div><div class="trend"><strong>${value}</strong><small>${trend}</small></div></div></div>`;
}
function renderDashboard() {
  const valid = buyers.filter(b => b.verification === "Valid Format").length;
  const countries = new Set(buyers.map(b => b.country)).size;
  const newLeads = buyers.filter(b => b.leadStatus === "New").length;
  const contacted = buyers.filter(b => b.leadStatus === "Contacted").length;
  document.getElementById("summaryCards").innerHTML =
    summaryCard("Total Buyers", buyers.length, "bi-person-badge", "bg-primary-subtle text-primary", "This month") +
    summaryCard("Total Companies", new Set(buyers.map(b => b.company)).size, "bi-buildings", "bg-purple-subtle text-purple", "Active") +
    summaryCard("Valid Emails", valid, "bi-envelope-check", "bg-success-subtle text-success", "Format checked") +
    summaryCard("Countries Covered", countries, "bi-globe2", "bg-info-subtle text-info", "Global") +
    summaryCard("New Leads", newLeads, "bi-lightning", "bg-warning-subtle text-warning", "Needs action") +
    summaryCard("Contacted Buyers", contacted, "bi-chat-dots", "bg-danger-subtle text-danger", "In pipeline");

  document.getElementById("recentLeads").innerHTML = [...buyers].sort((a,b) => String(b.createdAt).localeCompare(String(a.createdAt))).slice(0,5).map(b => `
    <div class="recent-item"><div class="company-mark">${escapeHtml((b.company || "?").slice(0,2).toUpperCase())}</div><div class="recent-info"><strong>${escapeHtml(b.company)}</strong><span>${escapeHtml(b.country)} · ${escapeHtml(b.category)}</span></div><span class="lead-status status-${escapeHtml(b.leadStatus)}">${escapeHtml(b.leadStatus)}</span></div>
  `).join("");
}

function countBy(items, key) {
  return items.reduce((acc,item) => { const value = item[key] || "Unknown"; acc[value] = (acc[value] || 0) + 1; return acc; }, {});
}
function destroyChart(id) { if (charts[id]) { charts[id].destroy(); delete charts[id]; } }
function renderCharts() {
  if (!window.Chart) return;
  Chart.defaults.font.family = "Inter";
  Chart.defaults.color = "#7b8495";
  Chart.defaults.plugins.legend.labels.boxWidth = 9;
  Chart.defaults.plugins.legend.labels.boxHeight = 9;
  const countryCounts = countBy(buyers,"country");
  const categoryCounts = countBy(buyers,"category");
  const statusCounts = countBy(buyers,"leadStatus");
  const sourceCounts = countBy(buyers,"source");
  const monthLabels = ["Jul","Aug","Sep","Oct","Nov","Dec"];
  const monthValues = monthLabels.map((_,i) => buyers.filter(b => b.createdAt && Number(b.createdAt.slice(5,7)) === i+7).length);

  if (document.getElementById("countryChart")) {
    destroyChart("countryChart");
    charts.countryChart = new Chart(document.getElementById("countryChart"), { type:"bar", data:{labels:Object.keys(countryCounts).slice(0,8),datasets:[{label:"Buyers",data:Object.values(countryCounts).slice(0,8),backgroundColor:"#4f46e5",borderRadius:5,barThickness:18}]}, options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false}},y:{beginAtZero:true,ticks:{precision:0},grid:{color:"#edf0f5"}}}}});
  }
  if (document.getElementById("categoryChart")) {
    destroyChart("categoryChart");
    charts.categoryChart = new Chart(document.getElementById("categoryChart"), { type:"doughnut", data:{labels:Object.keys(categoryCounts),datasets:[{data:Object.values(categoryCounts),backgroundColor:["#4f46e5","#8b5cf6","#3b82f6","#10b981","#f59e0b","#ef4444","#06b6d4","#64748b"],borderWidth:3,borderColor:"#fff"}]}, options:{responsive:true,maintainAspectRatio:false,cutout:"65%",plugins:{legend:{position:"right",labels:{usePointStyle:true,padding:12}}}}});
  }
  if (document.getElementById("monthlyChart")) {
    destroyChart("monthlyChart");
    charts.monthlyChart = new Chart(document.getElementById("monthlyChart"), { type:"line", data:{labels:monthLabels,datasets:[{label:"Leads",data:monthValues,borderColor:"#4f46e5",backgroundColor:"rgba(79,70,229,.08)",fill:true,tension:.38,borderWidth:2,pointRadius:4,pointBackgroundColor:"#fff",pointBorderColor:"#4f46e5"}]}, options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false}},y:{beginAtZero:true,ticks:{precision:0},grid:{color:"#edf0f5"}}}}});
  }
  if (document.getElementById("statusChart")) {
    destroyChart("statusChart");
    charts.statusChart = new Chart(document.getElementById("statusChart"), { type:"bar", data:{labels:Object.keys(statusCounts),datasets:[{label:"Leads",data:Object.values(statusCounts),backgroundColor:["#4f46e5","#3b82f6","#10b981","#f59e0b","#047857","#ef4444"],borderRadius:6}]}, options:{responsive:true,maintainAspectRatio:false,indexAxis:"y",plugins:{legend:{display:false}},scales:{x:{beginAtZero:true,ticks:{precision:0},grid:{color:"#edf0f5"}},y:{grid:{display:false}}}}});
  }
  if (document.getElementById("sourceChart")) {
    destroyChart("sourceChart");
    charts.sourceChart = new Chart(document.getElementById("sourceChart"), { type:"doughnut", data:{labels:Object.keys(sourceCounts),datasets:[{data:Object.values(sourceCounts),backgroundColor:["#4f46e5","#06b6d4"],borderWidth:3,borderColor:"#fff"}]}, options:{responsive:true,maintainAspectRatio:false,cutout:"68%",plugins:{legend:{position:"bottom"}}}});
  }
  const converted = buyers.filter(b => b.leadStatus === "Converted").length;
  document.getElementById("conversionRate").textContent = buyers.length ? `${Math.round(converted / buyers.length * 100)}%` : "0%";
  document.getElementById("followups").textContent = buyers.filter(b => b.leadStatus === "Follow-up").length;
  document.getElementById("reportCountries").textContent = new Set(buyers.map(b => b.country)).size;
}

function statusBadge(status) { return `<span class="lead-status status-${escapeHtml(status)}">${escapeHtml(status)}</span>`; }
function verificationBadge(status) {
  const cls = status === "Valid Format" ? "verified" : status === "Invalid Format" ? "invalid" : "notchecked";
  return `<span class="${cls}"><i class="bi ${status === "Valid Format" ? "bi-check-circle" : status === "Invalid Format" ? "bi-x-circle" : "bi-question-circle"}"></i> ${escapeHtml(status)}</span>`;
}
function websiteCell(value) {
  if (!value) return "—";
  const url = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  return `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(value.replace(/^https?:\/\//i,""))}</a>`;
}
function filteredBuyerRows(source = buyers) {
  const query = document.getElementById("buyerSearch").value.trim().toLowerCase();
  const status = document.getElementById("buyerStatusFilter").value;
  const country = document.getElementById("buyerCountryFilter").value;
  return source.filter(b =>
    (!query || [b.company,b.contact,b.email,b.country,b.city].some(v => String(v || "").toLowerCase().includes(query))) &&
    (!status || b.leadStatus === status) &&
    (!country || b.country === country)
  );
}
function renderBuyerTable(rows = filteredBuyerRows()) {
  document.getElementById("buyerTableBody").innerHTML = rows.length ? rows.map(b => `
    <tr>
      <td><input type="checkbox" class="buyer-checkbox" value="${escapeHtml(b.id)}" aria-label="Select ${escapeHtml(b.company)}"></td>
      <td><div class="company-cell"><strong>${escapeHtml(b.company)}</strong><span>ID ${escapeHtml(b.id)}</span></div></td>
      <td>${escapeHtml(b.contact || "—")}</td>
      <td><strong>${escapeHtml(b.country)}</strong><br><span class="text-muted">${escapeHtml(b.city || "—")}</span></td>
      <td class="email-cell">${escapeHtml(b.email || "—")}</td><td>${escapeHtml(b.phone || "—")}</td><td>${websiteCell(b.website)}</td>
      <td>${escapeHtml(b.category)}</td><td><span class="lead-status ${b.source === "API" ? "status-Contacted" : "status-New"}">${escapeHtml(b.source)}</span></td>
      <td>${verificationBadge(b.verification)}</td><td><select class="form-select form-select-sm lead-status-select" data-id="${escapeHtml(b.id)}"><option ${b.leadStatus==="New"?"selected":""}>New</option><option ${b.leadStatus==="Contacted"?"selected":""}>Contacted</option><option ${b.leadStatus==="Interested"?"selected":""}>Interested</option><option ${b.leadStatus==="Follow-up"?"selected":""}>Follow-up</option><option ${b.leadStatus==="Converted"?"selected":""}>Converted</option><option ${b.leadStatus==="Rejected"?"selected":""}>Rejected</option></select></td>
      <td><button class="action-btn view" data-id="${escapeHtml(b.id)}" title="View"><i class="bi bi-eye"></i></button> <button class="action-btn edit" data-id="${escapeHtml(b.id)}" title="Edit"><i class="bi bi-pencil"></i></button> <button class="action-btn delete" data-id="${escapeHtml(b.id)}" title="Delete"><i class="bi bi-trash"></i></button></td>
    </tr>`).join("") : `<tr><td colspan="12" class="text-center py-5 text-muted">No buyers match these filters.</td></tr>`;
  document.getElementById("tableCount").textContent = `${rows.length} of ${buyers.length} buyers`;
  document.getElementById("selectAll").checked = false;
}

function renderSearchResults(rows) {
  document.getElementById("searchResultCount").textContent = `${rows.length} matching buyer${rows.length === 1 ? "" : "s"}`;
  document.getElementById("searchResults").innerHTML = rows.length ? `<table class="table buyer-table"><thead><tr><th>Company</th><th>Contact</th><th>Country / City</th><th>Email</th><th>Phone</th><th>Category</th><th>Lead Status</th></tr></thead><tbody>${rows.map(b => `<tr><td><strong>${escapeHtml(b.company)}</strong></td><td>${escapeHtml(b.contact)}</td><td>${escapeHtml(b.country)} / ${escapeHtml(b.city)}</td><td>${escapeHtml(b.email)}</td><td>${escapeHtml(b.phone)}</td><td>${escapeHtml(b.category)}</td><td>${statusBadge(b.leadStatus)}</td></tr>`).join("")}</tbody></table>` : `<div class="text-center py-5 text-muted">No buyers match the search criteria.</div>`;
}

function openBuyerModal(id, edit = false) {
  const buyer = buyers.find(b => b.id === id);
  if (!buyer) return;
  const modalEl = document.getElementById("buyerModal");
  document.getElementById("buyerModalTitle").textContent = edit ? "Edit Buyer" : "Buyer Details";
  const saveButton = document.getElementById("saveBuyerEdit");
  saveButton.classList.toggle("d-none", !edit);
  if (!edit) {
    document.getElementById("buyerModalBody").innerHTML = `<div class="row g-3">${[
      ["Company",buyer.company],["Contact Person",buyer.contact],["Country",buyer.country],["City",buyer.city],["Email",buyer.email],["Phone",buyer.phone],["Website",buyer.website],["Category",buyer.category],["Source",buyer.source],["Verification",buyer.verification],["Lead Status",buyer.leadStatus],["Added",buyer.createdAt]
    ].map(([label,value]) => `<div class="col-md-6"><small class="text-muted d-block">${label}</small><strong class="fs-6">${escapeHtml(value || "—")}</strong></div>`).join("")}</div>`;
  } else {
    document.getElementById("buyerModalBody").innerHTML = `<form id="editBuyerForm" class="row g-3">
      ${[
        ["company","Company Name",buyer.company,"text","col-md-6"],["contact","Contact Person",buyer.contact,"text","col-md-6"],["country","Country",buyer.country,"text","col-md-4"],["city","City",buyer.city,"text","col-md-4"],["email","Email",buyer.email,"email","col-md-4"],["phone","Phone",buyer.phone,"tel","col-md-4"],["website","Website",buyer.website,"text","col-md-4"],["category","Product Category",buyer.category,"text","col-md-4"]
      ].map(([name,label,value,type,width]) => `<div class="${width}"><label class="form-label">${label}</label><input class="form-control" name="${name}" type="${type}" value="${escapeHtml(value)}"></div>`).join("")}
      <div class="col-md-6"><label class="form-label">Lead Status</label><select class="form-select" name="leadStatus">${["New","Contacted","Interested","Follow-up","Converted","Rejected"].map(s => `<option ${buyer.leadStatus===s?"selected":""}>${s}</option>`).join("")}</select></div>
      <div class="col-md-6"><label class="form-label">Buyer Type</label><select class="form-select" name="buyerType">${["Importer","Distributor","Wholesaler","Retailer"].map(s => `<option ${buyer.buyerType===s?"selected":""}>${s}</option>`).join("")}</select></div>
    </form>`;
  }
  saveButton.dataset.id = id;
  bootstrap.Modal.getOrCreateInstance(modalEl).show();
}

function deleteBuyer(id) {
  const buyer = buyers.find(b => b.id === id);
  if (!buyer) return;
  if (confirm(`Delete ${buyer.company}? This cannot be undone.`)) {
    buyers = buyers.filter(b => b.id !== id);
    saveBuyers();
    refreshAll();
    showToast("Buyer deleted.", "bg-danger");
  }
}

function csvDownload(rows, filename) {
  if (!rows.length) { showToast("No buyers available to export.", "bg-warning"); return; }
  const headers = ["Company Name","Contact Person","Country","City","Email Address","Phone Number","Website","Product Category","Lead Source","Email Verification Status","Lead Status","Buyer Type","Date Added"];
  const keys = ["company","contact","country","city","email","phone","website","category","source","verification","leadStatus","buyerType","createdAt"];
  const escapeCsv = value => `"${String(value ?? "").replace(/"/g,'""')}"`;
  const csv = [headers.map(escapeCsv).join(","), ...rows.map(row => keys.map(k => escapeCsv(row[k])).join(","))].join("\r\n");
  const blob = new Blob(["\ufeff"+csv], { type:"text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url; link.download = filename; document.body.appendChild(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}

function renderVerifyTable(query = "") {
  const filtered = buyers.filter(b => !query || [b.company,b.contact,b.email].some(v => String(v || "").toLowerCase().includes(query)));
  document.getElementById("verifyTableBody").innerHTML = filtered.length ? filtered.map(b => `<tr><td><strong>${escapeHtml(b.company)}</strong></td><td>${escapeHtml(b.contact)}</td><td>${escapeHtml(b.email || "—")}</td><td>${verificationBadge(b.verification)}</td><td><button class="btn btn-light verify-one" data-id="${escapeHtml(b.id)}"><i class="bi bi-check2-circle"></i> Check Format</button></td></tr>`).join("") : `<tr><td colspan="5" class="text-center py-5 text-muted">No records found.</td></tr>`;
}

function updateEmailPreview() {
  const id = document.getElementById("emailBuyer").value;
  const buyer = buyers.find(b => b.id === id);
  let subject = document.getElementById("emailSubject").value;
  let body = document.getElementById("emailMessage").value;
  const data = buyer || {company:"[Company Name]",contact:"[Contact Person]",country:"[Country]"};
  subject = subject.replaceAll("{{Company Name}}",data.company).replaceAll("{{Contact Person}}",data.contact).replaceAll("{{Country}}",data.country);
  body = body.replaceAll("{{Company Name}}",data.company).replaceAll("{{Contact Person}}",data.contact).replaceAll("{{Country}}",data.country);
  document.getElementById("previewTo").textContent = buyer ? buyer.email || "No email address" : "Select a buyer";
  document.getElementById("previewSubject").textContent = subject;
  document.getElementById("previewBody").textContent = body;
}

function refreshAll() {
  populateFilters();
  renderDashboard();
  renderBuyerTable();
  renderVerifyTable(document.getElementById("verifySearch").value.toLowerCase());
  updateEmailPreview();
  renderCharts();
  renderSearchResults(buyers);
}

document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "dark") { document.body.classList.add("dark"); document.getElementById("darkModeSetting").checked = true; document.getElementById("themeToggle").innerHTML = '<i class="bi bi-sun"></i>'; }

  document.getElementById("sidebarNav").addEventListener("click", event => {
    const link = event.target.closest(".nav-link");
    if (link) navigate(link.dataset.section);
  });
  document.querySelectorAll("[data-go]").forEach(button => button.addEventListener("click", () => navigate(button.dataset.go)));
  document.getElementById("menuToggle").addEventListener("click", () => { document.getElementById("sidebar").classList.add("open"); document.getElementById("sidebarOverlay").classList.add("show"); });
  document.getElementById("sidebarOverlay").addEventListener("click", () => { document.getElementById("sidebar").classList.remove("open"); document.getElementById("sidebarOverlay").classList.remove("show"); });

  document.getElementById("themeToggle").addEventListener("click", toggleTheme);
  document.getElementById("darkModeSetting").addEventListener("change", event => setTheme(event.target.checked));
  function setTheme(dark) {
    document.body.classList.toggle("dark", dark);
    document.getElementById("darkModeSetting").checked = dark;
    document.getElementById("themeToggle").innerHTML = dark ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon"></i>';
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  }
  function toggleTheme() { setTheme(!document.body.classList.contains("dark")); }

  document.getElementById("searchForm").addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const product = String(form.get("product") || "").toLowerCase();
    const rows = buyers.filter(b =>
      (!form.get("country") || b.country === form.get("country")) &&
      (!form.get("city") || String(b.city).toLowerCase().includes(String(form.get("city")).toLowerCase())) &&
      (!form.get("buyerType") || b.buyerType === form.get("buyerType")) &&
      (!form.get("category") || b.category === form.get("category")) &&
      (!product || [b.category,b.company,b.contact,b.country].some(v => String(v || "").toLowerCase().includes(product)))
    );
    renderSearchResults(rows);
  });
  document.getElementById("searchForm").addEventListener("reset", () => setTimeout(() => renderSearchResults(buyers),0));

  document.getElementById("buyerSearch").addEventListener("input", () => renderBuyerTable());
  document.getElementById("buyerStatusFilter").addEventListener("change", () => renderBuyerTable());
  document.getElementById("buyerCountryFilter").addEventListener("change", () => renderBuyerTable());
  document.getElementById("globalSearch").addEventListener("input", event => {
    document.getElementById("buyerSearch").value = event.target.value;
    navigate("buyers");
    renderBuyerTable();
  });
  document.getElementById("selectAll").addEventListener("change", event => document.querySelectorAll(".buyer-checkbox").forEach(cb => cb.checked = event.target.checked));
  document.getElementById("buyerTableBody").addEventListener("change", event => {
    if (event.target.classList.contains("lead-status-select")) {
      const buyer = buyers.find(b => b.id === event.target.dataset.id);
      if (buyer) { buyer.leadStatus = event.target.value; saveBuyers(); refreshAll(); showToast("Lead status updated."); }
    }
  });
  document.getElementById("buyerTableBody").addEventListener("click", event => {
    const button = event.target.closest("[data-id]");
    if (!button) return;
    if (button.classList.contains("view")) openBuyerModal(button.dataset.id);
    if (button.classList.contains("edit")) openBuyerModal(button.dataset.id, true);
    if (button.classList.contains("delete")) deleteBuyer(button.dataset.id);
  });
  document.getElementById("saveBuyerEdit").addEventListener("click", event => {
    const form = document.getElementById("editBuyerForm");
    if (!form || !form.reportValidity()) return;
    const data = new FormData(form);
    const buyer = buyers.find(b => b.id === event.currentTarget.dataset.id);
    if (!buyer) return;
    ["company","contact","country","city","email","phone","website","category","leadStatus","buyerType"].forEach(key => buyer[key] = data.get(key));
    buyer.verification = buyer.email ? (validateEmail(buyer.email) ? "Valid Format" : "Invalid Format") : "Not Checked";
    saveBuyers(); bootstrap.Modal.getOrCreateInstance(document.getElementById("buyerModal")).hide();
    refreshAll(); showToast("Buyer updated.");
  });

  document.getElementById("manualForm").addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") || "").trim();
    const buyer = {
      id:"M"+Date.now(), company:String(data.get("company")).trim(), contact:String(data.get("contact")).trim(), country:String(data.get("country")).trim(), city:String(data.get("city")).trim(),
      email, phone:String(data.get("phone")).trim(), website:String(data.get("website")).trim(), category:String(data.get("category")), buyerType:String(data.get("buyerType")), source:"Manual",
      verification:email ? (validateEmail(email) ? "Valid Format" : "Invalid Format") : "Not Checked", leadStatus:String(data.get("leadStatus")), createdAt:new Date().toISOString().slice(0,10)
    };
    if (!buyer.company || !buyer.country || !buyer.category) { showToast("Please complete required fields.", "bg-danger"); return; }
    buyers.unshift(buyer); saveBuyers(); event.currentTarget.reset(); refreshAll();
    showToast("Buyer saved successfully."); navigate("buyers");
  });

  document.getElementById("fetchApi").addEventListener("click", () => {
    const loading = document.getElementById("apiLoading"), output = document.getElementById("apiResponse"), error = document.getElementById("apiError"), importButton = document.getElementById("importApi");
    loading.classList.remove("d-none"); output.classList.add("d-none"); error.classList.add("d-none"); importButton.classList.add("d-none");
    document.getElementById("apiStatus").textContent = "Connecting";
    setTimeout(() => {
      try {
        fetchedApiBuyers = [
          {id:"API"+Date.now()+"A",company:"Orion Bulk Import",contact:"Mia Thompson",country:"United Kingdom",city:"London",email:"mia@orionbulk.co.uk",phone:"+44 20 5555 0181",website:"https://orionbulk.co.uk",category:"Consumer Goods",buyerType:"Importer",source:"API",verification:"Valid Format",leadStatus:"New",createdAt:new Date().toISOString().slice(0,10)},
          {id:"API"+Date.now()+"B",company:"Vanguard Supply Group",contact:"Pierre Dubois",country:"France",city:"Lyon",email:"pierre@vanguardsupply.fr",phone:"+33 4 5555 0199",website:"https://vanguardsupply.fr",category:"Industrial Goods",buyerType:"Wholesaler",source:"API",verification:"Valid Format",leadStatus:"New",createdAt:new Date().toISOString().slice(0,10)},
          {id:"API"+Date.now()+"C",company:"Desert Pearl Trading",contact:"Omar Hassan",country:"Saudi Arabia",city:"Riyadh",email:"omar@desertpearl.sa",phone:"+966 11 555 0123",website:"https://desertpearl.sa",category:"Textiles",buyerType:"Distributor",source:"API",verification:"Valid Format",leadStatus:"New",createdAt:new Date().toISOString().slice(0,10)}
        ];
        const response = {demo:true,service:"Mock buyer API",endpoint:document.getElementById("apiEndpoint").value,count:fetchedApiBuyers.length,records:fetchedApiBuyers};
        loading.classList.add("d-none"); output.classList.remove("d-none");
        output.textContent = JSON.stringify(response,null,2);
        document.getElementById("responseCount").textContent = `${fetchedApiBuyers.length} records`;
        document.getElementById("apiStatus").textContent = "Connected (Demo)";
        importButton.classList.remove("d-none");
      } catch (err) {
        loading.classList.add("d-none"); error.classList.remove("d-none"); error.textContent = "Demo API error: " + err.message; document.getElementById("apiStatus").textContent = "Error";
      }
    }, 900);
  });
  document.getElementById("importApi").addEventListener("click", () => {
    if (!fetchedApiBuyers.length) return;
    const existing = new Set(buyers.map(b => b.company.toLowerCase()));
    let added = 0;
    fetchedApiBuyers.forEach(record => { if (!existing.has(record.company.toLowerCase())) { buyers.unshift(record); added++; } });
    saveBuyers(); refreshAll(); showToast(`${added} demo records imported.`);
    document.getElementById("importApi").classList.add("d-none");
  });

  document.getElementById("verifyAll").addEventListener("click", () => {
    buyers.forEach(b => { b.verification = b.email ? (validateEmail(b.email) ? "Valid Format" : "Invalid Format") : "Not Checked"; });
    saveBuyers();
    renderVerifyTable(document.getElementById("verifySearch").value.trim().toLowerCase());
    refreshAll();
    showToast("Email formats checked.");
  });
  document.getElementById("verifySearch").addEventListener("input", event => renderVerifyTable(event.target.value.trim().toLowerCase()));
  document.getElementById("verifyTableBody").addEventListener("click", event => {
    const button = event.target.closest(".verify-one"); if (!button) return;
    const buyer = buyers.find(b => b.id === button.dataset.id);
    if (!buyer) return;
    buyer.verification = buyer.email ? (validateEmail(buyer.email) ? "Valid Format" : "Invalid Format") : "Not Checked";
    saveBuyers(); renderVerifyTable(document.getElementById("verifySearch").value.trim().toLowerCase()); refreshAll(); showToast("Format check completed.");
  });

  document.getElementById("emailBuyer").addEventListener("change", updateEmailPreview);
  document.getElementById("emailSubject").addEventListener("input", updateEmailPreview);
  document.getElementById("emailMessage").addEventListener("input", updateEmailPreview);
  document.querySelectorAll(".placeholder-chip").forEach(button => button.addEventListener("click", () => {
    const message = document.getElementById("emailMessage"), start = message.selectionStart, end = message.selectionEnd;
    message.setRangeText(button.dataset.placeholder,start,end,"end"); message.dispatchEvent(new Event("input"));
  }));
  document.getElementById("copyEmail").addEventListener("click", async () => {
    updateEmailPreview();
    const text = `Subject: ${document.getElementById("previewSubject").textContent}\n\n${document.getElementById("previewBody").textContent}`;
    try { await navigator.clipboard.writeText(text); showToast("Email content copied."); } catch (_) { showToast("Clipboard access unavailable.", "bg-warning"); }
  });

  document.getElementById("exportAll").addEventListener("click", () => csvDownload(buyers,"all-buyers.csv"));
  document.getElementById("exportFiltered").addEventListener("click", () => csvDownload(filteredBuyerRows(),"filtered-buyers.csv"));
  document.getElementById("exportSelected").addEventListener("click", () => {
    const ids = [...document.querySelectorAll(".buyer-checkbox:checked")].map(cb => cb.value);
    csvDownload(buyers.filter(b => ids.includes(b.id)), "selected-buyers.csv");
  });
  document.getElementById("printReport").addEventListener("click", () => window.print());
  document.getElementById("resetDemo").addEventListener("click", () => {
    if (!confirm("Reset all local buyer data to the original demo dataset?")) return;
    buyers = structuredClone(demoBuyers); saveBuyers(); refreshAll(); showToast("Demo data restored.");
  });

  refreshAll();
  setTimeout(() => renderCharts(), 100);
});
