import { validateEmail, showError, clearErrors } from './utils/helpers.js';

document.addEventListener("DOMContentLoaded", () => {
  loadLayout().then(() => {
    initBurgerMenu();
    initSearch();
    initActiveNavLink();

    findPageElements();
    manipulateContent();
    workWithClassesAndStyles();
    initBasicEvents();
    initDelegation();
    initWelcomeImage();
    initVariantFeatures();
  });
});

function loadLayout() {
  const headerContainer = document.getElementById("header");
  const footerContainer = document.getElementById("footer");

  const headerPromise = headerContainer
    ? fetch("/templates/header.html")
      .then((res) => res.text())
      .then((data) => {
        headerContainer.innerHTML = data;
      })
      .catch((error) => {
        console.error("Ошибка загрузки templates/header.html:", error);
      })
    : Promise.resolve();

  const footerPromise = footerContainer
    ? fetch("/templates/footer.html")
      .then((res) => res.text())
      .then((data) => {
        footerContainer.innerHTML = data;
      })
      .catch((error) => {
        console.error("Ошибка загрузки templates/footer.html:", error);
      })
    : Promise.resolve();

  return Promise.all([headerPromise, footerPromise]).catch((error) => {
    console.error("Ошибка загрузки layout:", error);
  });
}


// ПОИСК ЭЛЕМЕНТОВ

function findPageElements() {
  const header = document.getElementById("header");
  const footer = document.getElementById("footer");
  const main = document.querySelector("main");
  const matchesSection = document.querySelector(".matches");
  const cards = document.querySelectorAll(".card");
  const infoBlocks = document.querySelectorAll(".info-block");
  const statisticsTable = document.querySelector(".statistics table");

  console.log("Найденные элементы:", {
    header,
    footer,
    main,
    matchesSection,
    cards,
    infoBlocks,
    statisticsTable
  });
}


// МАНИПУЛЯЦИЯ КОНТЕНТОМ

function manipulateContent() {
  document.title = "SportArena — Интерактивный спортивный портал";

  const sectionTitle = document.querySelector(".section-title");
  if (sectionTitle) {
    sectionTitle.textContent = "Матчи и спортивные события";
  }

  const main = document.querySelector("main");
  if (main) {
    const notification = document.createElement("div");
    notification.className = "site-notification";
    notification.textContent = "Добро пожаловать на обновлённый портал SportArena!";
    notification.style.background = "#1f2937";
    notification.style.color = "#fff";
    notification.style.padding = "14px 18px";
    notification.style.borderRadius = "12px";
    notification.style.marginBottom = "20px";
    notification.style.border = "1px solid rgba(255,255,255,0.12)";
    main.prepend(notification);
  }

  const cardsBlock = document.querySelector(".cards");
  if (cardsBlock) {
    const actionButton = document.createElement("button");
    actionButton.className = "dynamic-main-btn";
    actionButton.textContent = "Показать/скрыть статистику";
    actionButton.style.margin = "20px 0";
    actionButton.style.padding = "12px 18px";
    actionButton.style.border = "none";
    actionButton.style.borderRadius = "10px";
    actionButton.style.cursor = "pointer";
    actionButton.style.fontWeight = "700";

    cardsBlock.after(actionButton);
  }

  createSubscriptionForm();
}

function createSubscriptionForm() {
  const main = document.querySelector("main");
  const infoGrid = document.querySelector(".info-grid");

  if (!main || !infoGrid) return;

  const formSection = document.createElement("section");
  formSection.className = "subscription-section";
  formSection.innerHTML = `
    <h2 class="section-title">Подписка на новости спорта</h2>
    <form class="subscription-form" id="subscriptionForm">
      <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:12px;">
        <label for="subscriberName">Имя</label>
        <input type="text" id="subscriberName" name="subscriberName" placeholder="Введите имя"
          style="padding:10px 12px; border-radius:8px; border:1px solid #ccc;">
      </div>

      <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:12px;">
        <label for="subscriberEmail">Email</label>
        <input type="email" id="subscriberEmail" name="subscriberEmail" placeholder="Введите email"
          style="padding:10px 12px; border-radius:8px; border:1px solid #ccc;">
      </div>

      <button type="submit"
        style="padding:12px 18px; border:none; border-radius:10px; cursor:pointer; font-weight:700;">
        Подписаться
      </button>

      <p id="formMessage" style="margin-top:12px; font-weight:600;"></p>
    </form>
  `;

  infoGrid.after(formSection);
}


// КЛАССЫ И СТИЛИ

function workWithClassesAndStyles() {
  const firstLargeCard = document.querySelector(".card-large");
  if (firstLargeCard) {
    firstLargeCard.classList.add("card-highlighted");
    firstLargeCard.style.transform = "scale(1.02)";
    firstLargeCard.style.transition = "transform 0.3s ease, box-shadow 0.3s ease";
    firstLargeCard.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.25)";
    firstLargeCard.style.borderRadius = "18px";
  }

  const finishedMatches = document.querySelectorAll(".status.finished");
  finishedMatches.forEach((item) => {
    item.classList.add("status-emphasis");
    item.style.color = "#16a34a";
    item.style.fontWeight = "700";
  });

  const matchRows = document.querySelectorAll(".match-row");
  matchRows.forEach((row) => {
    row.style.transition = "background 0.3s ease, transform 0.3s ease";
    row.addEventListener("mouseenter", () => {
      row.style.background = "rgba(255,255,255,0.06)";
      row.style.transform = "translateX(4px)";
    });

    row.addEventListener("mouseleave", () => {
      row.style.background = "";
      row.style.transform = "";
    });
  });

  const statsTable = document.querySelector(".statistics table");
  if (statsTable) {
    statsTable.style.borderCollapse = "collapse";
    statsTable.style.width = "100%";
    statsTable.style.overflow = "hidden";
    statsTable.style.borderRadius = "12px";
  }

  const statsCells = document.querySelectorAll(".statistics th, .statistics td");
  statsCells.forEach((cell) => {
    cell.style.padding = "10px";
  });
}

// БАЗОВЫЕ СОБЫТИЯ

function initBasicEvents() {
  /* =========================
     КНОПКА: показать/скрыть статистику
  ========================= */
  const dynamicButton = document.querySelector(".dynamic-main-btn");
  const statisticsSection = document.querySelector(".statistics");

  if (dynamicButton && statisticsSection) {
    dynamicButton.addEventListener("click", () => {
      const isHidden = statisticsSection.style.display === "none";

      statisticsSection.style.display = isHidden ? "block" : "none";
      dynamicButton.textContent = isHidden
        ? "Показать/скрыть статистику"
        : "Показать статистику";

      console.log("Кнопка нажата: переключение блока статистики");
    });
  }

  /* =========================
     КЛИК ПО КАРТОЧКАМ
  ========================= */
  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    card.addEventListener("click", function () {
      cards.forEach((item) => {
        item.classList.remove("selected-card");
        item.style.outline = "";
        item.style.outlineOffset = "";
      });

      this.classList.add("selected-card");
      this.style.outline = "3px solid #8b5cf6";
      this.style.outlineOffset = "4px";

      console.log("Выбрана карточка:", this.querySelector("h3")?.textContent);
    });
  });

  /* =========================
     INPUT: поиск (если есть)
  ========================= */
  const searchInput = document.getElementById("searchInput");

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      console.log("Введён текст поиска:", event.target.value);
    });
  }

  /* =========================
     INPUT: имя (валидация в реальном времени)
  ========================= */
  const nameInput = document.getElementById("subscriberName");

  if (nameInput) {
    nameInput.addEventListener("input", (event) => {
      event.target.style.borderColor =
        event.target.value.trim().length >= 2 ? "green" : "#ccc";
    });
  }

  /* =========================
     EMAIL: blur (валидация)
  ========================= */
  const emailInput = document.getElementById("subscriberEmail");

  if (emailInput) {
    emailInput.addEventListener("blur", function () {
      clearErrors(this);

      if (!this.value.trim()) {
        showError(this, "Введите email");
        return;
      }

      if (!validateEmail(this.value)) {
        showError(this, "Введите корректный email");
      }
    });
  }

  /* =========================
     SUBMIT: форма подписки
  ========================= */
  const subscriptionForm = document.getElementById("subscriptionForm");

  if (subscriptionForm) {
    subscriptionForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const nameInput = document.getElementById("subscriberName");
      const emailInput = document.getElementById("subscriberEmail");
      const formMessage = document.getElementById("formMessage");

      if (!nameInput || !emailInput || !formMessage) return;

      clearErrors(emailInput);

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();

      if (!name) {
        formMessage.textContent = "Введите имя.";
        formMessage.style.color = "red";
        return;
      }

      if (!email) {
        showError(emailInput, "Введите email");
        return;
      }


      if (!validateEmail(email)) {
        showError(emailInput, "Введите корректный email");
        return;
      }

      const formData = new FormData(this);
      console.log("Данные формы:", Object.fromEntries(formData));

      formMessage.textContent = `Спасибо, ${name}! Вы успешно подписались.`;
      formMessage.style.color = "green";

      this.reset();
    });
  }
}


// ДЕЛЕГИРОВАНИЕ СОБЫТИЙ

function initDelegation() {
  const cardsContainer = document.querySelector(".cards");
  if (!cardsContainer) return;

  addCardButtons();

  cardsContainer.addEventListener("click", (event) => {
    const moreBtn = event.target.closest(".card-action-btn");
    if (moreBtn) {
      event.stopPropagation();

      const card = moreBtn.closest(".card");
      if (!card) return;

      const title = card.querySelector("h3")?.textContent || "Без названия";

      alert(`Вы нажали кнопку внутри карточки: ${title}`);
      console.log("Делегирование: нажата кнопка внутри карточки");
      return;
    }

    const card = event.target.closest(".card");
    if (card) {
      card.classList.toggle("card-delegated-active");

      if (card.classList.contains("card-delegated-active")) {
        card.style.transform = "scale(1.03)";
        card.style.transition = "transform 0.3s ease";
      } else {
        card.style.transform = "";
      }

      console.log("Делегирование: клик по карточке");
    }
  });
}

function addCardButtons() {
  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    const content = card.querySelector(".card__content");
    if (!content) return;

    const existingBtn = content.querySelector(".card-action-btn");
    if (existingBtn) return;

    const btn = document.createElement("button");
    btn.className = "card-action-btn";
    btn.textContent = "Подробнее";
    btn.style.marginTop = "12px";
    btn.style.padding = "8px 14px";
    btn.style.border = "none";
    btn.style.borderRadius = "8px";
    btn.style.cursor = "pointer";
    btn.style.fontWeight = "600";

    content.appendChild(btn);
  });
}

/* =========================
   ТВОИ ИСХОДНЫЕ ФУНКЦИИ
========================= */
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

function initVariantFeatures() {
  initResultsTable();
  initLiveMatchCounter();
  initPlayerVoting();
}

// ВАРИАНТ 15 Таблица результатов с сортировкой

function initResultsTable() {
  const tableBody = document.getElementById("resultsTableBody");
  const sortByTeamBtn = document.getElementById("sortByTeam");
  const sortByPointsBtn = document.getElementById("sortByPoints");

  if (!tableBody || !sortByTeamBtn || !sortByPointsBtn) return;

  const teams = [
    { team: "Краснодар", games: 18, points: 40 },
    { team: "Зенит", games: 18, points: 39 },
    { team: "Локомотив", games: 18, points: 37 },
    { team: "ЦСКА", games: 18, points: 35 }
  ];

  renderResultsTable(teams, tableBody);

  sortByTeamBtn.addEventListener("click", () => {
    teams.sort((a, b) => a.team.localeCompare(b.team, "ru"));
    renderResultsTable(teams, tableBody);
  });

  sortByPointsBtn.addEventListener("click", () => {
    teams.sort((a, b) => b.points - a.points);
    renderResultsTable(teams, tableBody);
  });
}

function renderResultsTable(items, container) {
  container.innerHTML = "";

  items.forEach((item) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${item.team}</td>
      <td>${item.games}</td>
      <td>${item.points}</td>
    `;

    container.appendChild(row);
  });
}


// ВАРИАНТ 15 Счетчик матчей в реальном времени

function initLiveMatchCounter() {
  const counter = document.getElementById("liveMatchCounter");
  const addDemoMatchBtn = document.getElementById("addDemoMatch");
  const matchesContainer = document.querySelector(".matches");

  if (!counter || !addDemoMatchBtn || !matchesContainer) return;

  updateMatchCounter();

  addDemoMatchBtn.addEventListener("click", () => {
    const firstColumn = matchesContainer.querySelector(".match-column");
    if (!firstColumn) return;

    const newMatch = document.createElement("div");
    newMatch.className = "match-row";
    newMatch.innerHTML = `
      <span class="time">21:45</span>
      <span class="teams">Демо Команда — Тест Юнайтед</span>
      <span class="status">Не начался</span>
    `;

    firstColumn.appendChild(newMatch);
    updateMatchCounter();
  });

  function updateMatchCounter() {
    const allMatches = document.querySelectorAll(".match-row");
    counter.textContent = allMatches.length;
  }
}

//ВАРИАНТ 15  Голосование за лучшего игрока

function initPlayerVoting() {
  const voteForm = document.getElementById("playerVoteForm");
  const playerSelect = document.getElementById("playerSelect");
  const voteMessage = document.getElementById("voteMessage");

  if (!voteForm || !playerSelect || !voteMessage) return;

  const STORAGE_KEY = "sportarena_player_votes";

  const defaultVotes = {
    "Лионель Месси": 0,
    "Килиан Мбаппе": 0,
    "Эрлинг Холанд": 0
  };

  let votes = loadVotes();

  renderVotes();

  voteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const selectedPlayer = playerSelect.value;
    votes[selectedPlayer] += 1;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(votes));

    voteMessage.textContent = `Ваш голос за игрока "${selectedPlayer}" учтён.`;
    voteMessage.style.color = "green";

    renderVotes();
  });

  function renderVotes() {
    document.getElementById("votes-messi").textContent = votes["Лионель Месси"];
    document.getElementById("votes-mbappe").textContent = votes["Килиан Мбаппе"];
    document.getElementById("votes-haaland").textContent = votes["Эрлинг Холанд"];
  }

  function loadVotes() {
    try {
      const savedVotes = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return savedVotes || defaultVotes;
    } catch (error) {
      console.error("Ошибка чтения голосов:", error);
      return defaultVotes;
    }
  }
}