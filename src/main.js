const header = document.getElementById("site-header");
const menu = document.getElementById("site-menu");
const menuToggle = document.getElementById("menu-toggle");
const intro = document.getElementById("intro");
const heroMedia = document.getElementById("hero-media");
const waitlist = document.getElementById("waitlist");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled])';

function setHeaderState() {
  const solid = window.scrollY > window.innerHeight * 0.72;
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

window.addEventListener("scroll", setHeaderState, { passive: true });
setHeaderState();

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

const allowParallax =
  !reduceMotion &&
  heroMedia &&
  window.matchMedia("(pointer: fine)").matches &&
  window.matchMedia("(min-width: 981px)").matches;

if (allowParallax) {
  const heroImage = heroMedia.querySelector("img");
  let ticking = false;
  const updateParallax = () => {
    const offset = Math.min(window.scrollY, window.innerHeight);
    heroImage.style.transform = `scale(1.08) translate3d(0, ${offset * 0.18}px, 0)`;
    ticking = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    },
    { passive: true }
  );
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
