const header = document.getElementById("site-header");
const menu = document.getElementById("site-menu");
const menuToggle = document.getElementById("menu-toggle");
const intro = document.getElementById("intro");
const heroScroll = document.getElementById("top");
const hero = heroScroll?.querySelector(".hero");
const heroMedia = document.getElementById("hero-media");
const heroContent = document.getElementById("hero-content");
const heroGlare = document.getElementById("hero-glare");
const heroFlag = document.getElementById("hero-flag");
const heroTitle = hero?.querySelector(".hero__title");
const hole = document.getElementById("hole");
const holeBall = document.getElementById("hole-ball");
const holeRing = document.getElementById("hole-ring");
const holeFlag = document.getElementById("hole-flag");
const holeYards = document.getElementById("hole-yards");
const holeTrace = document.getElementById("hole-trace");
const holeTraceLine = holeTrace?.querySelector(".hole__trace-line");
const holeTraceGuide = holeTrace?.querySelector(".hole__trace-guide");
const founders = document.getElementById("founders");
const lookbook = document.getElementById("lookbook");
const lookbookPin = lookbook?.querySelector(".lookbook__pin");
const lookbookNow = document.getElementById("lookbook-now");
const lookbookFill = document.getElementById("lookbook-fill");
const teasers = [...document.querySelectorAll(".teaser")];
const courseShift = document.getElementById("course-shift");
const courseOff = document.getElementById("course-shift-off");
const courseDivider = document.getElementById("course-shift-divider");
const scrollProgress = document.getElementById("scroll-progress");
const foundersBg = document.querySelector(".founders__bg");
const craftStrip = document.getElementById("craft-strip");
const vision = document.getElementById("vision");
const visionLines = vision ? [...vision.querySelectorAll(".vision__line")] : [];
const waitlist = document.getElementById("waitlist");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;

const focusableSelector = "a[href], button:not([disabled]), input:not([disabled])";

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function setHeaderState() {
  const edge = heroScroll ? heroScroll.getBoundingClientRect().bottom : window.innerHeight;
  const solid = edge <= header.offsetHeight + 2;
  header.classList.toggle("is-solid", solid && !menu.classList.contains("is-open"));
}

function scrollToTarget(target) {
  const top = target.getBoundingClientRect().top + window.scrollY - header.offsetHeight - 8;
  window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? "auto" : "smooth" });
}

function openMenu() {
  menu.hidden = false;
  requestAnimationFrame(() => {
    menu.classList.add("is-open");
  });
  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.querySelector(".menu-toggle__label").textContent = "Close";
  header.classList.add("is-menu");
  header.classList.remove("is-solid");
  document.body.classList.add("menu-open");
  const firstLink = menu.querySelector("a");
  firstLink?.focus();
}

function closeMenu({ restoreFocus = true } = {}) {
  menu.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.querySelector(".menu-toggle__label").textContent = "Menu";
  header.classList.remove("is-menu");
  document.body.classList.remove("menu-open");
  setHeaderState();
  window.setTimeout(() => {
    if (!menu.classList.contains("is-open")) menu.hidden = true;
  }, reduceMotion ? 0 : 560);
  if (restoreFocus) menuToggle.focus();
}

menuToggle.addEventListener("click", () => {
  if (menu.classList.contains("is-open")) closeMenu();
  else openMenu();
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", (event) => {
    const id = link.getAttribute("href");
    const target = id ? document.querySelector(id) : null;
    closeMenu({ restoreFocus: false });
    if (target) {
      event.preventDefault();
      history.replaceState(null, "", id);
      window.setTimeout(() => scrollToTarget(target), reduceMotion ? 0 : 40);
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (!menu.classList.contains("is-open")) return;
  if (event.key === "Escape") {
    event.preventDefault();
    closeMenu();
    return;
  }
  if (event.key !== "Tab") return;
  const nodes = [menuToggle, ...menu.querySelectorAll(focusableSelector)];
  const first = nodes[0];
  const last = nodes[nodes.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

if (intro) {
  const finishIntro = () => intro.classList.add("is-done");
  if (reduceMotion) finishIntro();
  else window.setTimeout(finishIntro, 1100);
}

const reveals = document.querySelectorAll(".reveal, .line-mask");
if (reduceMotion || !("IntersectionObserver" in window)) {
  reveals.forEach((el) => el.classList.add("is-in"));
  teasers.forEach((teaser) => {
    teaser.classList.add("is-revealed", "is-active");
    teaser.style.opacity = "1";
    teaser.style.transform = "none";
  });
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
  );
  reveals.forEach((el) => observer.observe(el));
}

document.querySelectorAll(".teaser").forEach((teaser) => {
  const button = teaser.querySelector(".teaser__hit");
  button.addEventListener("click", () => {
    const open = teaser.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(open));
  });
});

if (waitlist) {
  const input = document.getElementById("waitlist-email");
  const hint = document.getElementById("waitlist-hint");
  const thanks = document.getElementById("waitlist-thanks");
  const fields = document.getElementById("waitlist-fields");

  waitlist.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = input.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    if (!valid) {
      waitlist.classList.add("is-invalid");
      hint.textContent = "Please enter a valid email address.";
      input.focus();
      return;
    }
    waitlist.classList.remove("is-invalid");
    fields.hidden = true;
    hint.hidden = true;
    thanks.hidden = false;
    thanks.focus();
  });
}

const heroBack = heroMedia?.querySelector(".hero__layer--back img");
const heroMid = heroMedia?.querySelector(".hero__layer--mid img");
const heroFore = heroMedia?.querySelector(".hero__layer--fore img");
const holeFrames = hole ? [...hole.querySelectorAll(".hole__frame")] : [];
const holeLines = hole ? [...hole.querySelectorAll(".hole__lines p")] : [];
const holeStages = hole ? [...hole.querySelectorAll(".hole__stages li")] : [];

function cupTarget() {
  if (window.innerWidth < 721) return { x: 74.5, y: 78.9 };
  if (window.innerWidth < 1100) return { x: 65.1, y: 78.9 };
  return { x: 57.1, y: 78.9 };
}

function teeTarget() {
  if (window.innerWidth < 721) return { x: 51.5, y: 83.1 };
  return { x: 50.4, y: 83.1 };
}

function shotPoint(progress) {
  const t = clamp(progress, 0, 1);
  const tee = teeTarget();
  const cup = cupTarget();
  const keys = [
    { t: 0, x: tee.x, y: tee.y },
    { t: 0.14, x: tee.x, y: tee.y - 1.5 },
    { t: 0.32, x: lerp(tee.x, cup.x, 0.16), y: 70 },
    { t: 0.5, x: lerp(tee.x, cup.x, 0.38), y: 61 },
    { t: 0.66, x: lerp(tee.x, cup.x, 0.62), y: 66 },
    { t: 0.82, x: lerp(tee.x, cup.x, 0.84), y: 73 },
    { t: 1, x: cup.x, y: cup.y },
  ];
  let i = 0;
  while (i < keys.length - 2 && keys[i + 1].t < t) i += 1;
  const a = keys[i];
  const b = keys[i + 1];
  const span = b.t - a.t || 1;
  const local = (t - a.t) / span;
  const eased = local * local * (3 - 2 * local);
  return { x: lerp(a.x, b.x, eased), y: lerp(a.y, b.y, eased) };
}

let traceKey = "";

function drawTrace(progress) {
  if (!holeTrace || !holeTraceLine || !holeTraceGuide || !hole) return;
  const pin = hole.querySelector(".hole__pin");
  const width = pin.clientWidth;
  const height = pin.clientHeight;
  const key = `${width}x${height}x${window.innerWidth}`;
  if (key !== traceKey) {
    const points = [];
    for (let i = 0; i <= 48; i += 1) {
      const point = shotPoint(i / 48);
      points.push(`${((point.x / 100) * width).toFixed(1)},${((point.y / 100) * height).toFixed(1)}`);
    }
    const d = `M${points.join(" L")}`;
    holeTraceGuide.setAttribute("d", d);
    holeTraceLine.setAttribute("d", d);
    holeTrace.setAttribute("viewBox", `0 0 ${width} ${height}`);
    traceKey = key;
  }
  const length = holeTraceLine.getTotalLength();
  const drawn = clamp((progress - 0.08) / 0.84, 0, 1);
  holeTraceLine.style.strokeDasharray = `${length}`;
  holeTraceLine.style.strokeDashoffset = `${length * (1 - drawn)}`;
  holeTrace.style.opacity = String(progress > 0.97 ? 1 - (progress - 0.97) / 0.03 : 1);
}

function frameWeight(progress, fadeIn, holdStart, holdEnd, fadeOut) {
  if (progress <= fadeIn || progress >= fadeOut) return 0;
  if (progress < holdStart) return (progress - fadeIn) / (holdStart - fadeIn);
  if (progress > holdEnd) return 1 - (progress - holdEnd) / (fadeOut - holdEnd);
  return 1;
}

let glareX = 72;
let glareY = 18;
let scrollTicking = false;

function updateHero() {
  if (!hero || !heroScroll || !heroBack) return;
  const total = Math.max(heroScroll.offsetHeight - window.innerHeight, 1);
  const progress = clamp(-heroScroll.getBoundingClientRect().top / total, 0, 1);
  const mobile = window.innerWidth < 721;
  const depth = mobile ? 0.62 : 1;
  heroBack.style.transform = `scale(${1.08 + progress * 0.16 * depth}) translate3d(0, ${progress * 16 * depth}px, 0)`;
  if (heroMid) {
    heroMid.style.transform = `scale(${1.12 + progress * 0.28 * depth}) translate3d(${progress * -18 * depth}px, ${progress * 36 * depth}px, 0)`;
  }
  if (heroFore) {
    heroFore.style.transform = `scale(${1.16 + progress * 0.42 * depth}) translate3d(0, ${progress * 78 * depth}px, 0)`;
  }
  if (heroFlag) {
    heroFlag.style.transform = `translate3d(${progress * -16 * depth}px, ${progress * 42 * depth}px, 0) scale(${1 + progress * 0.18})`;
  }
  if (heroTitle) {
    const track = (mobile ? 0.12 : 0.22) + progress * (mobile ? 0.07 : 0.1);
    heroTitle.style.letterSpacing = `${track}em`;
    heroTitle.style.paddingLeft = `${track}em`;
  }
  if (heroContent) {
    const fade = clamp((progress - 0.08) / 0.58, 0, 1);
    heroContent.style.opacity = String(1 - fade);
    heroContent.style.transform = `translate3d(0, ${fade * -36}px, 0)`;
    heroContent.style.pointerEvents = fade > 0.72 ? "none" : "auto";
  }
  if (heroGlare) {
    const scrollShift = progress * 22;
    heroGlare.style.setProperty("--gx", `${glareX + scrollShift * 0.15}%`);
    heroGlare.style.setProperty("--gy", `${glareY + scrollShift}%`);
    heroGlare.style.opacity = String(0.9 - progress * 0.25);
  }
}

function updateHole() {
  if (!hole || !holeBall) return;
  const rect = hole.getBoundingClientRect();
  const total = Math.max(hole.offsetHeight - window.innerHeight, 1);
  const progress = clamp(-rect.top / total, 0, 1);
  const weights = {
    tee: frameWeight(progress, -0.01, 0, 0.26, 0.4),
    fairway: frameWeight(progress, 0.26, 0.4, 0.58, 0.74),
    green: frameWeight(progress, 0.58, 0.74, 1.01, 1.02),
  };
  const frames = hole.querySelector(".hole__frames");
  holeFrames.forEach((frame) => {
    const key = frame.dataset.frame;
    const weight = weights[key] ?? 0;
    frame.style.opacity = String(weight);
    frame.classList.toggle("is-on", weight > 0.45);
    const img = frame.querySelector("img");
    if (img) {
      const zoom = key === "green" ? 1.04 + progress * 0.04 : 1.08 + progress * 0.16 + (1 - weight) * 0.03;
      img.style.transform = `scale(${zoom})`;
    }
  });

  const stage = progress < 0.34 ? "tee" : progress < 0.66 ? "fairway" : "green";
  holeStages.forEach((item) => item.classList.toggle("is-on", item.dataset.stage === stage));
  holeLines.forEach((line) => {
    const on = line.dataset.line === stage;
    line.classList.toggle("is-on", on);
  });

  const cup = cupTarget();
  const point = shotPoint(progress);
  const drop = clamp((progress - 0.9) / 0.1, 0, 1);
  drawTrace(progress);
  if (frames) {
    const follow = window.innerWidth < 721 ? 0.045 : 0.07;
    const camX = (50 - point.x) * follow;
    const camY = (64 - point.y) * follow * 0.55;
    frames.style.transform = `translate3d(${camX}%, ${camY}%, 0)`;
  }
  const away = clamp((68 - point.y) / 10, 0, 1);
  const scale = progress > 0.9 ? lerp(0.78, 0.16, drop) : lerp(1, 0.62, away);
  holeBall.style.left = `${point.x}%`;
  holeBall.style.top = `${point.y}%`;
  holeBall.style.transform = `scale(${scale})`;
  holeBall.style.opacity = String(progress > 0.985 ? 0 : 1);

  if (holeRing) {
    holeRing.style.left = `${point.x}%`;
    holeRing.style.top = `${point.y}%`;
    holeRing.style.opacity = String(drop * 0.9);
    holeRing.style.transform = `scale(${0.45 + drop * 1.15})`;
  }
  if (holeYards) {
    holeYards.textContent = String(Math.round(412 * (1 - progress)));
  }
  if (holeFlag) {
    const show = weights.green;
    holeFlag.style.opacity = String(show);
    holeFlag.style.left = `calc(${cup.x}% + 1.15rem)`;
    holeFlag.style.top = `calc(${cup.y}% - 5.7rem)`;
  }
}

function updateCourseShift() {
  if (!courseShift || !courseOff) return;
  const rect = courseShift.getBoundingClientRect();
  const total = Math.max(courseShift.offsetHeight - window.innerHeight, 1);
  const progress = clamp(-rect.top / total, 0, 1);
  const wipe = clamp((progress - 0.08) / 0.84, 0, 1);
  const inset = (1 - wipe) * 100;
  courseOff.style.clipPath = `inset(0 0 0 ${inset}%)`;
  if (courseDivider) courseDivider.style.left = `${inset}%`;
  const offLabel = courseShift.querySelector(".course-shift__label--off");
  const onLabel = courseShift.querySelector(".course-shift__label--on");
  if (offLabel) offLabel.style.opacity = String(0.28 + wipe * 0.72);
  if (onLabel) onLabel.style.opacity = String(1 - wipe * 0.55);
}

function updateFounders() {
  if (foundersBg) {
    const rect = foundersBg.getBoundingClientRect();
    if (rect.bottom >= 0 && rect.top <= window.innerHeight) {
      const progress = clamp((window.innerHeight - rect.top) / (window.innerHeight + rect.height), 0, 1);
      foundersBg.style.transform = `scale(1.08) translate3d(0, ${(progress - 0.5) * 36}px, 0)`;
    }
  }
  if (!lookbook || !teasers.length) return;
  const rect = lookbook.getBoundingClientRect();
  const total = Math.max(lookbook.offsetHeight - window.innerHeight, 1);
  const progress = clamp(-rect.top / total, 0, 1);
  if (lookbookPin) {
    const enter = clamp((window.innerHeight * 0.46 - rect.top) / (window.innerHeight * 0.24), 0, 1);
    const leave = clamp((rect.bottom - window.innerHeight * 0.18) / (window.innerHeight * 0.28), 0, 1);
    lookbookPin.style.opacity = String(Math.min(enter, leave));
  }
  const last = Math.max(teasers.length - 1, 1);
  const scaled = progress * last;
  const base = Math.min(last - 1, Math.floor(scaled));
  const frac = scaled - base;
  const local = frac < 0.58 ? 0 : (frac - 0.58) / 0.42;
  const eased = local * local * (3 - 2 * local);
  const pos = progress >= 1 ? last : base + eased;
  teasers.forEach((teaser, index) => {
    const dist = Math.abs(pos - index);
    const opacity = clamp(1 - dist * 1.85, 0, 1);
    const lift = (index - pos) * 16;
    teaser.style.opacity = String(opacity);
    teaser.style.transform = `translate3d(0, ${lift}px, 0)`;
    teaser.classList.toggle("is-active", dist < 0.42);
    teaser.classList.toggle("is-revealed", dist < 0.55);
    const img = teaser.querySelector("img");
    if (img) {
      const focus = clamp(1 - dist, 0, 1);
      img.style.transform = `scale(${1.1 - focus * 0.07})`;
    }
  });
  const now = Math.min(teasers.length, Math.round(pos) + 1);
  if (lookbookNow) lookbookNow.textContent = String(now).padStart(2, "0");
  if (lookbookFill) lookbookFill.style.transform = `scaleX(${progress})`;
}

function updateCraft() {
  if (!craftStrip) return;
  const img = craftStrip.querySelector("img");
  if (!img) return;
  const rect = craftStrip.getBoundingClientRect();
  if (rect.bottom < 0 || rect.top > window.innerHeight) return;
  const progress = clamp((window.innerHeight - rect.top) / (window.innerHeight + rect.height), 0, 1);
  const extra = Math.max(img.offsetWidth - craftStrip.clientWidth, 0);
  img.style.transform = `translate3d(${-progress * extra}px, 0, 0)`;
}

function updateVision() {
  if (!vision || visionLines.length < 2) return;
  const rect = vision.getBoundingClientRect();
  const progress = clamp((window.innerHeight * 0.92 - rect.top) / (window.innerHeight * 0.62), 0, 1);
  const travel = window.innerWidth < 721 ? 10 : 14;
  visionLines[0].style.opacity = String(0.18 + progress * 0.82);
  visionLines[0].style.transform = `translate3d(${(1 - progress) * -travel}vw, 0, 0)`;
  visionLines[1].style.opacity = String(0.18 + progress * 0.82);
  visionLines[1].style.transform = `translate3d(${(1 - progress) * travel}vw, 0, 0)`;
}

function updateProgress() {
  if (!scrollProgress) return;
  const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  scrollProgress.style.transform = `scaleX(${clamp(window.scrollY / max, 0, 1)})`;
}

function updateScenes() {
  scrollTicking = false;
  setHeaderState();
  updateProgress();
  if (reduceMotion) return;
  updateHero();
  updateHole();
  updateCourseShift();
  updateFounders();
  updateCraft();
  updateVision();
}

function requestSceneUpdate() {
  if (scrollTicking) return;
  scrollTicking = true;
  window.requestAnimationFrame(updateScenes);
}

window.addEventListener("scroll", requestSceneUpdate, { passive: true });
window.addEventListener("resize", () => {
  traceKey = "";
  requestSceneUpdate();
});
updateScenes();

if (!reduceMotion && finePointer && hero) {
  hero.addEventListener(
    "pointermove",
    (event) => {
      const rect = hero.getBoundingClientRect();
      glareX = clamp(((event.clientX - rect.left) / rect.width) * 100, 0, 100);
      glareY = clamp(((event.clientY - rect.top) / rect.height) * 100, 0, 100);
      requestSceneUpdate();
    },
    { passive: true }
  );
}
