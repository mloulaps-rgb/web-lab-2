// =========================================================
// Портфоліо: тема, анімація при скролі, progress bars, форма
// =========================================================

// ---------- 1. Перемикач світлої / темної теми ----------
const root = document.documentElement;
const themeBtn = document.getElementById('themeToggle');

function applyTheme(theme) {
    root.setAttribute('data-bs-theme', theme);
    // В темній темі показуємо сонце (перейти на світлу), у світлій — місяць
    themeBtn.innerHTML = theme === 'dark'
        ? '<i class="bi bi-sun-fill"></i>'
        : '<i class="bi bi-moon-stars-fill"></i>';
}

// Запам'ятовуємо вибір користувача в localStorage
let savedTheme = 'dark';
try { savedTheme = localStorage.getItem('theme') || 'dark'; } catch (e) { /* сховище недоступне */ }
applyTheme(savedTheme);

themeBtn.addEventListener('click', () => {
    const next = root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch (e) { /* ігноруємо */ }
});

// ---------- 2. Анімація появи елементів при скролі ----------
// IntersectionObserver додає клас .visible, коли блок потрапляє у вікно
const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');

        // Заповнюємо progress bars усередині блоку, що з'явився
        entry.target.querySelectorAll('.progress-bar[data-level]').forEach(bar => {
            bar.style.width = bar.dataset.level + '%';
        });

        observer.unobserve(entry.target);   // анімуємо лише один раз
    });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ---------- 3. Відкриття модального вікна з клавіатури ----------
// Картки проєктів мають tabindex="0"; Enter відкриває модальне вікно
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('keydown', e => {
        if (e.key === 'Enter') card.click();
    });
});

// ---------- 4. Закриття бургер-меню після вибору пункту ----------
const menu = document.getElementById('mainMenu');
document.querySelectorAll('#mainMenu .nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (menu.classList.contains('show')) {
            bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
    });
});

// ---------- 5. Перевірка форми зворотного зв'язку ----------
const form = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');

form.addEventListener('submit', e => {
    e.preventDefault();                          // сайт статичний, лист не надсилаємо
    if (!form.checkValidity()) {
        form.classList.add('was-validated');     // Bootstrap підсвітить помилки
        success.classList.add('d-none');
        return;
    }
    form.classList.remove('was-validated');
    form.reset();
    success.classList.remove('d-none');
});
