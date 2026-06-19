// Stargazer concept prototype — vanilla JS, no build step.

/* ---------- Starfield ---------- */
(function starfield() {
  const c = document.getElementById("stars");
  const ctx = c.getContext("2d");
  let stars = [];
  function resize() {
    c.width = innerWidth; c.height = innerHeight;
    stars = Array.from({ length: Math.min(220, Math.floor(innerWidth / 6)) }, () => ({
      x: Math.random() * c.width, y: Math.random() * c.height,
      r: Math.random() * 1.3 + 0.2, a: Math.random(), s: Math.random() * 0.02 + 0.004,
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, c.width, c.height);
    for (const st of stars) {
      st.a += st.s; const tw = (Math.sin(st.a) + 1) / 2;
      ctx.globalAlpha = 0.25 + tw * 0.75;
      ctx.fillStyle = "#cdd7ff";
      ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, 7); ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  addEventListener("resize", resize); resize(); draw();
})();

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const grad = (cols) => `linear-gradient(135deg, ${cols[0]}, ${cols[1]})`;
const CAP_LABEL = { easy: "Easy tonight", moderate: "Moderate", hard: "Challenging" };

/* ---------- Render discovery feed ---------- */
function renderFeed() {
  const grid = $("#feed");
  grid.innerHTML = OBJECTS.map((o) => `
    <div class="card" data-id="${o.id}">
      <div class="thumb" style="background:${grad(o.color)}">
        <span class="badge ${o.capturability}">${CAP_LABEL[o.capturability]}</span>
      </div>
      <div class="body">
        <h3>${o.name}</h3>
        <div class="cat">${o.catalog} · ${o.type}</div>
        <div class="tagline">${o.tagline}</div>
      </div>
    </div>`).join("");
  grid.querySelectorAll(".card").forEach((card) =>
    card.addEventListener("click", () => openCapture(card.dataset.id)));
}

function renderEvents() {
  $("#events").innerHTML = EVENTS.map((e) => `
    <div class="event">
      <div class="when">${e.when}</div>
      <h4>${e.name}</h4>
      <p>${e.note}</p>
    </div>`).join("");
}

/* ---------- Capture flow state ---------- */
const state = { object: null, telescope: null, preset: null, format: "jpeg", dest: "Download" };

function recommendScope(obj) {
  return TELESCOPES.find((t) => t.tier === obj.recommendedTier) || TELESCOPES[0];
}

function price() {
  if (!state.telescope || !state.preset) return 0;
  const demand = 1.0; // illustrative multiplier
  return state.telescope.ratePerMin * state.preset.minutes * demand;
}

function eta() {
  const w = state.telescope?.weather;
  if (w === "clear") return "Queued for tonight — clear skies at host site";
  return "Auto-scheduled for next clear window (~1–2 nights)";
}

/* ---------- Render modal ---------- */
function openCapture(id) {
  const o = OBJECTS.find((x) => x.id === id);
  state.object = o;
  state.telescope = recommendScope(o);
  state.preset = PRESETS[1];
  state.format = "jpeg";
  state.dest = "Download";
  drawModal();
  $("#backdrop").classList.add("open");
}

function closeModal() { $("#backdrop").classList.remove("open"); }

function drawModal() {
  const o = state.object;
  $("#modal").innerHTML = `
    <div class="preview" style="background:${grad(o.color)}">
      <button class="close" id="closeBtn">×</button>
      <div class="obj-name"><h2>${o.name}</h2><span>${o.catalog} · ${o.type}</span></div>
    </div>
    <div class="content">
      <div class="rows">
        <span>Altitude: <b>${o.altitude}</b></span>
        <span>Sky: <b>${o.hemisphere}</b></span>
        <span>Capturability: <b>${CAP_LABEL[o.capturability]}</b></span>
        <span>Recommended: <b>${o.recommendedTier}</b></span>
      </div>

      <div class="label">Choose a telescope</div>
      <div class="opts" id="scopeOpts">
        ${TELESCOPES.map((t) => `
          <div class="opt ${t.id === state.telescope.id ? "sel" : ""}" data-scope="${t.id}">
            <div class="t">${t.name}</div>
            <div class="s">${t.tier} · ${t.site} · Bortle ${t.bortle}</div>
            <div class="weather ${t.weather === "clear" ? "clear" : "partly"}">
              ${t.weather === "clear" ? "☀ Clear now" : "⛅ Partly cloudy"} · $${t.ratePerMin.toFixed(2)}/min
            </div>
          </div>`).join("")}
      </div>

      <div class="label">Capture budget</div>
      <div class="opts" id="presetOpts">
        ${PRESETS.map((p) => `
          <div class="opt ${p.id === state.preset.id ? "sel" : ""}" data-preset="${p.id}">
            <div class="t">${p.label} · ${p.minutes} min</div>
            <div class="s">${p.blurb}</div>
          </div>`).join("")}
      </div>

      <div class="label">Output format</div>
      <div class="opts" id="formatOpts">
        ${FORMATS.map((f) => `
          <div class="opt ${f.id === state.format ? "sel" : ""}" data-format="${f.id}">
            <div class="t">${f.label} ${f.pro ? '<span class="pro-tag">PRO</span>' : ""}</div>
            <div class="s">${f.note}</div>
          </div>`).join("")}
      </div>

      <div class="label">Deliver to</div>
      <select class="dest-select" id="destSelect">
        ${DESTINATIONS.map((d) => `<option ${d === state.dest ? "selected" : ""}>${d}</option>`).join("")}
      </select>

      <div class="summary">
        <div>
          <div class="price">$<span id="priceVal">${price().toFixed(2)}</span>
            <small>· ${state.preset.minutes} min on ${state.telescope.name}</small></div>
          <div class="eta" id="etaVal">${eta()}</div>
        </div>
        <button class="cta" id="bookBtn">Book capture</button>
      </div>
    </div>`;

  wireModal();
}

function wireModal() {
  $("#closeBtn").addEventListener("click", closeModal);

  $("#scopeOpts").querySelectorAll(".opt").forEach((el) =>
    el.addEventListener("click", () => {
      state.telescope = TELESCOPES.find((t) => t.id === el.dataset.scope);
      drawModal();
    }));

  $("#presetOpts").querySelectorAll(".opt").forEach((el) =>
    el.addEventListener("click", () => {
      state.preset = PRESETS.find((p) => p.id === el.dataset.preset);
      drawModal();
    }));

  $("#formatOpts").querySelectorAll(".opt").forEach((el) =>
    el.addEventListener("click", () => {
      state.format = el.dataset.format;
      drawModal();
    }));

  $("#destSelect").addEventListener("change", (e) => { state.dest = e.target.value; });

  $("#bookBtn").addEventListener("click", confirmBooking);
}

function confirmBooking() {
  const o = state.object, t = state.telescope, p = state.preset;
  const fmt = FORMATS.find((f) => f.id === state.format).label;
  $("#modal").innerHTML = `
    <div class="content confirm">
      <div class="check">✓</div>
      <h2>Capture booked!</h2>
      <p><b>${o.name}</b> (${o.catalog}) · ${p.minutes} min</p>
      <p>${t.name} — ${t.site}</p>
      <p>${eta()}</p>
      <p>Delivering ${fmt} to <b>${state.dest}</b></p>
      <p style="margin-top:16px; font-size:12px;">We'll auto-reschedule and refund credits if clouds roll in. ✦</p>
      <button class="cta" id="doneBtn" style="margin-top:18px;">Done</button>
    </div>`;
  $("#doneBtn").addEventListener("click", closeModal);
}

/* ---------- Init ---------- */
renderFeed();
renderEvents();
$("#backdrop").addEventListener("click", (e) => { if (e.target.id === "backdrop") closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
