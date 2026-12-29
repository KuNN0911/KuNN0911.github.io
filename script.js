document.querySelector("#year").textContent = new Date().getFullYear();

// Keep the links visible without JavaScript. Collapse only when the toggles work.
const toggles = document.querySelectorAll("[aria-controls]");
for (const button of toggles) {
  const panel = document.getElementById(button.getAttribute("aria-controls"));
  const expanded = () => button.getAttribute("aria-expanded") === "true";
  const setOpen = open => button.setAttribute("aria-expanded", String(open));

  button.addEventListener("click", () => setOpen(!expanded()));
  document.addEventListener("click", event => {
    if (!button.contains(event.target)) setOpen(false);
  });
  document.addEventListener("focusin", event => {
    if (!panel.contains(event.target) && event.target !== button) setOpen(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && expanded()) {
      setOpen(false);
      button.focus();
    }
  });
}
document.documentElement.classList.add("js");

// Follow the visible section, including when a visitor opens a project directly.
const projects = document.querySelector("#projects");
if (projects) {
  const aboutLink = document.querySelector('.nav-links a[href="#top"]');
  const projectsLink = document.querySelector('.nav-links a[href="#projects"]');
  const updateNavigation = () => {
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
    const inProjects = projects.getBoundingClientRect().top <= offset + 1;
    const current = inProjects ? projectsLink : aboutLink;
    if (current.hasAttribute("aria-current")) return;
    (inProjects ? aboutLink : projectsLink).removeAttribute("aria-current");
    current.setAttribute("aria-current", "location");
  };
  window.addEventListener("scroll", updateNavigation, { passive: true });
  window.addEventListener("resize", updateNavigation);
  updateNavigation();
}
