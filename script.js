// Theme
const root = document.documentElement;
try {
  const saved = localStorage.getItem("theme");
  if (saved) root.dataset.theme = saved;
} catch (e) {}
document.getElementById("themeBtn").addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

// Scroll: nav, progress, back-to-top, active link
const nav = document.getElementById("nav");
const progress = document.getElementById("progress");
const toTop = document.getElementById("toTop");
const sections = [...document.querySelectorAll("main section[id]")];
function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
  nav.classList.toggle("scrolled", y > 20);
  toTop.classList.toggle("show", y > 600);
  let current = "";
  sections.forEach(s => { if (y >= s.offsetTop - 140) current = s.id; });
  navLinks.querySelectorAll("a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();
toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

// Typing roles
const roles = ["QA Engineer", "Manual Tester", "Automation Tester", "Bug Hunter"];
const roleEl = document.getElementById("role");
let ri = 0, ci = roles[0].length, deleting = true;
function type() {
  const word = roles[ri];
  if (deleting) {
    ci--;
    if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
  } else {
    ci++;
  }
  roleEl.textContent = roles[ri].slice(0, ci) || " ";
  let delay = deleting ? 45 : 90;
  if (!deleting && ci === roles[ri].length) { deleting = true; delay = 1800; }
  setTimeout(type, delay);
}
setTimeout(type, 2000);

// Tools marquee
const tools = [
  ["Jira", "https://img.icons8.com/color/48/jira.png"],
  ["TestRail", "images/testrail0.png"],
  ["Appium", "images/appiumicon.png"],
  ["Postman", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg"],
  ["Android Studio", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg"],
  ["Git", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"],
  ["GitHub", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"],
  ["VS Code", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg"],
  ["Figma", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg"],
  ["MS Office", "https://img.icons8.com/color/48/microsoft-office-2019.png"],
  ["HTML", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"],
  ["CSS", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"],
];
const track = document.getElementById("marquee");
const html = tools.map(([n, src]) => `<div class="tool"><img src="${src}" alt="" loading="lazy" />${n}</div>`).join("");
track.innerHTML = html + html;

// Reveal + counters
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    e.target.querySelectorAll("[data-count]").forEach(countUp);
    io.unobserve(e.target);
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 80 + "ms";
  io.observe(el);
});
function countUp(el) {
  const target = +el.dataset.count;
  const start = performance.now();
  const dur = 1400;
  (function tick(t) {
    const p = Math.min((t - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  })(start);
}

// Contact form -> mailto
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const subject = encodeURIComponent(`Portfolio enquiry from ${f.get("name")}`);
  const body = encodeURIComponent(`${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`);
  location.href = `mailto:samanshahzad.it@gmail.com?subject=${subject}&body=${body}`;
});

document.getElementById("year").textContent = new Date().getFullYear();
