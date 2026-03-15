document.addEventListener('DOMContentLoaded', () => {



  fetch("templates/header.html")
    .then(response => response.text())
    .then(data => {
      document.getElementById("header").innerHTML = data;
    });

  fetch("templates/footer.html")
    .then(response => response.text())
    .then(data => {
      document.getElementById("footer").innerHTML = data;
    });

  const img = document.querySelector('.welcome-img');
  const message = document.getElementById('message');

  // Показываем картинку с анимацией после загрузки
  img.addEventListener('load', () => {
    img.classList.add('loaded');
    message.textContent = 'Спорт - движение - жизнь.';
  });

  // Если картинка уже в кэше и загрузилась мгновенно
  if (img.complete) {
    img.classList.add('loaded');
    message.textContent = 'Спорт - движение - жизнь.';
  }

  // Через 4 секунды меняем сообщение (на всякий случай)
  setTimeout(() => {
    if (message.textContent.includes('Загружаю')) {
      message.textContent = 'Спорт - движение - жизнь.';
    }
  }, 4000);
});

const searchIcon = document.querySelector('.header__icons .icon:last-child');
const overlay = document.getElementById('searchOverlay');
const closeBtn = document.getElementById('closeSearch');
const searchBtn = document.getElementById('searchBtn');
const input = document.getElementById('searchInput');

searchIcon.addEventListener('click', () => {
  overlay.classList.add('active');
  input.focus();
});

closeBtn.addEventListener('click', () => {
  overlay.classList.remove('active');
});

searchBtn.addEventListener('click', () => {
  const text = input.value.toLowerCase();

  if (!text) return;

  const elements = document.querySelectorAll('p, h2, h3, td, span');

  elements.forEach(el => {
    const value = el.textContent.toLowerCase();

    if (value.includes(text)) {
      el.innerHTML = el.textContent.replace(
        new RegExp(text, "gi"),
        match => `<mark>${match}</mark>`
      );
    }
  });
});