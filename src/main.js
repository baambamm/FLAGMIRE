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
const waitlist = document.getElementById("waitlist");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;

const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled])';

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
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
  // Allow the hidden attribute to clear before the open class starts the transition.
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

const heroBack = heroMedia?.querySelector(".hero__layer--back img");
const heroMid = heroMedia?.querySelector(".hero__layer--mid img");
const heroFore = heroMedia?.querySelector(".hero__layer--fore img");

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

function updateScenes() {
  scrollTicking = false;
  setHeaderState();
  if (reduceMotion) return;
  updateHero();
}

function requestSceneUpdate() {
  if (scrollTicking) return;
  scrollTicking = true;
  window.requestAnimationFrame(updateScenes);
}

window.addEventListener("scroll", requestSceneUpdate, { passive: true });
window.addEventListener("resize", requestSceneUpdate);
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

if (intro) {
  const finishIntro = () => intro.classList.add("is-done");
  if (reduceMotion) finishIntro();
  else window.setTimeout(finishIntro, 1100);
}

const reveals = document.querySelectorAll(".reveal");
if (reduceMotion || !("IntersectionObserver" in window)) {
  reveals.forEach((el) => el.classList.add("is-in"));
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
    // Front-end only: the address is not sent or stored anywhere.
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
