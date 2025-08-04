// Asociados
const asociados = [{"login": "bricafon", "turno": "DB", "procesos": ["Pick", "Pit", "Pack", "Rebin", "Dock"], "color": "dodgerblue"}, {"login": "islrica", "turno": "D5", "procesos": ["Pick", "Dock"], "color": "gold"}, {"login": "anorvpma", "turno": "DX", "procesos": ["Pick", "Dock"], "color": "tomato"}, {"login": "seguralm", "turno": "DB", "procesos": ["Pick", "Dock", "Trans"], "color": "violet"}, {"login": "ivzpauli", "turno": "DX", "procesos": ["Pick", "Dock"], "color": "limegreen"}, {"login": "isavargy", "turno": "D5", "procesos": ["Pick", "Dock"], "color": "orange"}, {"login": "pinedrol", "turno": "DX", "procesos": ["Dock", "Pick"], "color": "orchid"}, {"login": "gagibran", "turno": "DB", "procesos": ["Pick", "Pack", "Rebin", "Dock", "Capitan"], "color": "teal"}, {"login": "aedsonsa", "turno": "DB", "procesos": ["Pick", "Dock", "Capitan", "TDR"], "color": "darkred"}, {"login": "quirozzg", "turno": "DX", "procesos": ["Pick", "Pack", "Dock"], "color": "slateblue"}];

// State
let asignaciones = JSON.parse(localStorage.getItem("asignaciones_v3")) || {};
let currentDate = new Date();

// DOM elements
const calendarEl = document.getElementById("calendar");
const monthYearEl = document.getElementById("monthYear");
const popup = document.getElementById("popup");
const popupBody = document.getElementById("popupBody");

// Render calendar
function renderCalendar() {
  calendarEl.innerHTML = "";
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  monthYearEl.textContent = currentDate.toLocaleString("es-MX", { month: 'long', year: 'numeric' });
  for (let i = 0; i < firstDay; i++) {
    calendarEl.appendChild(document.createElement("div"));
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const cell = document.createElement("div");
    const dayNum = document.createElement("div");
    dayNum.className = "day-number";
    dayNum.textContent = d;
    cell.appendChild(dayNum);
    const dateKey = `${year}-${month+1}-${d}`;
    (asignaciones[dateKey] || []).forEach(a => {
      const strip = document.createElement("div");
      strip.className = "asignacion";
      strip.textContent = a.login;
      strip.style.background = a.color;
      cell.appendChild(strip);
    });
    cell.addEventListener("click", () => showPopup(dateKey));
    calendarEl.appendChild(cell);
  }
}

// Show popup
function showPopup(dateKey) {
  popupBody.innerHTML = `<h3>Asignar a ${dateKey}</h3>`;
  asociados.forEach(a => {
    const wrapper = document.createElement("div");
    wrapper.style.marginBottom = "10px";
    const vacBtn = document.createElement("button");
    vacBtn.className = "small";
    vacBtn.textContent = "Vacaciones";
    vacBtn.addEventListener("click", () => assignDay(dateKey, a.login, false));
    const dpBtn = document.createElement("button");
    dpBtn.className = "small";
    dpBtn.textContent = "DP";
    dpBtn.addEventListener("click", () => assignDay(dateKey, a.login, true));
    wrapper.innerHTML = `<strong style="color:${a.color}">${a.login}</strong> (${a.turno})<br><small>${a.procesos.join(", ")}</small><br>`;
    wrapper.appendChild(vacBtn);
    wrapper.appendChild(dpBtn);
    popupBody.appendChild(wrapper);
  });
  popup.classList.remove("hidden");
}

// Close popup
function closePopup() {
  popup.classList.add("hidden");
}

// Assign day
function assignDay(dateKey, login, dp) {
  const a = asociados.find(x => x.login === login);
  if (!a) return;
  if (!asignaciones[dateKey]) asignaciones[dateKey] = [];
  asignaciones[dateKey].push({ login, color: dp ? 'gray' : a.color });
  localStorage.setItem("asignaciones_v3", JSON.stringify(asignaciones));
  renderCalendar();
  closePopup();
}

// Navigation
document.getElementById("prevMonth").addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar();
});
document.getElementById("nextMonth").addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar();
});

// Initialize
renderCalendar();
