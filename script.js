// ---- EDIT YOUR CARDS HERE (add as many as you like) ----
const cards = [
  {
    title: "NobleCrateMC",
    tag: "Website",
    btn: "Visit website",
    img: "assets/cards/noblecrate.jpg",
    url: "https://noblecratemc.com",
    desc: "Hi, I'm the owner and founder of noblecratemc.com. This is where I post my maps for Bedrock and Java Edition. I've built many projects alone, including the addons, with some help from my previous team on a couple of maps.",
  },
  {
    title: "Server Simulator",
    tag: "App",
    btn: "Download",
    img: "assets/cards/simulator.jpg",
    url: "https://noblecratemc.com/app/",
    desc: "A desktop app I made that lets you run a Minecraft Java server experience locally on your own PC. Free to download from my website or GitHub.",
  },
  {
    title: "Practice Bed Wars",
    tag: "Bedrock map",
    btn: "View map",
    img: "assets/cards/practicebw.jpg",
    url: "https://www.noblecratemc.com/maps/map-view.html?edition=bedrock&category=bedwars&map=practice-bed-wars",
    desc: "My popular Bedrock map for practicing Bed Wars skills like bridging, combat and defending your bed.",
  },
  {
    title: "Offline Bots Mod",
    tag: "Java 1.8.9",
    btn: "View on GitHub",
    img: "assets/cards/bots.jpg",
    url: "https://github.com/madeByNuke",
    desc: "A mod and world I'm building that lets you play against bots offline on your own local server, completely free.",
  },
  {
    title: "Catch the Falling Object",
    tag: "Mobile game",
    btn: "View on GitHub",
    img: "assets/cards/catch.webp",
    url: "https://github.com/madeByNuke/catch-the-falling-object/releases/tag/v1.0.0",
    desc: "A 2D mobile game made in Godot where you catch falling garbage with a bin.",
  },
];

const $ = (id) => document.getElementById(id);
const hero = $("hero"),
  work = $("work"),
  stage = $("stage");
const canHover = matchMedia("(hover:hover)").matches;
let active = 0;

cards.forEach((c) => {
  const a = document.createElement("a");
  a.className = "card";
  a.href = c.url;
  a.target = "_blank";
  a.rel = "noopener";
  a.innerHTML = `
  <div class="bg" style="background-image:url('${c.img}')"></div>
  <div class="media"><img src="${c.img}" alt="${c.title}"></div>
    <div class="cap"><div class="tag">${c.tag}</div><h3>${c.title}</h3></div>
    <div class="details"><div class="tag">${c.tag}</div><h3>${c.title}</h3><p>${
    c.desc
  }</p><span class="go">${c.btn || "Visit"} ↗</span></div>`;
  stage.appendChild(a);
});
const els = [...stage.children];

function layout() {
  const n = els.length,
    half = Math.floor(n / 2),
    W = innerWidth;
  const gap = W < 700 ? 120 : 260,
    ew = Math.min(760, W * 0.94);
  els.forEach((el, i) => {
    const off = ((i - active + n + half) % n) - half,
      abs = Math.abs(off);
    // keep the expanded card fully on screen
    const hx =
      Math.max(ew / 2 + 12, Math.min(W - ew / 2 - 12, W / 2 + off * gap)) -
      W / 2;
    el.style.setProperty("--x", off * gap + "px");
    el.style.setProperty("--hx", hx + "px");
    el.style.setProperty(
      "--s",
      off === 0 ? 1.1 : Math.max(0.6, 1 - abs * 0.14)
    );
    el.style.setProperty("--ry", -off * 18 + "deg");
    el.style.setProperty("--z", 20 - abs);
    el.style.opacity = abs > 2 ? 0 : 1;
    el.style.pointerEvents = abs > 2 ? "none" : "auto";
    el.classList.toggle("active", off === 0);
  });
}
function collapse() {
  els.forEach((e) => e.classList.remove("open"));
  stage.classList.remove("dim");
}
const go = (d) => {
  collapse();
  active = (active + d + els.length) % els.length;
  layout();
};
$("next").onclick = () => go(1);
$("prev").onclick = () => go(-1);

addEventListener("keydown", (e) => {
  if (!work.classList.contains("show")) return;
  if (e.key === "ArrowRight") go(1);
  if (e.key === "ArrowLeft") go(-1);
  if (e.key === "Escape") showHero();
});
let sx = null;
stage.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), {
  passive: true,
});
stage.addEventListener("touchend", (e) => {
  if (sx === null) return;
  const dx = e.changedTouches[0].clientX - sx;
  if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  sx = null;
});
let wheelLock = false;
stage.addEventListener(
  "wheel",
  (e) => {
    if (wheelLock) return;
    wheelLock = true;
    setTimeout(() => (wheelLock = false), 350);
    go(e.deltaY + e.deltaX > 0 ? 1 : -1);
  },
  { passive: true }
);
addEventListener("resize", layout);

// touch devices: 1st tap expands, 2nd tap opens the link
els.forEach((el) =>
  el.addEventListener("click", (e) => {
    if (canHover || el.classList.contains("open")) return;
    e.preventDefault();
    els.forEach((x) => x.classList.toggle("open", x === el));
    stage.classList.add("dim");
  })
);
stage.addEventListener("click", (e) => {
  if (!e.target.closest(".card")) collapse();
});

// switch views
function showWork() {
  hero.classList.remove("show");
  setTimeout(() => work.classList.add("show"), 250);
}
function showHero() {
  collapse();
  work.classList.remove("show");
  setTimeout(() => hero.classList.add("show"), 250);
}
$("viewWork").onclick = showWork;
$("back").onclick = showHero;

// copy-on-click dropdown
const brand = $("brand"),
  toast = $("toast");
brand.addEventListener("click", (e) => {
  if (!e.target.closest("button")) brand.classList.toggle("open");
});
document.addEventListener("click", (e) => {
  if (!brand.contains(e.target)) brand.classList.remove("open");
});
document.querySelectorAll(".dropdown button").forEach(
  (b) =>
    (b.onclick = () => {
      navigator.clipboard.writeText(b.dataset.copy);
      toast.textContent = `Copied "${b.dataset.copy}"`;
      toast.classList.add("on");
      setTimeout(() => toast.classList.remove("on"), 1400);
    })
);

layout();
