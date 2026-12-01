const SERVICES = [
  {
    n: "Car rental + driver",
    d: "Explore Lombok on your own schedule",
  },
  { n: "Tour & guide", d: "Guide for waterfalls, rice fields, and villages" },
  { n: "Hotel or airport transfer", d: "Hotels, harbors, and other pickup locations" },
];
const PLACES = [
  {
    n: "Benang Kelambu",
    a: "Aik Berik",
    k: "falls",
    g: "A",
    bg: "#cfe6e0",
  },
  {
    n: "Pantai Selong Belanak",
    a: "Selong Belanak",
    k: "beach",
    g: "A",
    bg: "#f6e3bd",
  },
  {
    n: "Air Terjun Sendang Gile",
    a: "Senaru",
    k: "falls",
    g: "A",
    bg: "#d6e8d2",
  },
  { n: "Gili Kondo", a: "Sambelia", k: "island", g: "A", bg: "#d3ecee" },
  { n: "Sekotong", a: "Sekotong", k: "beach", g: "A", bg: "#fbe0c9" },
  {
    n: "Bangsal Harbor",
    a: "Bangsal",
    k: "boat",
    g: "A",
    bg: "#d6e4ee",
  },
  {
    n: "Sarang Walet Waterfall",
    a: "Tetebatu",
    k: "falls",
    g: "B",
    bg: "#d3e8d8",
  },
  {
    n: "Durian Indah Waterfall",
    a: "Tetebatu",
    k: "falls",
    g: "B",
    bg: "#cfe6e0",
  },
  {
    n: "Monkey Forest",
    a: "Tetebatu",
    k: "forest",
    g: "B",
    bg: "#d8e6c4",
  },
  {
    n: "Tetebatu Rice Fields",
    a: "Tetebatu",
    k: "field",
    g: "B",
    bg: "#e3eebc",
  },
  {
    n: "Pringgasela Weaving Village",
    a: "Pringgasela",
    k: "weave",
    g: "B",
    bg: "#f6dccf",
  },
  {
    n: "Loyok Tourism Village",
    a: "Loyok",
    k: "village",
    g: "B",
    bg: "#f1e3c0",
  },
];
const ART = {
  beach:
    '<circle cx="150" cy="52" r="20" fill="#f0b43c"/><rect y="104" width="200" height="50" fill="#2a9aa0"/><path d="M0 120q25-10 50 0t50 0 50 0 50 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/><path d="M0 150q60-26 120-8t80-6v90H0Z" fill="#ecd19a"/><path d="M52 160V110" stroke="#7a5a35" stroke-width="5"/><path d="M52 110q-22-4-30 12M52 110q20-10 34 4M52 110q-4-20-22-20M52 110q10-18 28-14" stroke="#4f8f3e" stroke-width="5" fill="none" stroke-linecap="round"/>',
  falls:
    '<path d="M20 215V60q40-30 80-10t80-6V215Z" fill="#6b8f6a"/><path d="M92 54h26v110H92Z" fill="#e9f7f8"/><path d="M98 54v110M106 54v110M113 54v110" stroke="#bfe3e8" stroke-width="2"/><ellipse cx="105" cy="172" rx="52" ry="14" fill="#2a9aa0"/><ellipse cx="105" cy="168" rx="26" ry="6" fill="#e9f7f8" opacity=".8"/><circle cx="48" cy="170" r="9" fill="#8a9488"/><circle cx="160" cy="176" r="11" fill="#8a9488"/>',
  island:
    '<rect y="108" width="200" height="107" fill="#2a9aa0"/><path d="M0 130q25-8 50 0t50 0 50 0 50 0" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/><ellipse cx="100" cy="132" rx="62" ry="16" fill="#f0dfb0"/><path d="M96 130V84" stroke="#7a5a35" stroke-width="5"/><path d="M96 84q-22-4-30 12M96 84q20-10 34 4M96 84q-4-20-22-20M96 84q10-18 28-14" stroke="#4f8f3e" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="160" cy="46" r="16" fill="#f0b43c"/>',
  boat: '<rect y="112" width="200" height="103" fill="#3f86a8"/><path d="M0 132q25-8 50 0t50 0 50 0 50 0" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/><path d="M52 122h96l-14 26H66Z" fill="#e2552e"/><path d="M100 122V62l34 50Z" fill="#fff"/><path d="M100 122V52" stroke="#23201c" stroke-width="3"/><circle cx="40" cy="48" r="16" fill="#f0b43c"/>',
  forest:
    '<path d="M0 170h200v45H0Z" fill="#6f9d4a"/><g fill="#3f7a3b"><circle cx="40" cy="110" r="38"/><circle cx="105" cy="94" r="46"/><circle cx="164" cy="112" r="36"/></g><g fill="#5b4631"><rect x="36" y="130" width="8" height="42"/><rect x="100" y="126" width="9" height="46"/><rect x="160" y="130" width="8" height="42"/></g><circle cx="132" cy="150" r="9" fill="#9a6b3e"/><circle cx="129" cy="146" r="4" fill="#d9b48a"/>',
  field:
    '<path d="M0 90q50-30 100-10t100-14V215H0Z" fill="#8bbd5a"/><path d="M0 120q60-20 110-4t90-8" stroke="#5e9a3e" stroke-width="10" fill="none"/><path d="M0 148q60-20 110-4t90-8" stroke="#6faa48" stroke-width="12" fill="none"/><path d="M0 178q60-20 110-4t90-8" stroke="#5e9a3e" stroke-width="14" fill="none"/><path d="M0 72l50-34 50 34 50-26 50 24V94H0Z" fill="#7d9a8c" opacity=".85"/>',
  weave:
    '<rect width="200" height="215" fill="#c8452a"/><g><rect y="30" width="200" height="22" fill="#0e6b73"/><rect y="88" width="200" height="22" fill="#f0b43c"/><rect y="146" width="200" height="22" fill="#0e6b73"/></g><g fill="#fbf1de"><path d="M20 41l10-8 10 8-10 8Zm40 0l10-8 10 8-10 8Zm40 0l10-8 10 8-10 8Zm40 0l10-8 10 8-10 8Zm40 0l10-8 10 8-10 8Z"/><path d="M20 99l10-8 10 8-10 8Zm40 0l10-8 10 8-10 8Zm40 0l10-8 10 8-10 8Zm40 0l10-8 10 8-10 8Zm40 0l10-8 10 8-10 8Z"/></g><path d="M0 70h200M0 128h200M0 186h200" stroke="#fbf1de" stroke-width="3" stroke-dasharray="6 6"/>',
  village:
    '<path d="M0 168h200v47H0Z" fill="#9bbf6a"/><g><path d="M20 130l32-34 32 34Z" fill="#b8883f"/><rect x="28" y="130" width="48" height="38" fill="#e8d3a2"/><rect x="45" y="144" width="14" height="24" fill="#7a5a35"/><path d="M104 120l38-40 38 40Z" fill="#b8883f"/><rect x="112" y="120" width="52" height="48" fill="#e8d3a2"/><rect x="132" y="138" width="16" height="30" fill="#7a5a35"/></g><path d="M176 168V130" stroke="#7a5a35" stroke-width="4"/><circle cx="176" cy="120" r="14" fill="#4f8f3e"/>',
};
const dstSel = document.getElementById("dst");
dstSel.innerHTML =
  '<option value="">Choose a destination</option>' +
  PLACES.map((p) => `<option value="${p.n}">${p.n}</option>`).join("");
["A", "B"].forEach((gk) => {
  document.getElementById("docs" + gk).innerHTML = PLACES.filter(
    (p) => p.g === gk,
  )
    .map(
      (p) => `
 <article class="doc"><div class="ph" style="background:${p.bg}">
  <svg viewBox="0 0 200 215" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ART[p.k]}</svg><span class="tag">${p.a}</span></div>
  <div><h3>${p.n}</h3></div>
  <div class="foot"><span>Lombok</span><button data-book data-dest="${p.n}">Ask about the route</button></div></article>`,
    )
    .join("");
});

/* ---------- progress nav ---------- */
const LABELS = [
  ["01", "Discover"],
  ["02", "Contact"],
  ["03", "Details"],
  ["04", "Rate"],
  ["05", "Agreement"],
  ["06", "Confirm"],
  ["07", "Departure"],
  ["08", "Review"],
];
const N = LABELS.length;
const progEl = document.getElementById("prog");
progEl.innerHTML = LABELS.map(
  (l, i) =>
    `<button data-go="${i}"><small>${l[0]}</small><span>${l[1]}</span><div class="bar"><i></i></div></button>`,
).join("");
const progBtns = [...progEl.children],
  bars = progBtns.map((b) => b.querySelector("i"));
const stepEls = [...document.querySelectorAll(".step")];
const journey = document.querySelector(".journey");
function journeyRange() {
  return journey.offsetHeight - innerHeight;
}
function goStep(i) {
  const top = journey.getBoundingClientRect().top + scrollY;
  scrollTo({
    top: top + journeyRange() * (i / (N - 1)) * 0.999,
    behavior: "smooth",
  });
}
progBtns.forEach((b) =>
  b.addEventListener("click", () => goStep(+b.dataset.go)),
);
document.getElementById("skip").addEventListener("click", () => {
  scrollTo({
    top: journey.offsetTop + journey.offsetHeight,
    behavior: "smooth",
  });
});
document.getElementById("search").addEventListener("submit", (e) => {
  e.preventDefault();
  openModal({
    svc: document.getElementById("svc").value,
    dest: dstSel.value,
  });
});

/* ---------- inquiry modal ---------- */
const WA = "6281803694277";
const modal = document.getElementById("modal"),
  mbody = document.getElementById("mbody"),
  mnav = document.getElementById("mnav");
function defDate() {
  const d = new Date();
  d.setDate(d.getDate() + 3);
  return d.toISOString().slice(0, 10);
}
let st = {},
  lastFocus = null;
function openModal(o = {}) {
  lastFocus = document.activeElement;
  st = {
    step: 0,
    svc: o.svc || SERVICES[0].n,
    dest: o.dest || "",
    date: defDate(),
    time: "07.30",
    pax: "2",
    dur: "Full day",
    copied: false,
  };
  modal.hidden = false;
  renderModal();
  modal.querySelector("button")?.focus();
}
function closeModal() {
  modal.hidden = true;
  lastFocus && lastFocus.focus && lastFocus.focus();
}
function msg() {
  return `Hello MSDriver, I would like to ask about availability and rates.\nService: ${st.svc}\nDestination / route: ${st.dest || "(I will explain it)"}\nDate: ${st.date}\nPickup time: ${st.time}\nNumber of people: ${st.pax}\nRental duration: ${st.dur}\nPlease send the rate with inclusions/exclusions (fuel, tolls, parking, overtime). Thank you.`;
}
const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/"/g, "&quot;");
function renderModal() {
  [...mnav.children].forEach((li, i) => {
    li.className = i < st.step ? "done" : i === st.step ? "on" : "";
  });
  const x = '<button class="close" data-x aria-label="Close">✕</button>';
  if (st.step === 0) {
    mbody.innerHTML = `<div class="head"><div><h4>What service do you need?</h4><p style="margin:4px 0 0;color:var(--muted);font-size:13px">Choose one. You can adjust it in chat later.</p></div>${x}</div>
    ${SERVICES.map((s) => `<button class="opt ${s.n === st.svc ? "sel" : ""}" data-svc-i="${esc(s.n)}"><span><b>${s.n}</b><br><span style="color:var(--muted);font-size:12px">${s.d}</span></span></button>`).join("")}
    <label style="display:flex;flex-direction:column;gap:5px;font-size:11px;font-weight:700;letter-spacing:.08em;color:var(--muted);text-transform:uppercase" for="dest">Destination or route<select id="dest" data-f="dest"><option value="">Not decided yet</option>${PLACES.map((p) => `<option value="${esc(p.n)}" ${p.n === st.dest ? "selected" : ""}>${p.n}</option>`).join("")}</select></label>
    <div class="acts"><span></span><button class="pill dark" data-next>Continue →</button></div>`;
  } else if (st.step === 1) {
    mbody.innerHTML = `<div class="head"><div><h4>Trip details</h4><p style="margin:4px 0 0;color:var(--muted);font-size:13px">${st.svc}${st.dest ? " · " + st.dest : ""}</p></div>${x}</div>
    <div class="flds">
      <label for="f-date">Date<input id="f-date" type="date" data-f="date" value="${st.date}"></label>
      <label for="f-time">Pickup time<input id="f-time" type="time" data-f="time" value="${st.time.replace(".", ":")}"></label>
      <label for="f-pax">Number of people<input id="f-pax" type="number" min="1" max="20" data-f="pax" value="${st.pax}"></label>
      <label for="f-dur">Rental duration<select id="f-dur" data-f="dur">${["Half day", "Full day", "2 days", "3 days or more"].map((d) => `<option ${d === st.dur ? "selected" : ""}>${d}</option>`).join("")}</select></label>
    </div>
    <div class="acts"><button class="pill" data-prev>← Back</button><button class="pill dark" data-next>Continue →</button></div>`;
  } else {
    mbody.innerHTML = `<div class="head"><div><h4>Send via WhatsApp</h4><p style="margin:4px 0 0;color:var(--muted);font-size:13px">This message is prefilled. You can edit it before sending.</p></div>${x}</div>
    <pre class="brief" id="brief">${esc(msg())}</pre>
    <p id="cp" style="margin:0;font-size:12.5px;color:var(--coral);min-height:18px" aria-live="polite">${st.copied ? "Message copied." : ""}</p>
    <div class="acts"><button class="pill" data-prev>← Back</button><span style="display:flex;gap:8px;flex-wrap:wrap"><button class="pill dark" data-copy>Copy message</button><a class="pill or" href="https://wa.me/${WA}?text=${encodeURIComponent(msg())}" target="_blank" rel="noopener">Open WhatsApp ↗</a></span></div>`;
  }
}
function copyMsg() {
  const done = () => {
      st.copied = true;
      const c = document.getElementById("cp");
      if (c) c.textContent = "Message copied.";
    },
    fb = () => {
      const r = document.createRange();
      r.selectNodeContents(document.getElementById("brief"));
      const s = getSelection();
      s.removeAllRanges();
      s.addRange(r);
      const c = document.getElementById("cp");
      if (c) c.textContent = "Text selected. Copy it using your device.";
    };
  try {
    navigator.clipboard.writeText(msg()).then(done, fb);
  } catch (e) {
    fb();
  }
}
modal.addEventListener("input", (e) => {
  const f = e.target.dataset.f;
  if (!f) return;
  let v = e.target.value;
  if (f === "time") v = v.replace(":", ".");
  st[f] = v;
});
modal.addEventListener("click", (e) => {
  const t = e.target;
  if (t === modal || t.closest("[data-x]")) {
    closeModal();
    return;
  }
  const b = t.closest("button");
  if (!b) return;
  if (b.dataset.svcI !== undefined) {
    st.svc = b.dataset.svcI;
    renderModal();
  } else if (b.hasAttribute("data-copy")) {
    copyMsg();
  } else if (b.hasAttribute("data-next")) {
    st.step++;
    renderModal();
  } else if (b.hasAttribute("data-prev")) {
    st.step--;
    renderModal();
  }
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-book]");
  if (b && !modal.contains(b))
    openModal({
      svc: b.dataset.svc ? b.dataset.svc.replace("&amp;", "&") : undefined,
      dest: b.dataset.dest,
    });
});

/* ---------- 3D scene ---------- */
function startScene() {
  const canvas = document.getElementById("gl");
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: "high-performance",
    });
  } catch (e) {
    canvas.style.background = "#e6dcc0";
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const BG = 0xeee6d2;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BG);
  const F = '"Familjen Grotesk",sans-serif',
    FB = '"Hanken Grotesk",sans-serif';

  const C = {
    cream: 0xf4ead6,
    white: 0xffffff,
    teal: 0x0e6b73,
    teal2: 0x2a9aa0,
    coral: 0xe2552e,
    gold: 0xf0b43c,
    dark: 0x23201c,
    wood: 0xb67b45,
    green: 0x4f8f3e,
    green2: 0x7fb05a,
    grass: 0xb9cf8e,
    glass: 0x3b5a62,
    grey: 0xcfc8c1,
    road: 0x4a4742,
    thatch: 0xc89a4a,
    navy: 0x1d3b5c,
    sand: 0xe9dcb8,
  };
  const mats = {};
  const mat = (c) =>
    mats[c] ||
    (mats[c] = new THREE.MeshStandardMaterial({
      color: c,
      roughness: 0.85,
      metalness: 0,
    }));
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x2a9aa0,
    roughness: 0.25,
    transparent: true,
    opacity: 0.88,
  });
  function add(p, geo, c, x, y, z, sh = true) {
    const m = new THREE.Mesh(geo, mat(c));
    m.position.set(x, y, z);
    if (sh) {
      m.castShadow = true;
      m.receiveShadow = true;
    }
    p.add(m);
    return m;
  }
  const box = (p, w, h, d, c, x, y, z) =>
    add(p, new THREE.BoxGeometry(w, h, d), c, x, y + h / 2, z);
  const cyl = (p, rt, rb, h, c, x, y, z, s = 20) =>
    add(p, new THREE.CylinderGeometry(rt, rb, h, s), c, x, y + h / 2, z);
  const sph = (p, r, c, x, y, z) =>
    add(p, new THREE.SphereGeometry(r, 20, 14), c, x, y, z);

  function cv(w, h, fn) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d");
    fn(g, w, h);
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = 8;
    return t;
  }
  function rr(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }
  function tex(lines, w, h, bg, fg, font, align = "left") {
    return cv(w, h, (g) => {
      if (bg) {
        g.fillStyle = bg;
        g.fillRect(0, 0, w, h);
      }
      g.fillStyle = fg;
      g.textBaseline = "middle";
      g.textAlign = align;
      lines.forEach((l) => {
        g.font = l.font || font;
        g.fillStyle = l.fg || fg;
        g.fillText(l.t, align === "center" ? w / 2 : (l.x ?? 24), l.y);
      });
    });
  }
  function sign(p, t, w, h, x, y, z, ry = 0) {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({
        map: t,
        transparent: true,
        side: THREE.DoubleSide,
      }),
    );
    m.position.set(x, y, z);
    m.rotation.y = ry;
    p.add(m);
    return m;
  }
  function bubble(text, bg = "#ffffff", fg = "#0c3a40", w = 420, h = 110) {
    return cv(w, h, (g) => {
      g.fillStyle = "rgba(0,0,0,.14)";
      rr(g, 8, 10, w - 16, h - 18, 26);
      g.fill();
      g.fillStyle = bg;
      rr(g, 4, 4, w - 16, h - 18, 26);
      g.fill();
      g.fillStyle = fg;
      g.font = "700 30px " + FB;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(text, w / 2 - 4, h / 2 - 6);
    });
  }
  const floaters = [];
  function floatIt(m, amp = 0.3, sp = 1.3) {
    floaters.push({ m, y: m.position.y, amp, sp, ph: Math.random() * 6 });
  }

  /* ---------- props ---------- */
  function phoneTex(msgs) {
    return cv(300, 600, (g, w, h) => {
      g.fillStyle = "#efe7dc";
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#0b6b5e";
      g.fillRect(0, 0, w, 86);
      g.fillStyle = "#fff";
      g.font = "700 28px " + F;
      g.textBaseline = "middle";
      g.textAlign = "left";
      g.fillText("MSDriver & Tour", 22, 48);
      let y = 118;
      msgs.forEach((m) => {
        g.font = "600 22px " + FB;
        const tw = Math.min(240, g.measureText(m[1]).width + 30);
        g.fillStyle = m[0] === "r" ? "#d9f2d0" : "#fff";
        rr(g, m[0] === "r" ? w - tw - 16 : 16, y, tw, 56, 16);
        g.fill();
        g.fillStyle = "#0c3a40";
        g.textAlign = "left";
        g.fillText(
          m[1].length > 15 ? m[1].slice(0, 14) + "…" : m[1],
          (m[0] === "r" ? w - tw - 16 : 16) + 14,
          y + 29,
        );
        y += 72;
      });
    });
  }
  function mapTex() {
    return cv(300, 600, (g, w, h) => {
      g.fillStyle = "#e8efe0";
      g.fillRect(0, 0, w, h);
      g.strokeStyle = "#fff";
      g.lineWidth = 14;
      [
        [0, 180, 300, 140],
        [0, 380, 300, 420],
        [90, 0, 150, 600],
        [220, 0, 190, 600],
      ].forEach((l) => {
        g.beginPath();
        g.moveTo(l[0], l[1]);
        g.lineTo(l[2], l[3]);
        g.stroke();
      });
      g.fillStyle = "#bfe0e8";
      g.fillRect(200, 430, 100, 170);
      g.fillStyle = "#cfe6b8";
      g.fillRect(0, 420, 90, 180);
      g.fillStyle = "#fff";
      g.fillRect(0, 0, w, 70);
      g.fillStyle = "#0c3a40";
      g.font = "700 24px " + F;
      g.textBaseline = "middle";
      g.fillText("MSDriver and Tour Guide", 16, 36);
      g.fillStyle = "#e2552e";
      g.beginPath();
      g.arc(150, 300, 26, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#fff";
      g.beginPath();
      g.arc(150, 300, 10, 0, Math.PI * 2);
      g.fill();
    });
  }
  function phone(p, x, y, z, s, ry, t) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    g.scale.setScalar(s);
    p.add(g);
    box(g, 1.7, 3.3, 0.22, C.dark, 0, 0, 0);
    const sc = new THREE.Mesh(
      new THREE.PlaneGeometry(1.5, 3.0),
      new THREE.MeshBasicMaterial({ map: t }),
    );
    sc.position.set(0, 1.65, 0.12);
    g.add(sc);
    return g;
  }
  function pin(p, x, y, z, s, c) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.scale.setScalar(s);
    p.add(g);
    const cn = add(g, new THREE.ConeGeometry(1, 2.4, 24), c, 0, 1.2, 0);
    cn.rotation.x = Math.PI;
    sph(g, 1.15, c, 0, 2.7, 0);
    sph(g, 0.45, C.white, 0, 2.7, 0.8);
    return g;
  }
  function star(p, x, y, z, s, c) {
    const sh = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 0.45 : 1,
        a = (i / 10) * Math.PI * 2 + Math.PI / 2,
        X = Math.cos(a) * r,
        Y = Math.sin(a) * r;
      i ? sh.lineTo(X, Y) : sh.moveTo(X, Y);
    }
    sh.closePath();
    const m = new THREE.Mesh(
      new THREE.ExtrudeGeometry(sh, { depth: 0.3, bevelEnabled: false }),
      mat(c),
    );
    m.scale.setScalar(s);
    m.position.set(x, y, z);
    m.castShadow = true;
    p.add(m);
    return m;
  }
  function palm(p, x, z, s = 1) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.scale.setScalar(s);
    p.add(g);
    const t = cyl(g, 0.22, 0.34, 6, 0x8a6a4f, 0, 0, 0, 8);
    t.rotation.z = 0.12;
    t.position.x = 0.4;
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * Math.PI * 2,
        f = sph(
          g,
          1,
          k % 2 ? C.green : C.green2,
          0.8 + Math.cos(a) * 1.5,
          6.2,
          Math.sin(a) * 1.5,
        );
      f.scale.set(2.3, 0.14, 0.6);
      f.rotation.set(0, -a, -0.3);
    }
    sph(g, 0.4, 0x6b4a2a, 0.8, 6, 0);
  }
  function tree(p, x, z, s = 1) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.scale.setScalar(s);
    p.add(g);
    cyl(g, 0.18, 0.25, 2.4, 0x8a6a4f, 0, 0, 0, 8);
    sph(g, 1.2, C.green, 0, 3.2, 0);
    sph(g, 0.9, C.green2, 0.6, 4, 0.2);
    sph(g, 0.8, C.green, -0.6, 4.2, -0.2);
  }
  function plant(p, x, z) {
    box(p, 0.9, 0.7, 0.9, C.white, x, 0, z);
    sph(p, 0.7, C.green, x, 1.3, z);
  }
  function chair(p, x, z, ry = 0, c = C.coral) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    p.add(g);
    box(g, 1.5, 0.35, 1.5, c, 0, 0.9, 0);
    box(g, 1.5, 1.2, 0.3, c, 0, 1.2, -0.7);
    [
      [-0.55, 0.5],
      [0.55, 0.5],
      [-0.55, -0.5],
      [0.55, -0.5],
    ].forEach((l) => cyl(g, 0.08, 0.08, 0.9, C.dark, l[0], 0, l[1], 6));
    return g;
  }
  function counter(p, x, z, w, d, top = C.wood, body = C.cream) {
    box(p, w, 1.5, d, body, x, 0, z);
    box(p, w + 0.3, 0.22, d + 0.3, top, x, 1.5, z);
  }
  function suitcase(p, x, z, c, ry = 0) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    p.add(g);
    box(g, 1.3, 1.8, 0.8, c, 0, 0.2, 0);
    box(g, 0.15, 0.7, 0.1, C.dark, 0, 2, 0);
    box(g, 1.2, 0.1, 0.85, C.dark, 0, 1.1, 0);
    return g;
  }
  function van(p, x, z, ry, col = C.white, plate = "DR 0000 XX", open = false) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    p.add(g);
    box(g, 6.8, 1.5, 2.9, col, 0, 0.6, 0);
    box(g, 6.84, 0.28, 2.94, C.teal, 0, 1.15, 0);
    box(g, 4.4, 0.5, 2.7, col, -0.6, 2.1, 0);
    box(g, 4.42, 0.9, 2.72, C.glass, -0.6, 2.6, 0);
    box(g, 4.5, 0.18, 2.8, col, -0.6, 3.5, 0);
    box(g, 0.2, 0.35, 0.7, C.gold, 3.4, 1.2, -1);
    box(g, 0.2, 0.35, 0.7, C.gold, 3.4, 1.2, 1);
    [
      [-2.2, -1.5],
      [-2.2, 1.5],
      [2.2, -1.5],
      [2.2, 1.5],
    ].forEach((w) => {
      const m = add(
        g,
        new THREE.CylinderGeometry(0.62, 0.62, 0.4, 18),
        C.dark,
        w[0],
        0.62,
        w[1],
      );
      m.rotation.x = Math.PI / 2;
    });
    const pt = tex(
      [{ t: plate, y: 40, x: 128 }],
      256,
      80,
      "#ffffff",
      "#23201c",
      "700 40px " + F,
      "center",
    );
    sign(g, pt, 1.5, 0.46, 3.43, 0.85, 0, Math.PI / 2);
    sign(g, pt, 1.5, 0.46, -3.43, 0.85, 0, -Math.PI / 2);
    if (open) {
      const d = new THREE.Group();
      d.position.set(0.4, 0, 1.47);
      d.rotation.y = -1.15;
      g.add(d);
      box(d, 2.2, 1.5, 0.1, col, -1.1, 0.7, 0);
      box(d, 2.2, 0.9, 0.12, C.glass, -1.1, 2.2, 0);
    } else {
      box(g, 2.2, 0.05, 0.05, 0x9a9a9a, 0.4, 1.9, 1.46);
    }
    return g;
  }
  const actors = [];
  function person(p, x, z, o = {}) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = o.ry || 0;
    p.add(g);
    const shirt = o.shirt ?? C.white,
      pants = o.pants ?? 0x4b4a5a,
      skin = o.skin ?? 0xe3b48a,
      hair = o.hair ?? 0x2a1f1a;
    let legs = [];
    if (o.sit) {
      box(g, 0.8, 0.4, 1.2, pants, 0, 0.95, 0.5);
      cyl(g, 0.18, 0.18, 1, pants, -0.25, 0, 1.0, 10);
      cyl(g, 0.18, 0.18, 1, pants, 0.25, 0, 1.0, 10);
      cyl(g, 0.48, 0.58, 1.5, shirt, 0, 1.25, 0);
      sph(g, 0.46, skin, 0, 3.2, 0);
      const h = sph(g, 0.5, hair, 0, 3.36, -0.12);
      h.scale.set(1, 0.8, 1);
      box(g, 0.28, 1.1, 0.28, shirt, -0.72, 1.35, 0.15);
      box(g, 0.28, 1.1, 0.28, shirt, 0.72, 1.35, 0.15);
    } else {
      const lg = new THREE.Group();
      lg.position.y = 1.55;
      g.add(lg);
      const mk = (x) => {
        const pv = new THREE.Group();
        pv.position.set(x, 0, 0);
        lg.add(pv);
        add(pv, new THREE.BoxGeometry(0.38, 1.55, 0.42), pants, 0, -0.78, 0);
        return pv;
      };
      legs = [mk(-0.24), mk(0.24)];
      cyl(g, 0.48, 0.6, 1.7, shirt, 0, 1.5, 0);
      sph(g, 0.47, skin, 0, 3.5, 0);
      const h = sph(g, 0.51, hair, 0, 3.66, -0.12);
      h.scale.set(1, 0.8, 1);
      if (o.cap) {
        const c = cyl(g, 0.52, 0.52, 0.22, o.cap, 0, 3.82, 0, 16);
        c.rotation.z = 0;
      }
      const mkA = (x) => {
        const a = new THREE.Group();
        a.position.set(x, 2.95, 0);
        g.add(a);
        add(a, new THREE.BoxGeometry(0.28, 1.2, 0.28), shirt, 0, -0.6, 0);
        return a;
      };
      legs.arms = [mkA(-0.72), mkA(0.72)];
    }
    const a = {
      g,
      legs,
      ph: Math.random() * 6.28,
      walk: !!o.walk,
      hold: !!o.hold,
    };
    actors.push(a);
    return a;
  }

  /* open-air room: low sand wall at back and left, teal trim, doorway on the guest path */
  function room(p, w, d, label) {
    const hx = w / 2,
      hz = d / 2,
      DZ = 2.6,
      GAP = 1.5;
    box(p, w, 0.15, d, 0xf3ead2, 0, 0, 0);
    box(p, w, 5, 0.5, C.cream, 0, 0.15, -hz);
    const z0 = -hz,
      z1 = DZ - GAP,
      z2 = DZ + GAP,
      z3 = hz;
    box(p, 0.5, 5, z1 - z0, C.cream, -hx, 0.15, (z0 + z1) / 2);
    box(p, 0.5, 5, z3 - z2, C.cream, -hx, 0.15, (z2 + z3) / 2);
    box(p, 0.5, 1.0, z2 - z1, C.cream, -hx, 4.15, (z1 + z2) / 2);
    box(p, w + 0.1, 0.4, 0.7, C.teal, 0, 5.15, -hz);
    box(p, 0.7, 0.4, d + 0.1, C.teal, -hx, 5.15, 0);
    box(p, w, 0.25, 0.3, C.coral, 0, 0, hz);
    box(p, 0.3, 0.25, d, C.coral, hx, 0, 0);
    if (label) {
      const t = tex(
        [{ t: label, y: 40 }],
        512,
        80,
        "#0e6b73",
        "#ffffff",
        "700 34px " + F,
      );
      sign(p, t, 6.4, 1, -hx + 4.6, 3.9, -hz + 0.27);
    }
  }
  function lawn(p, w, d, c = C.grass) {
    box(p, w, 0.15, d, c, 0, 0, 0);
  }

  const world = new THREE.Group();
  scene.add(world);
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(600, 600),
    new THREE.MeshStandardMaterial({ color: 0xe4dbc0, roughness: 1 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);
  const grid = new THREE.GridHelper(600, 150, 0xdcd2b4, 0xe6dcc2);
  grid.position.y = 0.01;
  grid.material.transparent = true;
  grid.material.opacity = 0.55;
  scene.add(grid);

  const SX = (i) => i * 30;
  const NS = 8;
  const stations = [];
  for (let i = 0; i < NS; i++) {
    const g = new THREE.Group();
    g.position.set(SX(i), 0, 0);
    world.add(g);
    stations.push(g);
  }

  /* S0 menemukan jasa: hotel, phone with map, floating pins, Rinjani */
  (function () {
    const g = stations[0];
    box(g, 70, 0.12, 5.6, C.road, 0, 0, 11.5);
    for (let k = -15; k < 15; k++)
      box(g, 1.4, 0.14, 0.22, 0xf2e8cc, k * 2.3, 0, 11.5);
    const mt = add(
      g,
      new THREE.CylinderGeometry(1.2, 10, 13, 28),
      0x6f8f6a,
      8,
      0,
      -21,
    );
    mt.position.y = 6.5;
    add(g, new THREE.CylinderGeometry(0.5, 2.4, 3, 24), 0x8d8f86, 8, 12, -21);
    add(g, new THREE.CylinderGeometry(7, 12, 6, 28), 0x7fa06f, -4, 3, -24);
    // hotel
    box(g, 10, 7, 7, C.cream, -12, 0, -5);
    box(g, 10.6, 0.6, 7.6, C.teal, -12, 7, -5);
    for (let r = 0; r < 2; r++)
      for (let c = 0; c < 4; c++)
        box(g, 1.3, 1.5, 0.12, C.glass, -15 + c * 2.1, 1.4 + r * 2.7, -1.45);
    box(g, 1.8, 2.4, 0.14, C.wood, -12, 0, -1.45);
    sign(
      g,
      tex(
        [{ t: "HOTEL", y: 44, x: 128 }],
        256,
        88,
        "#e2552e",
        "#fff",
        "700 54px " + F,
        "center",
      ),
      3.2,
      1.1,
      -12,
      6.2,
      -1.4,
    );
    // phone showing the map
    phone(g, 2.4, 0.15, -5.2, 1.9, 0.35, mapTex());
    const pn = pin(g, 10.5, 1.2, -3, 1.5, C.coral);
    floatIt(pn, 0.5, 1.4);
    const pn2 = pin(g, 6.5, 2.2, -8, 0.9, C.teal);
    floatIt(pn2, 0.4, 1.7);
    [
      ["Google Maps", 6.5, 6.4, -2.2, "#ffffff", "#0c3a40"],
      ["Website", -3, 7.2, -4.2, "#ffffff", "#0c3a40"],
      ["Media sosial", 12.5, 7, -6.6, "#e2552e", "#ffffff"],
      ["Rekomendasi hotel / teman", -12, 10.4, -3, "#0e6b73", "#ffffff"],
    ].forEach((b) => {
      const s = sign(
        g,
        bubble(b[0], b[4], b[5], b[0].length > 14 ? 560 : 360, 110),
        b[0].length > 14 ? 5.6 : 3.6,
        1.1,
        b[1],
        b[2],
        b[3],
        0,
      );
      floatIt(s, 0.35, 1.1);
    });
    palm(g, -17, 6, 1);
    palm(g, 19, -9, 1.1);
    palm(g, 21, 7, 0.9);
    palm(g, -2, -12, 1);
    van(g, -5, 13.4, 0, C.white);
    const tourist = person(g, -8, 4.6, {
      shirt: C.coral,
      hair: 0x241a15,
    });
    suitcase(g, -9.6, 5, C.navy);
    person(g, -14, 6, { shirt: C.teal2, hair: 0x3a2a22, ry: 0.5 });
  })();

  /* S1 kontak awal */
  (function () {
    const g = stations[1];
    room(g, 22, 18, "INITIAL CONTACT");
    phone(
      g,
      5,
      0.15,
      -5.2,
      1.5,
      0.2,
      phoneTex([
        ["l", "Hi, is a driver available?"],
        ["r", "Yes"],
        ["l", "Please send the rate"],
      ]),
    );
    [
      ["Any cars tomorrow?", "#ffffff", "#0c3a40", 1.5, 5.8, -1.5],
      ["What is the rate?", "#ffffff", "#0c3a40", 8.2, 6.4, -3.5],
      ["Yes, available!", "#d9f2d0", "#0c3a40", -1.5, 7.2, -6.5],
    ].forEach((b) => {
      const s = sign(
        g,
        bubble(b[0], b[1], b[2]),
        4.2,
        1.1,
        b[3],
        b[4],
        b[5],
        0,
      );
      floatIt(s, 0.3, 1.2);
    });
    counter(g, -4.5, -4.2, 6.5, 1.8);
    person(g, -5.5, -6.1, { shirt: C.coral, hair: 0x241a15 });
    phone(
      g,
      -3,
      1.72,
      -4.2,
      0.32,
      (Math.PI / 2) * 0 + 0.2,
      phoneTex([["l", "Hello"]]),
    );
    for (let i = 0; i < 3; i++) chair(g, -8 + i * 1.9, 6.2, Math.PI, C.teal2);
    person(g, -6.1, 5.6, { sit: true, shirt: 0x7a6a5f, ry: Math.PI });
    person(g, -1, 0.4, { shirt: 0xd9d0c8, hair: 0x888888 });
    plant(g, 9.2, -6.6);
    plant(g, -9.4, 7.8);
    tree(g, 9.2, 6.8, 0.9);
  })();

  /* S2 detail kebutuhan */
  (function () {
    const g = stations[2];
    room(g, 22, 18, "TRIP DETAILS");
    const bt = cv(560, 420, (c, w, h) => {
      c.fillStyle = "#fffdf6";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#0e6b73";
      c.fillRect(0, 0, w, 76);
      c.fillStyle = "#fff";
      c.font = "700 36px " + F;
      c.textBaseline = "middle";
      c.fillText("Details we need", 24, 40);
      [
        "Date",
        "Pickup time",
        "Route / destination",
        "Number of people",
        "Rental duration",
      ].forEach((t, i) => {
        const y = 118 + i * 60;
        c.strokeStyle = "#e2552e";
        c.lineWidth = 4;
        rr(c, 28, y - 16, 30, 30, 6);
        c.stroke();
        c.beginPath();
        c.moveTo(34, y);
        c.lineTo(42, y + 8);
        c.lineTo(54, y - 10);
        c.stroke();
        c.fillStyle = "#0c3a40";
        c.font = "600 32px " + FB;
        c.fillText(t, 80, y);
      });
    });
    sign(g, bt, 5.6, 4.2, 4.4, 2.9, -8.65);
    box(g, 6.4, 0.25, 2.8, C.wood, -3.5, 1.4, -4.6);
    [
      [-3, -1.1],
      [3, -1.1],
      [-3, 1.1],
      [3, 1.1],
    ].forEach((l) =>
      cyl(g, 0.12, 0.12, 1.4, C.dark, -3.5 + l[0], 0, -4.6 + l[1], 6),
    );
    const mp = new THREE.Mesh(
      new THREE.PlaneGeometry(3, 2),
      new THREE.MeshBasicMaterial({
        map: cv(300, 200, (c, w, h) => {
          c.fillStyle = "#e8efe0";
          c.fillRect(0, 0, w, h);
          c.strokeStyle = "#fff";
          c.lineWidth = 10;
          c.beginPath();
          c.moveTo(0, 60);
          c.lineTo(300, 130);
          c.moveTo(100, 0);
          c.lineTo(170, 200);
          c.stroke();
          c.strokeStyle = "#e2552e";
          c.lineWidth = 5;
          c.setLineDash([12, 8]);
          c.beginPath();
          c.moveTo(40, 160);
          c.quadraticCurveTo(120, 40, 250, 60);
          c.stroke();
          c.fillStyle = "#e2552e";
          c.beginPath();
          c.arc(250, 60, 10, 0, 7);
          c.fill();
        }),
      }),
    );
    mp.rotation.x = -Math.PI / 2;
    mp.position.set(-4.4, 1.66, -4.6);
    g.add(mp);
    box(g, 1.5, 1.5, 0.15, C.white, -1.2, 1.65, -4.6);
    box(g, 1.5, 0.4, 0.17, C.coral, -1.2, 2.75, -4.6);
    person(g, -4, -6.7, { shirt: C.coral, hair: 0x241a15 });
    chair(g, -3.2, -1.5, Math.PI, C.teal2);
    person(g, -3.2, -2.1, {
      sit: true,
      shirt: C.navy,
      hair: 0x3a2a22,
      ry: Math.PI,
    });
    suitcase(g, 8.4, -1.4, C.coral, 0.4);
    suitcase(g, 9.6, -0.6, C.teal, 0.2);
    plant(g, 9.4, -6.8);
    plant(g, -9.4, 7.6);
    tree(g, 9, 7, 0.9);
  })();

  /* S3 penawaran tarif */
  (function () {
    const g = stations[3];
    room(g, 22, 18, "RATES & QUOTE");
    const pt = cv(620, 440, (c, w, h) => {
      c.fillStyle = "#fffdf6";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#e2552e";
      c.fillRect(0, 0, w, 84);
      c.fillStyle = "#fff";
      c.font = "700 40px " + F;
      c.textBaseline = "middle";
      c.fillText("RATE SHEET", 26, 44);
      c.fillStyle = "#0c3a40";
      c.font = "700 60px " + F;
      c.fillText("US$30 – 100", 26, 150);
      c.fillStyle = "#58696b";
      c.font = "500 26px " + FB;
      c.fillText("depending on route & duration", 28, 196);
      c.fillStyle = "#0c3a40";
      c.font = "700 30px " + F;
      c.fillText("Inclusions / exclusions:", 28, 256);
      c.font = "600 30px " + FB;
      ["BBM", "Tol", "Parkir", "Overtime"].forEach((t, i) => {
        const x = 28 + (i % 2) * 290,
          y = 310 + Math.floor(i / 2) * 58;
        c.fillStyle = "#0e6b73";
        c.beginPath();
        c.arc(x + 12, y, 10, 0, 7);
        c.fill();
        c.fillStyle = "#0c3a40";
        c.fillText(t, x + 34, y);
      });
    });
    sign(g, pt, 6.2, 4.4, 4.4, 2.9, -8.65);
    counter(g, -3.5, -4.2, 7, 1.8);
    person(g, -4.5, -6.1, { shirt: C.coral, hair: 0x241a15 });
    box(g, 0.9, 0.18, 1.2, C.dark, -1.6, 1.72, -4.2);
    box(g, 0.7, 0.04, 0.4, 0x9cc4d8, -1.6, 1.92, -4.2);
    // jerrycan, toll boom, parking sign, clock
    box(g, 1.1, 1.5, 0.6, C.coral, -8.2, 0, -5);
    box(g, 0.4, 0.3, 0.3, C.dark, -8.2, 1.5, -5);
    box(g, 0.5, 2.4, 0.5, C.grey, -8.3, 0, 0.4);
    for (let k = 0; k < 6; k++)
      box(g, 1.0, 0.28, 0.2, k % 2 ? C.white : C.coral, -7.3 + k * 1.0, 2, 0.4);
    cyl(g, 0.1, 0.1, 3.8, C.dark, 8.4, 0, 5, 6);
    sign(
      g,
      tex(
        [{ t: "P", y: 50, x: 64 }],
        128,
        100,
        "#1d3b5c",
        "#fff",
        "800 80px " + F,
        "center",
      ),
      1.6,
      1.3,
      8.4,
      3.9,
      5.2,
      0,
    );
    const cl = cyl(g, 1, 1, 0.2, C.white, 8.4, 2.4, -6.5, 28);
    cl.rotation.x = Math.PI / 2;
    cl.position.set(8.4, 3.4, -8.2);
    sign(
      g,
      cv(256, 256, (c, w, h) => {
        c.strokeStyle = "#0c3a40";
        c.lineWidth = 12;
        c.beginPath();
        c.arc(128, 128, 100, 0, 7);
        c.stroke();
        c.lineWidth = 10;
        c.beginPath();
        c.moveTo(128, 128);
        c.lineTo(128, 58);
        c.moveTo(128, 128);
        c.lineTo(178, 150);
        c.stroke();
      }),
      2,
      2,
      8.4,
      3.4,
      -8.04,
      0,
    );
    chair(g, -1, 3, Math.PI, C.teal2);
    person(g, -1, 2.4, { sit: true, shirt: C.navy, ry: Math.PI });
    plant(g, 9.4, -3.6);
    tree(g, -9.2, 7.6, 0.9);
  })();

  /* S4 negosiasi & deal */
  (function () {
    const g = stations[4];
    room(g, 22, 18, "DEAL & BOOKING");
    box(g, 6, 0.25, 3, C.wood, 0, 1.4, -3.5);
    [
      [-2.6, -1.2],
      [2.6, -1.2],
      [-2.6, 1.2],
      [2.6, 1.2],
    ].forEach((l) => cyl(g, 0.12, 0.12, 1.4, C.dark, l[0], 0, -3.5 + l[1], 6));
    const a = person(g, -1.1, -2.8, {
      shirt: C.coral,
      hair: 0x241a15,
      ry: Math.PI / 2,
    });
    const b = person(g, 1.1, -4.2, {
      shirt: C.teal,
      hair: 0x3a2a22,
      ry: -Math.PI / 2,
    });
    a.legs.arms[1].rotation.x = -1.35;
    b.legs.arms[1].rotation.x = -1.35;
    a.hold = b.hold = true;
    box(g, 1.1, 0.08, 0.7, C.white, -2, 1.65, -3.2);
    for (let k = 0; k < 4; k++)
      box(g, 0.9, 0.08, 0.5, 0x7fb06a, 2, 1.65 + k * 0.09, -3.6);
    const cal = new THREE.Group();
    cal.position.set(5, 0, -6.4);
    g.add(cal);
    box(cal, 3, 3.2, 0.2, C.white, 0, 0.4, 0);
    box(cal, 3, 0.8, 0.22, C.coral, 0, 3, 0);
    sign(
      cal,
      tex(
        [
          { t: "JADWAL", y: 36, x: 128 },
          { t: "TERKUNCI", y: 92, x: 128, fg: "#0e6b73" },
        ],
        256,
        130,
        null,
        "#0c3a40",
        "700 38px " + F,
        "center",
      ),
      2.6,
      1.3,
      0,
      1.5,
      0.13,
    );
    const lk = new THREE.Mesh(
      new THREE.TorusGeometry(0.5, 0.12, 10, 20, Math.PI),
      mat(C.gold),
    );
    lk.position.set(0, 2.5, 0.15);
    cal.add(lk);
    box(cal, 1, 0.8, 0.3, C.gold, 0, 0.45, 0.12);
    const sb = sign(
      g,
      bubble("Deal!", "#d9f2d0", "#0c3a40", 300, 110),
      3,
      1.1,
      -3.5,
      6,
      -3,
      0,
    );
    floatIt(sb, 0.3, 1.3);
    const sb2 = sign(
      g,
      bubble("DP / bayar nanti", "#ffffff", "#0c3a40", 460, 110),
      4.6,
      1.1,
      5.6,
      6.8,
      -1,
      0,
    );
    floatIt(sb2, 0.3, 1.1);
    phone(
      g,
      -6.4,
      0.15,
      -3,
      0.9,
      0.5,
      phoneTex([
        ["r", "Please book it"],
        ["l", "Ready, confirmed"],
      ]),
    );
    plant(g, 9.4, -6.8);
    plant(g, -9.4, 7.6);
    suitcase(g, 7.6, 0.2, C.navy, 0.3);
    tree(g, 9.2, 7, 0.9);
  })();

  /* S5 konfirmasi H-1 */
  (function () {
    const g = stations[5];
    room(g, 22, 18, "ONE-DAY CONFIRMATION");
    van(g, 1, -4.2, 0, C.white, "DR 0000 XX");
    const pb = cv(620, 230, (c, w, h) => {
      c.fillStyle = "#fffdf6";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#0e6b73";
      c.fillRect(0, 0, w, 70);
      c.fillStyle = "#fff";
      c.font = "700 34px " + F;
      c.textBaseline = "middle";
      c.fillText("Tomorrow's pickup details", 24, 38);
      c.fillStyle = "#0c3a40";
      c.font = "700 30px " + FB;
      ["Plate number", "Vehicle type", "Driver contact"].forEach((t, i) => {
        c.fillText("✓ " + t, 24 + (i % 2) * 300, 110 + Math.floor(i / 2) * 58);
      });
    });
    sign(g, pb, 5.4, 2, 6.2, 3.6, -8.65);
    person(g, -4.4, -1.2, { shirt: C.teal, hair: 0x241a15, cap: C.dark });
    phone(
      g,
      -7.4,
      0.15,
      -6,
      1.4,
      0.4,
      phoneTex([
        ["l", "Tomorrow at 07.30"],
        ["l", "Plate DR 0000 XX"],
        ["r", "Ready, thank you"],
      ]),
    );
    const s1 = sign(
      g,
      bubble("Confirmed one day before", "#e2552e", "#ffffff", 480, 110),
      4.8,
      1.1,
      -2,
      6.3,
      -2,
      0,
    );
    floatIt(s1, 0.3, 1.2);
    suitcase(g, -3.8, -4.6, C.navy, 0.5);
    plant(g, 9.4, -2.6);
    plant(g, -9.4, 7.6);
    tree(g, 9, 7, 0.9);
  })();

  /* S6 departure day: pickup in front of the hotel */
  (function () {
    const g = stations[6];
    lawn(g, 24, 20);
    box(g, 22, 0.15, 6, 0xd9d0b4, 0, 0, -7);
    box(g, 12, 6, 5, C.cream, -5, 0, -11);
    box(g, 12.6, 0.6, 5.6, C.teal, -5, 6, -11);
    for (let c = 0; c < 4; c++)
      box(g, 1.4, 1.6, 0.12, C.glass, -9 + c * 2.6, 1.6, -8.45);
    box(g, 2, 2.6, 0.14, C.wood, -5, 0, -8.45);
    sign(
      g,
      tex(
        [{ t: "HOTEL LOBBY", y: 44, x: 128 }],
        256,
        88,
        "#e2552e",
        "#fff",
        "700 38px " + F,
        "center",
      ),
      3.8,
      1.3,
      -5,
      5.1,
      -8.4,
    );
    van(g, 4.4, -3.6, 0, C.white, "DR 0000 XX", true);
    const dr = person(g, 1, -1.6, {
      shirt: C.teal,
      hair: 0x241a15,
      cap: C.dark,
      ry: 0.6,
    });
    suitcase(g, -4, -3, C.navy, 0.3);
    suitcase(g, -2.6, -3.4, C.coral, 0.6);
    suitcase(g, -3.2, -1.6, C.teal, 0.1);
    person(g, -6.6, -1.4, { shirt: C.gold, hair: 0x3a2a22, ry: 0.4 });
    const cl = sign(
      g,
      tex(
        [
          { t: "Driver standby", y: 44, x: 200 },
          {
            t: "15–30 menit lebih awal",
            y: 96,
            x: 200,
            font: "600 30px " + FB,
            fg: "#0e6b73",
          },
        ],
        420,
        140,
        "#ffffff",
        "#0c3a40",
        "700 38px " + F,
        "center",
      ),
      4.6,
      1.5,
      -3.5,
      4.6,
      -6.4,
      0,
    );
    floatIt(cl, 0.2, 1);
    palm(g, -10, 3, 1);
    palm(g, 10.5, 5, 1);
    tree(g, 10, -9, 1.1);
  })();

  /* S7 payment and review: rice terrace, waterfall, stars */
  (function () {
    const g = stations[7];
    lawn(g, 26, 22, 0xa8c97a);
    for (let k = 0; k < 5; k++)
      box(
        g,
        16 - k * 2.4,
        0.6,
        7 - k * 1.1,
        k % 2 ? 0x8fbd5a : 0x6faa48,
        2,
        k * 0.6,
        -9 + k * 0.5,
      );
    box(g, 7, 10, 3, 0x6f8f6a, -8, 0, -8);
    box(g, 1.5, 9.4, 0.2, 0xe9f7f8, -8, 0, -6.45);
    box(g, 0.5, 9.4, 0.22, 0xbfe3e8, -7.2, 0, -6.45);
    const pool = new THREE.Mesh(new THREE.CircleGeometry(3, 32), waterMat);
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(-8, 0.18, -4.2);
    g.add(pool);
    sph(g, 0.8, 0x8a9488, -10.4, 0.5, -4);
    sph(g, 1, 0x8a9488, -5.6, 0.6, -4.6);
    van(g, 5.6, -2.6, 0, C.white, "DR 0000 XX");
    const bd = new THREE.Group();
    bd.position.set(-1.8, 0, -3.8);
    g.add(bd);
    box(bd, 0.3, 4.4, 0.3, C.wood, -3, 0, 0);
    box(bd, 0.3, 4.4, 0.3, C.wood, 3, 0, 0);
    box(bd, 6.6, 2.6, 0.3, C.teal, 0, 3.3, 0);
    for (let k = 0; k < 5; k++)
      star(bd, -2.5 + k * 1.25, 4.4, 0.2, 0.55, C.gold);
    sign(
      bd,
      tex(
        [{ t: "Leave a review of your trip", y: 34, x: 256 }],
        512,
        70,
        null,
        "#ffffff",
        "600 30px " + FB,
        "center",
      ),
      5.8,
      0.7,
      0,
      3.65,
      0.2,
    );
    const gm = pin(g, 11, 3.4, -1, 1.1, C.coral);
    floatIt(gm, 0.5, 1.4);
    const s1 = sign(
      g,
      bubble("Terima kasih!", "#ffffff", "#0c3a40", 380, 110),
      3.8,
      1.1,
      -1,
      9.4,
      -3,
      0,
    );
    floatIt(s1, 0.3, 1.2);
    person(g, 2.4, -0.2, { shirt: C.teal, hair: 0x241a15, cap: C.dark });
    person(g, -6, 1.6, { shirt: C.gold, hair: 0x3a2a22, ry: 2.6 });
    suitcase(g, -7.4, 2, C.navy, 0.2);
    palm(g, -10.5, 8, 1);
    palm(g, 10.5, 7.6, 1);
    tree(g, 11, -9, 1.1);
  })();

  /* ---------- guest path (axis-aligned segments) ---------- */
  const RZ = 2.6,
    HZ = 9.4;
  const P = [
    [SX(0) + 1, HZ],
    [SX(1) - 10, HZ],
    [SX(1) - 10, RZ],
  ];
  for (let i = 1; i < NS - 1; i++) {
    P.push([SX(i) + 10, RZ]);
    P.push([SX(i + 1) - 10, RZ]);
  }
  P.push([SX(NS - 1) + 8, RZ]);
  const segs = [];
  let total = 0;
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[i],
      b = P[i + 1];
    const dx = b[0] - a[0],
      dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    if (len < 0.01) continue;
    const horiz = Math.abs(dx) > Math.abs(dz);
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(
        horiz ? len + 0.5 : 0.5,
        0.06,
        horiz ? 0.5 : len + 0.5,
      ),
      mat(C.coral),
    );
    m.receiveShadow = true;
    scene.add(m);
    segs.push({
      m,
      a,
      b,
      horiz,
      len,
      start: total,
      sx: Math.sign(dx),
      sz: Math.sign(dz),
    });
    total += len;
  }
  function pathAt(d) {
    d = Math.max(0, Math.min(total, d));
    for (const s of segs) {
      if (d <= s.start + s.len + 1e-6) {
        const f = (d - s.start) / s.len;
        return [
          s.a[0] + (s.b[0] - s.a[0]) * f,
          s.a[1] + (s.b[1] - s.a[1]) * f,
          Math.atan2(s.b[0] - s.a[0], s.b[1] - s.a[1]),
        ];
      }
    }
    const s = segs[segs.length - 1];
    return [s.b[0], s.b[1], Math.atan2(s.b[0] - s.a[0], s.b[1] - s.a[1])];
  }
  function setPathReveal(d) {
    segs.forEach((s) => {
      const f = Math.max(0, Math.min(1, (d - s.start) / s.len));
      s.m.visible = f > 0;
      if (!s.m.visible) return;
      const run = s.len * f;
      const full = s.len + 0.5;
      if (s.horiz) {
        s.m.scale.set((run + 0.5) / full, 1, 1);
        s.m.position.set(s.a[0] + (s.sx * run) / 2, 0.2, s.a[1]);
      } else {
        s.m.scale.set(1, 1, (run + 0.5) / full);
        s.m.position.set(s.a[0], 0.2, s.a[1] + (s.sz * run) / 2);
      }
    });
  }
  const STOP = [0, 1, -3, 3, -1, 1, -2, 2];
  const stationD = [0];
  for (let i = 1; i < NS; i++) {
    const tx = SX(i) + STOP[i];
    let best = 0,
      bd = 1e9;
    for (let d = 0; d <= total; d += 0.2) {
      const p = pathAt(d);
      const e = Math.abs(p[0] - tx) + Math.abs(p[1] - RZ);
      if (e < bd) {
        bd = e;
        best = d;
      }
    }
    stationD.push(best);
  }

  const patient = person(scene, 0, 0, {
    shirt: C.coral,
    walk: true,
    hair: 0x1f1713,
  });

  /* lights */
  scene.add(new THREE.HemisphereLight(0xfff3e0, 0xdccfae, 0.85));
  const sun = new THREE.DirectionalLight(0xffefd6, 0.55);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, {
    left: -42,
    right: 42,
    top: 42,
    bottom: -42,
    near: 1,
    far: 200,
  });
  sun.shadow.bias = -0.0008;
  scene.add(sun, sun.target);

  /* camera */
  const cam = new THREE.OrthographicCamera(-10, 10, 10, -10, -200, 400);
  const tgt = new THREE.Vector3(),
    camOff = new THREE.Vector3(1, 0.92, 1).normalize().multiplyScalar(90);
  const SIZE = [38, 28, 28, 28, 28, 28, 28, 28];
  const FX = stations.map((s, i) => SX(i)),
    FZ = [3.5, 0, 0, 0, 0, 0, 0, 0],
    FY = [3, 0, 0, 0, 0, 0, 0, 0];
  const view = { aspect: 1, size: 38, hh: 19, hw: 19 };
  function applyCam() {
    const a = view.aspect;
    let hh = view.size / 2;
    if (a < 0.85) hh = (hh / a) * 0.6;
    const hw = hh * a;
    view.hh = hh;
    view.hw = hw;
    cam.left = -hw;
    cam.right = hw;
    cam.top = hh;
    cam.bottom = -hh;
    cam.updateProjectionMatrix();
  }
  function resize() {
    renderer.setSize(innerWidth, innerHeight, false);
    view.aspect = innerWidth / innerHeight;
    applyCam();
  }
  addEventListener("resize", resize);
  resize();

  /* scroll state */
  let cur = 0,
    tgtU = 0,
    lastIdx = -1,
    prevD = 0;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function readScroll() {
    const r = journey.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, -r.top / Math.max(1, journeyRange())));
    tgtU = p * (NS - 1);
  }
  addEventListener("scroll", readScroll, { passive: true });
  readScroll();
  cur = tgtU;
  const sm = (t) => t * t * (3 - 2 * t);
  const ease = (f) => sm(Math.max(0, Math.min(1, (f - 0.2) / 0.6)));
  const hand = document.getElementById("hand");
  const clock = new THREE.Clock();
  const right = new THREE.Vector3(1, 0, -1).normalize(),
    fwd = new THREE.Vector3(1, 0, 1).normalize();
  let faceY = 0;

  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05),
      T = clock.elapsedTime;
    cur += (tgtU - cur) * (reduce ? 1 : Math.min(1, dt * 5));
    const u = cur,
      i0 = Math.min(NS - 2, Math.floor(u)),
      f = ease(u - i0);
    view.size = SIZE[i0] + (SIZE[i0 + 1] - SIZE[i0]) * f;
    applyCam();
    tgt.set(
      FX[i0] + (FX[i0 + 1] - FX[i0]) * f,
      FY[i0] + (FY[i0 + 1] - FY[i0]) * f,
      FZ[i0] + (FZ[i0 + 1] - FZ[i0]) * f,
    );
    if (view.aspect < 0.85) tgt.addScaledVector(fwd, view.hh * 0.62);
    else tgt.addScaledVector(right, -view.hw * 0.36);
    cam.position.copy(tgt).add(camOff);
    cam.lookAt(tgt);
    sun.position.set(tgt.x - 34, 52, tgt.z + 26);
    sun.target.position.copy(tgt);
    const d = stationD[i0] + (stationD[i0 + 1] - stationD[i0]) * f;
    const pp = pathAt(d);
    const moving = Math.abs(d - prevD) > 0.004;
    prevD = d;
    patient.g.position.x = pp[0];
    patient.g.position.z = pp[1];
    const want = moving ? pp[2] : u < 0.5 ? pp[2] : Math.PI;
    let dy = want - faceY;
    dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    faceY += dy * Math.min(1, dt * 8);
    patient.g.rotation.y = faceY;
    actors.forEach((a) => {
      if (a === patient) {
        const sw = moving ? Math.sin(T * 11) * 0.6 : 0;
        a.legs[0].rotation.x = sw;
        a.legs[1].rotation.x = -sw;
        a.legs.arms[0].rotation.x = -sw * 0.8;
        a.legs.arms[1].rotation.x = sw * 0.8;
        a.g.position.y = moving ? Math.abs(Math.sin(T * 11)) * 0.12 : 0;
        return;
      }
      a.g.position.y = Math.max(0, Math.sin(T * 1.6 + a.ph)) * 0.05;
      if (a.legs.arms) {
        a.legs.arms[0].rotation.x = Math.sin(T * 1.2 + a.ph) * 0.12;
        if (!a.hold) a.legs.arms[1].rotation.x = 0;
      }
    });
    floaters.forEach((o) => {
      o.m.position.y = o.y + Math.sin(T * o.sp + o.ph) * o.amp;
    });
    setPathReveal(d + 2.5);
    const idx = Math.round(u);
    if (idx !== lastIdx) {
      lastIdx = idx;
      stepEls.forEach((s, i) => s.classList.toggle("on", i === idx));
      progBtns.forEach((b, i) => b.classList.toggle("on", i === idx));
      hand.style.opacity = idx === 0 ? 0.85 : 0;
    }
    bars.forEach((b, i) => {
      b.style.width = Math.max(0, Math.min(1, u - i + 1)) * 100 + "%";
    });
    renderer.render(scene, cam);
    requestAnimationFrame(frame);
  }
  frame();
}
(document.fonts && document.fonts.load
  ? Promise.race([
      Promise.all([
        document.fonts.load('700 40px "Familjen Grotesk"'),
        document.fonts.load('600 20px "Hanken Grotesk"'),
      ]),
      new Promise((r) => setTimeout(r, 1500)),
    ])
  : Promise.resolve()
)
  .catch(() => {})
  .then(startScene);
