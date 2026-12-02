(() => {
  const routes = new Set(["home", "comics", "reader", "characters", "lore"]);
  const views = [...document.querySelectorAll("[data-view]")];
  const navLinks = [...document.querySelectorAll("[data-nav]")];
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  const pages = [
    { src: "../ComicPages/PAGE-001.png.png", alt: "Страница 1 комикса: утро Александра в Чикаго", note: "Утро в Чикаго" },
    { src: "../ComicPages/PAGE-002-DRAFT.png.png", alt: "Страница 2 комикса: дорога Александра на работу", note: "Дорога на работу" }
  ];
  let currentPage = 0;

  function currentRoute() {
    const route = window.location.hash.replace(/^#/, "").split(/[?&]/)[0];
    return routes.has(route) ? route : "home";
  }

  function renderRoute() {
    const route = currentRoute();
    views.forEach(view => { view.hidden = view.dataset.view !== route; });
    navLinks.forEach(link => {
      if (link.dataset.nav === route) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Открыть меню");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showPage(index) {
    currentPage = Math.max(0, Math.min(pages.length - 1, index));
    const page = pages[currentPage];
    const img = document.getElementById("reader-image");
    img.src = page.src;
    img.alt = page.alt;
    document.getElementById("reader-page-label").textContent = `СТРАНИЦА ${String(currentPage + 1).padStart(2, "0")}`;
    document.getElementById("reader-page-note").textContent = page.note;
    document.getElementById("reader-current").textContent = String(currentPage + 1).padStart(2, "0");
    document.getElementById("reader-progress-fill").style.width = `${((currentPage + 1) / pages.length) * 100}%`;
    document.querySelectorAll("[data-page]").forEach(button => {
      button.setAttribute("aria-pressed", Number(button.dataset.page) === currentPage ? "true" : "false");
    });
    document.querySelector("[data-reader-prev]").disabled = currentPage === 0;
    document.querySelector("[data-reader-next]").disabled = currentPage === pages.length - 1;
  }

  document.querySelectorAll("[data-open-page]").forEach(link => {
    link.addEventListener("click", () => showPage(Number(link.dataset.openPage)));
  });
  document.querySelectorAll("[data-page]").forEach(button => {
    button.addEventListener("click", () => showPage(Number(button.dataset.page)));
  });
  document.querySelector("[data-reader-prev]").addEventListener("click", () => showPage(currentPage - 1));
  document.querySelector("[data-reader-next]").addEventListener("click", () => showPage(currentPage + 1));
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    nav.classList.toggle("open", open);
  });
  window.addEventListener("hashchange", renderRoute);
  window.addEventListener("keydown", event => {
    if (currentRoute() !== "reader" || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowLeft") showPage(currentPage - 1);
    if (event.key === "ArrowRight") showPage(currentPage + 1);
  });

  showPage(0);
  renderRoute();
})();
