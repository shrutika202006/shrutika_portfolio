import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  stagger,
} from "motion/react";
import { initBackground } from "./background";
import { initActiveNavigation } from "./interactions";
import "../css/motion.css";

const roles = ["Computer Science Student", "Full Stack Developer", "Web Developer", "Aspiring Software Developer"];
const revealSelector = ".section-heading, .project-card, .skill-group, .journey-card, .credential-card, .education-card, .education-top, .milestone, .about-grid > div, .contact-card";
const spring = { type: "spring" as const, stiffness: 280, damping: 25 };
const signalVariants = { hidden: { opacity: 0, scaleX: 0 }, visible: { opacity: 1, scaleX: 1 } };

function SectionSignal({ reduced }: { reduced: boolean }) {
  return <motion.span className="section-signal" layout variants={signalVariants} initial={reduced ? "visible" : "hidden"} whileInView="visible" viewport={{ once: true, amount: .6 }} transition={{ duration: reduced ? 0 : .65, ease: [.2, .8, .2, 1] }} aria-hidden="true" />;
}

function setupReveals(reduced: boolean) {
  const elements = Array.from(document.querySelectorAll<HTMLElement>(revealSelector));
  if (reduced || !("IntersectionObserver" in window)) return () => {};

  // Only prime elements below the opening viewport, so content never flashes on entry.
  const candidates = elements.filter(el => el.getBoundingClientRect().top > window.innerHeight * .75);
  candidates.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(34px)";
  });
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target as HTMLElement;
      const siblings = Array.from(el.parentElement?.children ?? []).filter(child => child.matches(revealSelector));
      const index = Math.max(0, siblings.indexOf(el));
      animate(el, { opacity: 1, transform: "translateY(0px)" }, { duration: .72, delay: Math.min(index * .07, .28), ease: [.2, .8, .2, 1] });
      observer.unobserve(el);
    });
  }, { threshold: .1, rootMargin: "0px 0px -5% 0px" });
  candidates.forEach(el => observer.observe(el));
  return () => { observer.disconnect(); candidates.forEach(el => { el.style.opacity = ""; el.style.transform = ""; }); };
}

function setupHero(reduced: boolean) {
  const name = document.querySelector<HTMLElement>(".hero h1");
  if (!name || reduced) return;
  name.setAttribute("aria-label", "Shrutika Kakade");
  name.innerHTML = `<span class="name-word" aria-hidden="true">${Array.from("Shrutika").map(letter => `<span class="name-char">${letter}</span>`).join("")}</span> <span class="name-word gradient-text" aria-hidden="true">${Array.from("Kakade").map(letter => `<span class="name-char">${letter}</span>`).join("")}</span>`;
  const chars = name.querySelectorAll<HTMLElement>(".name-char");
  chars.forEach(char => { char.style.opacity = "0"; char.style.transform = "translateY(100%) rotate(7deg)"; });
  animate(Array.from(chars), { opacity: 1, transform: "translateY(0%) rotate(0deg)" }, { duration: .75, delay: stagger(.045, { startDelay: .16 }), ease: [.16, 1, .3, 1] });
  const headline = document.querySelector<HTMLElement>(".hero-lead");
  if (headline) {
    const original = headline.textContent ?? "";
    headline.setAttribute("aria-label", original);
    headline.innerHTML = original.split(" ").map(word => `<span class="headline-word" aria-hidden="true">${word}</span>`).join(" ");
    const words = Array.from(headline.querySelectorAll<HTMLElement>(".headline-word"));
    words.forEach(word => { word.style.opacity = "0"; word.style.transform = "translateY(75%)"; });
    animate(words, { opacity: 1, transform: "translateY(0%)" }, { duration: .68, delay: stagger(.075, { startDelay: .52 }), ease: [.16, 1, .3, 1] });
  }
  [".hero .eyebrow", ".role-line", ".hero-actions", ".social-links"].forEach((selector, index) => {
    const el = document.querySelector<HTMLElement>(selector);
    if (!el) return;
    const delay = index < 2 ? .08 + index * .12 : 1.04 + (index - 2) * .12;
    animate(el, { opacity: [0, 1], transform: ["translateY(22px)", "translateY(0px)"] }, { duration: .7, delay, ease: [.2, .8, .2, 1] });
  });
  document.querySelectorAll<HTMLElement>(".hero-intro p").forEach((paragraph, index) => {
    animate(paragraph, { opacity: [0, 1], transform: ["translateY(16px)", "translateY(0px)"] }, { duration: .66, delay: .72 + index * .14, ease: [.2, .8, .2, 1] });
  });
  const portrait = document.querySelector<HTMLElement>(".portrait-frame");
  if (portrait) animate(portrait, { opacity: [0, 1], transform: ["translateY(40px) rotate(7deg) scale(.94)", "translateY(0px) rotate(2deg) scale(1)"] }, { duration: 1.1, delay: .22, ease: [.16, 1, .3, 1] });
}

function HeroArtwork({ reduced, parallax }: { reduced: boolean; parallax: ReturnType<typeof useTransform<number, number>> }) {
  return <div className="hero-artwork" aria-hidden="true">
    <motion.svg className="hero-orbit-svg" viewBox="0 0 460 460" fill="none" style={{ y: parallax }}>
      <motion.circle cx="230" cy="230" r="188" stroke="#58c6e8" strokeWidth="1" strokeDasharray="3 12" initial={reduced ? false : { opacity: 0, pathLength: 0 }} animate={{ opacity: .42, pathLength: 1, rotate: reduced ? 0 : 360 }} transition={reduced ? { duration: 0 } : { opacity: { duration: .8 }, pathLength: { duration: 1.8, ease: "easeInOut" }, rotate: { duration: 60, ease: "linear", repeat: Infinity } }} />
      <motion.circle cx="230" cy="230" r="158" stroke="#35d69a" strokeWidth="1" initial={reduced ? false : { opacity: 0, pathLength: 0 }} animate={{ opacity: .38, pathLength: 1 }} transition={{ duration: reduced ? 0 : 1.6, delay: reduced ? 0 : .2 }} />
      <motion.path d="M42 230C95 110 175 53 230 42M418 230C370 350 300 403 230 418" stroke="#a4f1d1" strokeWidth="2" strokeLinecap="round" initial={reduced ? false : { pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: .8 }} transition={reduced ? { duration: 0 } : { pathLength: { duration: 2.1, delay: .4, ease: "easeInOut" }, opacity: { duration: .5, delay: .4 } }} />
      <motion.circle cx="42" cy="230" r="5" fill="#35d69a" initial={reduced ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 15, delay: reduced ? 0 : 1.4 }} />
      <motion.circle cx="418" cy="230" r="4" fill="#58c6e8" initial={reduced ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 15, delay: reduced ? 0 : 1.6 }} />
    </motion.svg>
    <motion.div className="hero-cube" initial={reduced ? false : { opacity: 0, scale: .5, rotate: -35 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 170, damping: 15, delay: .9 }} whileHover={reduced ? undefined : { scale: 1.18, rotate: 14 }}>
      <motion.div className="cube-core" animate={reduced ? undefined : { rotateX: [20, 380], rotateY: [-25, 335] }} transition={{ duration: 18, ease: "linear", repeat: Infinity }}>
        <span className="cube-face front" /><span className="cube-face back" /><span className="cube-face left" /><span className="cube-face right" /><span className="cube-face top" /><span className="cube-face bottom" />
      </motion.div>
    </motion.div>
    <motion.div className="hero-spark hero-spark-a" initial={reduced ? false : { scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1, y: reduced ? 0 : [0, -9, 0] }} transition={{ scale: { type: "spring", delay: 1 }, opacity: { duration: .5, delay: 1 }, y: { duration: 5, repeat: Infinity, ease: "easeInOut" } }} />
    <motion.div className="hero-spark hero-spark-b" initial={reduced ? false : { scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1, y: reduced ? 0 : [0, 8, 0] }} transition={{ scale: { type: "spring", delay: 1.2 }, opacity: { duration: .5, delay: 1.2 }, y: { duration: 6, repeat: Infinity, ease: "easeInOut" } }} />
  </div>;
}

function setupInteractions(reduced: boolean) {
  if (reduced || !matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const cleanups: Array<() => void> = [];
  document.querySelectorAll<HTMLElement>(".project-card").forEach(card => {
    const move = (event: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      card.style.setProperty("--card-x", `${(x + .5) * 100}%`);
      card.style.setProperty("--card-y", `${(y + .5) * 100}%`);
      animate(card, { rotateX: -y * 4, rotateY: x * 4, y: -7 }, { ...spring, duration: .4 });
    };
    const leave = () => animate(card, { rotateX: 0, rotateY: 0, y: 0 }, spring);
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerleave", leave);
    cleanups.push(() => { card.removeEventListener("pointermove", move); card.removeEventListener("pointerleave", leave); });
  });
  document.querySelectorAll<HTMLElement>(".button, .social-links a").forEach(button => {
    const enter = () => animate(button, { scale: 1.035 }, spring);
    const leave = () => animate(button, { scale: 1 }, spring);
    const down = () => animate(button, { scale: .96 }, { duration: .12 });
    const up = () => animate(button, { scale: 1.035 }, spring);
    button.addEventListener("pointerenter", enter); button.addEventListener("pointerleave", leave);
    button.addEventListener("pointerdown", down); button.addEventListener("pointerup", up);
    cleanups.push(() => { button.removeEventListener("pointerenter", enter); button.removeEventListener("pointerleave", leave); button.removeEventListener("pointerdown", down); button.removeEventListener("pointerup", up); });
  });
  return () => cleanups.forEach(cleanup => cleanup());
}

function MotionExperience() {
  const reduced = !!useReducedMotion();
  const [role, setRole] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 26, restDelta: .001 });
  const portraitY = useTransform(scrollY, [0, 700], [0, reduced ? 0 : 58]);
  const haloY = useTransform(scrollY, [0, 900], [0, reduced ? 0 : -100]);

  useMotionValueEvent(scrollY, "change", value => setScrolled(value > 24));
  useMotionValueEvent(portraitY, "change", value => {
    const visual = document.querySelector<HTMLElement>(".hero-visual");
    if (visual) visual.style.setProperty("--parallax-y", `${value}px`);
  });

  useEffect(() => {
    document.querySelector(".site-header")?.classList.toggle("is-scrolled", scrolled);
  }, [scrolled]);

  useEffect(() => {
    const year = document.querySelector<HTMLElement>("#year");
    if (year) year.textContent = String(new Date().getFullYear());
    window.lucide?.createIcons();
    initActiveNavigation();
    initBackground(reduced);
    setupHero(reduced);
    const stopReveals = setupReveals(reduced);
    const stopInteractions = setupInteractions(reduced);
    const photo = document.querySelector<HTMLImageElement>(".profile-photo");
    const onLoad = () => photo?.closest(".portrait")?.classList.add("has-photo");
    photo?.addEventListener("load", onLoad);
    if (photo?.complete && photo.naturalWidth) onLoad();
    const menu = document.querySelector<HTMLButtonElement>("#menuToggle");
    const links = document.querySelector<HTMLElement>("#navLinks");
    const toggle = () => setMenuOpen(current => !current);
    const close = () => setMenuOpen(false);
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") close(); };
    menu?.addEventListener("click", toggle);
    links?.querySelectorAll("a").forEach(link => link.addEventListener("click", close));
    document.addEventListener("keydown", escape);
    return () => { stopReveals(); stopInteractions(); photo?.removeEventListener("load", onLoad); menu?.removeEventListener("click", toggle); links?.querySelectorAll("a").forEach(link => link.removeEventListener("click", close)); document.removeEventListener("keydown", escape); };
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => setRole(current => (current + 1) % roles.length), 3200);
    return () => clearInterval(timer);
  }, [reduced]);

  useEffect(() => {
    const menu = document.querySelector<HTMLButtonElement>("#menuToggle");
    const links = document.querySelector<HTMLElement>("#navLinks");
    menu?.setAttribute("aria-expanded", String(menuOpen));
    menu?.setAttribute("aria-label", menuOpen ? "Close navigation" : "Open navigation");
    links?.classList.toggle("open", menuOpen);
    document.body.classList.toggle("menu-open", menuOpen && matchMedia("(max-width: 1024px)").matches);
    if (menu) { menu.innerHTML = `<i data-lucide="${menuOpen ? "x" : "menu"}"></i>`; window.lucide?.createIcons(); }
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen, reduced]);

  useEffect(() => {
    const media = matchMedia("(max-width: 1024px)");
    const onChange = () => { if (!media.matches) setMenuOpen(false); };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const roleHost = document.querySelector<HTMLElement>("#roleText");
  const visual = document.querySelector<HTMLElement>(".hero-visual");
  const headings = Array.from(document.querySelectorAll<HTMLElement>(".section-heading"));
  return <>
    <motion.div className="reading-progress" style={{ scaleX: smoothProgress }} aria-hidden="true" />
    <div className={`motion-nav-surface${scrolled ? " is-scrolled" : ""}`} aria-hidden="true" />
    {roleHost && createPortal(<AnimatePresence mode="wait" initial={false}><motion.span key={role} initial={reduced ? false : { opacity: 0, y: 12, filter: "blur(5px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={reduced ? undefined : { opacity: 0, y: -12, filter: "blur(5px)" }} transition={{ duration: .32 }}>{roles[role]}</motion.span></AnimatePresence>, roleHost)}
    {visual && createPortal(<><motion.div className="motion-hero-halo" style={{ y: haloY }} aria-hidden="true"><motion.span animate={reduced ? undefined : { rotate: 360 }} transition={{ duration: 50, repeat: Infinity, ease: "linear" }} /></motion.div><HeroArtwork reduced={reduced} parallax={haloY} /></>, visual)}
    {headings.map((heading, index) => createPortal(<SectionSignal key={index} reduced={reduced} />, heading))}
  </>;
}

const root = document.getElementById("motion-root");
const roleText = document.getElementById("roleText");
if (root && roleText) roleText.textContent = "";
if (root) createRoot(root).render(<MotionExperience />);
