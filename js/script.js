document.addEventListener("DOMContentLoaded", () => {
  loadLayout();
  initWelcomeImage();
});

function loadLayout() {
  const headerContainer = document.getElementById("header");
  const footerContainer = document.getElementById("footer");

  const headerPromise = headerContainer
    ? fetch("templates/header.html")
      .then((res) => res.text())
      .then((data) => {
        headerContainer.innerHTML = data;
        initBurgerMenu();
        initSearch();
        initActiveNavLink();
      })
      .catch((error) => {
        console.error("Ошибка загрузки templates/header.html:", error);
      })
    : Promise.resolve();

  const footerPromise = footerContainer
    ? fetch("templates/footer.html")
      .then((res) => res.text())
      .then((data) => {
        footerContainer.innerHTML = data;
      })
      .catch((error) => {
        console.error("Ошибка загрузки templates/footer.html:", error);
      })
    : Promise.resolve();

  Promise.all([headerPromise, footerPromise]).catch((error) => {
    console.error("Ошибка загрузки layout:", error);
  });
}

function initBurgerMenu() {
  const burgerBtn = document.getElementById("burgerBtn");
  const mobileNav = document.getElementById("mobileNav");

  if (!burgerBtn || !mobileNav) return;

  burgerBtn.addEventListener("click", () => {
    mobileNav.classList.toggle("active");
    burgerBtn.textContent = mobileNav.classList.contains("active") ? "✕" : "☰";
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
      mobileNav.classList.remove("active");
      burgerBtn.textContent = "☰";
    }
  });
}

function initSearch() {
  const searchOpenBtn = document.getElementById("searchOpenBtn");
  const overlay = document.getElementById("searchOverlay");
  const closeBtn = document.getElementById("closeSearch");
  const searchBtn = document.getElementById("searchBtn");
  const input = document.getElementById("searchInput");

  if (!searchOpenBtn || !overlay || !closeBtn || !searchBtn || !input) return;

  searchOpenBtn.addEventListener("click", () => {
    overlay.classList.add("active");
    overlay.setAttribute("aria-hidden", "false");
    input.focus();
  });

  closeBtn.addEventListener("click", closeSearchOverlay);

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
      closeSearchOverlay();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && overlay.classList.contains("active")) {
      closeSearchOverlay();
    }
  });

  searchBtn.addEventListener("click", () => {
    performSearch(input.value);
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      performSearch(input.value);
    }
  });

  function closeSearchOverlay() {
    overlay.classList.remove("active");
    overlay.setAttribute("aria-hidden", "true");
  }
}

function performSearch(query) {
  const text = query.trim().toLowerCase();
  if (!text) return;

  clearMarks();

  const elements = document.querySelectorAll(
    "main p, main h1, main h2, main h3, main td, main span, main li, main strong, main em, main a"
  );

  let firstMatch = null;

  elements.forEach((el) => {
    if (el.children.length > 0) return;

    const plainText = el.textContent;
    const lowerText = plainText.toLowerCase();

    if (lowerText.includes(text)) {
      const regex = new RegExp(escapeRegExp(text), "gi");
      el.innerHTML = plainText.replace(regex, (match) => `<mark>${match}</mark>`);

      if (!firstMatch) {
        firstMatch = el;
      }
    }
  });

  if (firstMatch) {
    firstMatch.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }
}

function clearMarks() {
  const marks = document.querySelectorAll("main mark");

  marks.forEach((mark) => {
    const parent = mark.parentNode;
    if (!parent) return;

    parent.replaceChild(document.createTextNode(mark.textContent), mark);
    parent.normalize();
  });
}

function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function initWelcomeImage() {
  const img = document.querySelector(".welcome-img");
  const message = document.getElementById("message");

  if (!img || !message) return;

  img.addEventListener("load", () => {
    img.classList.add("loaded");
    message.textContent = "Спорт - движение - жизнь.";
  });

  if (img.complete) {
    img.classList.add("loaded");
    message.textContent = "Спорт - движение - жизнь.";
  }

  setTimeout(() => {
    if (message.textContent.includes("Загружаю")) {
      message.textContent = "Спорт - движение - жизнь.";
    }
  }, 4000);
}

function initActiveNavLink() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll(".nav a, .mobile-nav a");

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (!href) return;

    if (
      currentPath.endsWith(href) ||
      currentPath === href ||
      (currentPath.endsWith("/site.html") && href === "../site.html")
    ) {
      link.classList.add("active");
    }
  });
}