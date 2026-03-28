/* ── State ─────────────────────────────────────────────────── */
let activeTier     = "mid";
let activeMonster  = null;

/* ── Boot ──────────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  buildSidebar();
  buildQuickPicks();
  document.getElementById("search").addEventListener("input", filterSidebar);
});

/* ── Sidebar ───────────────────────────────────────────────── */
function buildSidebar() {
  const sections = [
    { key: "common", label: "Common Tasks" },
    { key: "boss",   label: "Bosses" },
    { key: "slayer", label: "Slayer Only" }
  ];
  const nav = document.getElementById("nav");
  nav.innerHTML = "";

  sections.forEach(({ key, label }) => {
    const monsters = Object.entries(DATA).filter(([, d]) => d.category === key);
    if (!monsters.length) return;

    const section = document.createElement("div");
    section.className = "nav-section";
    section.dataset.section = key;

    const title = document.createElement("div");
    title.className = "nav-section-title";
    title.textContent = label;
    section.appendChild(title);

    monsters.forEach(([name, d]) => {
      const btn = document.createElement("button");
      btn.className = "nav-btn";
      btn.dataset.monster = name;

      const dot = document.createElement("span");
      dot.className = "dot dot-" + d.style;

      const label = document.createElement("span");
      label.textContent = name;

      btn.appendChild(dot);
      btn.appendChild(label);
      btn.addEventListener("click", () => loadMonster(name));
      section.appendChild(btn);
    });

    nav.appendChild(section);
  });
}

function filterSidebar() {
  const q = document.getElementById("search").value.toLowerCase().trim();
  document.querySelectorAll(".nav-btn").forEach(btn => {
    const match = btn.dataset.monster.toLowerCase().includes(q);
    btn.style.display = match ? "" : "none";
  });
  document.querySelectorAll(".nav-section").forEach(sec => {
    const anyVisible = [...sec.querySelectorAll(".nav-btn")].some(b => b.style.display !== "none");
    sec.style.display = anyVisible ? "" : "none";
  });
}

/* ── Quick Picks ───────────────────────────────────────────── */
function buildQuickPicks() {
  const wrap = document.getElementById("quick-picks");
  QUICK_PICKS.forEach(name => {
    if (!DATA[name]) return;
    const pill = document.createElement("button");
    pill.className = "quick-pill";
    pill.textContent = name;
    pill.addEventListener("click", () => loadMonster(name));
    wrap.appendChild(pill);
  });
}

/* ── Load Monster ──────────────────────────────────────────── */
function loadMonster(name) {
  const d = DATA[name];
  if (!d) return;

  activeMonster = name;
  activeTier    = "mid";

  // sidebar highlight
  document.querySelectorAll(".nav-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.monster === name);
  });

  // toggle views
  document.getElementById("empty-state").hidden   = true;
  document.getElementById("monster-page").hidden  = false;

  // render
  document.getElementById("monster-page").innerHTML = buildMonsterHTML(name, d);

  // tier buttons
  document.querySelectorAll(".tier-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tier === activeTier);
    btn.addEventListener("click", () => setTier(btn.dataset.tier, name));
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ── Build Monster Page HTML ───────────────────────────────── */
function buildMonsterHTML(name, d) {
  return `
    ${buildHeader(name, d)}
    <div class="gear-inv-grid">
      ${buildGearCard(d)}
      ${buildInvCard(d)}
    </div>
    ${buildReqCard(d)}
    ${buildLocations(d)}
    ${buildSteps(d)}
    ${buildTipsDrops(d)}
  `;
}

/* ── Header ────────────────────────────────────────────────── */
function buildHeader(name, d) {
  const styleTag = `<span class="tag tag-${d.style}">${capitalize(d.style)}</span>`;
  const slayTag  = d.slayerReq ? `<span class="tag">Slayer ${d.slayerReq}</span>` : "";
  const locTag   = `<span class="tag">${d.location}</span>`;
  return `
    <div class="mon-header">
      <div class="mon-name">${name}</div>
      <div class="tag-row">${styleTag}${slayTag}${locTag}</div>
    </div>
  `;
}

/* ── Gear Card ─────────────────────────────────────────────── */
function buildGearCard(d) {
  const gear = d.gear[activeTier];
  return `
    <div class="card" id="gear-card">
      <div class="card-title">Gear Setup</div>
      <div class="tier-btns">
        <button class="tier-btn" data-tier="budget">Budget</button>
        <button class="tier-btn active" data-tier="mid">Mid</button>
        <button class="tier-btn" data-tier="bis">BiS</button>
      </div>
      <div class="silhouette-wrap">
        ${buildSVG(gear)}
        <div class="slot-list">
          ${SLOT_ORDER.map(slot => {
            const [icon, name] = gear[slot] || ["","—"];
            if (!name || name === "—") return "";
            return `<div class="slot-row">
              <span class="slot-label">${slot}</span>
              <span class="slot-icon">${icon}</span>
              <span class="slot-name">${name}</span>
            </div>`;
          }).join("")}
        </div>
      </div>
    </div>
  `;
}

/* ── SVG Silhouette ────────────────────────────────────────── */
function buildSVG(gear) {
  // Slot positions on the silhouette [cx, cy, w, h]
  const positions = {
    head:   [45, 12,  28, 20],
    cape:   [10, 38,  20, 22],
    neck:   [74, 36,  20, 18],
    body:   [45, 52,  32, 26],
    legs:   [45, 82,  32, 24],
    weapon: [10, 62,  20, 24],
    shield: [80, 62,  20, 24],
    hands:  [10, 84,  18, 16],
    feet:   [45,110,  30, 16],
    ring:   [80, 84,  18, 16],
    ammo:   [78, 18,  18, 16],
  };

  const slots = SLOT_ORDER.filter(s => s !== "ammo"); // rendered separately

  let overlays = "";
  SLOT_ORDER.forEach(slot => {
    const pos = positions[slot];
    if (!pos) return;
    const [cx, cy, w, h] = pos;
    const [icon, name] = gear[slot] || ["",""];
    if (!icon || name === "—") return;
    const x = cx - w/2, y = cy - h/2;
    overlays += `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"
            fill="rgba(200,169,74,0.15)" stroke="rgba(200,169,74,0.5)" stroke-width="1"/>
      <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="12">${icon}</text>
    `;
  });

  return `
    <svg id="silhouette-svg" viewBox="0 0 90 130" width="90" height="130"
         xmlns="http://www.w3.org/2000/svg">
      <!-- Body shape -->
      <ellipse cx="45" cy="12" rx="13" ry="12" fill="#1e1e18" stroke="#3a3830" stroke-width="1"/>
      <rect x="28" y="36" width="34" height="32" rx="3" fill="#1e1e18" stroke="#3a3830" stroke-width="1"/>
      <rect x="14" y="38" width="14" height="32" rx="3" fill="#1e1e18" stroke="#3a3830" stroke-width="1"/>
      <rect x="62" y="38" width="14" height="32" rx="3" fill="#1e1e18" stroke="#3a3830" stroke-width="1"/>
      <rect x="29" y="68" width="14" height="38" rx="3" fill="#1e1e18" stroke="#3a3830" stroke-width="1"/>
      <rect x="47" y="68" width="14" height="38" rx="3" fill="#1e1e18" stroke="#3a3830" stroke-width="1"/>
      <!-- Slot overlays -->
      ${overlays}
    </svg>
  `;
}

/* ── Inventory Card ────────────────────────────────────────── */
function buildInvCard(d) {
  const cells = [];
  for (let i = 0; i < 28; i++) {
    const item = d.inventory[i];
    if (item) {
      cells.push(`
        <div class="inv-cell ${item.required ? "required" : ""}">
          <div class="inv-icon">${item.icon}</div>
          <div class="inv-name">${item.name}</div>
          ${item.qty ? `<div class="inv-qty">${item.qty}</div>` : ""}
        </div>
      `);
    } else {
      cells.push(`<div class="inv-cell empty"><div class="inv-icon" style="opacity:0.3">▪</div></div>`);
    }
  }
  return `
    <div class="card">
      <div class="card-title">Inventory (28 slots)</div>
      <div class="inv-grid">${cells.join("")}</div>
    </div>
  `;
}

/* ── Required Items Card ───────────────────────────────────── */
function buildReqCard(d) {
  if (!d.required.length && !d.recommendations.length) return "";
  const reqs  = d.required.map(r => `<span class="pill pill-red">${r}</span>`).join("");
  const recs  = (d.recommendations || []).map(r => `<span class="pill pill-grey">${r}</span>`).join("");
  const body  = reqs || recs ? `<div class="pill-row">${reqs}${recs}</div>` : "";
  if (!body) return "";
  return `
    <div class="card ${d.required.length ? "req-card" : ""}" style="margin-bottom:24px">
      <div class="card-title">Requirements & Tips</div>
      ${body}
    </div>
  `;
}

/* ── Locations ─────────────────────────────────────────────── */
function buildLocations(d) {
  const cards = d.locations.map(loc => `
    <div class="card loc-card ${loc.recommended ? "recommended" : ""}">
      <div class="loc-name">
        ${loc.name}
        ${loc.recommended ? `<span class="rec-badge">Recommended</span>` : ""}
      </div>
      <div class="loc-how">${loc.how}</div>
    </div>
  `).join("");
  return `
    <h3 class="section-title">Where to Kill</h3>
    <div class="locations-wrap">${cards}</div>
  `;
}

/* ── Steps ─────────────────────────────────────────────────── */
function buildSteps(d) {
  const steps = d.steps.map((s, i) => `
    <div class="step-row">
      <div class="step-num">${i + 1}</div>
      <div class="step-text">${s}</div>
    </div>
  `).join("");
  return `
    <h3 class="section-title">Step-by-Step Strategy</h3>
    <div class="steps-wrap">${steps}</div>
  `;
}

/* ── Tips + Drops ──────────────────────────────────────────── */
function buildTipsDrops(d) {
  const recs  = (d.recommendations || []).map(r => `<span class="pill pill-grey">${r}</span>`).join("");
  const drops = (d.drops || []).map(dr =>
    `<span class="pill ${dr.notable ? "pill-gold" : "pill-grey"}">${dr.name}</span>`
  ).join("");
  return `
    <div class="tips-drops-grid">
      <div class="card">
        <div class="card-title">Recommended</div>
        <div class="pill-row">${recs || "<span class='pill pill-grey'>No extra tips</span>"}</div>
      </div>
      <div class="card">
        <div class="card-title">Notable Drops</div>
        <div class="pill-row">${drops || "<span class='pill pill-grey'>None notable</span>"}</div>
      </div>
    </div>
  `;
}

/* ── Tier Switching ────────────────────────────────────────── */
function setTier(tier, name) {
  activeTier = tier;
  const d    = DATA[name];
  const gear = d.gear[tier];

  // update buttons
  document.querySelectorAll(".tier-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tier === tier);
  });

  // re-render SVG
  document.getElementById("silhouette-svg").outerHTML = buildSVG(gear);

  // re-render slot list
  const slotList = document.querySelector(".slot-list");
  slotList.innerHTML = SLOT_ORDER.map(slot => {
    const [icon, itemName] = gear[slot] || ["","—"];
    if (!itemName || itemName === "—") return "";
    return `<div class="slot-row">
      <span class="slot-label">${slot}</span>
      <span class="slot-icon">${icon}</span>
      <span class="slot-name">${itemName}</span>
    </div>`;
  }).join("");
}

/* ── Helpers ───────────────────────────────────────────────── */
function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
