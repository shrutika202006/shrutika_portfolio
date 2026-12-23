export function initActiveNavigation(): void {
  if (!("IntersectionObserver" in window)) return;

  const sections = document.querySelectorAll<HTMLElement>("main section[id]");
  const links = document.querySelectorAll<HTMLAnchorElement>("#navLinks a[href^='#']");
  if (!sections.length || !links.length) return;

  const linksBySection = new Map<string, HTMLAnchorElement>();
  links.forEach(link => linksBySection.set(link.hash.slice(1), link));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => link.removeAttribute("aria-current"));
      linksBySection.get(entry.target.id)?.setAttribute("aria-current", "location");
    });
  }, { rootMargin: "-32% 0px -58% 0px", threshold: 0 });

  sections.forEach(section => observer.observe(section));
}
