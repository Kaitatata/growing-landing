// Задание 1: Комментарий с будущими свойствами developer
// Свойства объекта developer:
// 1. name (string)
// 2. position (string)
// 3. age (number)
// 4. projectCount (number)
// 5. monthsLearning (number)
// 6. isAvailable (boolean)

// Задание 2: Создание объекта developer
const developer = {
  name: "Евгений",
  position: "Frontend Developer",
  age: 17,
  projectCount: 7,
  monthsLearning: 2,
  isAvailable: true,
  
  // Задание 4: Вложенный объект contacts
  contacts: {
    email: "student@example.com",
    phone: "+996700000000", // Учебный номер, не для связи.
    city: "Бишкек"
  },
  // 9. Задание 2 и 3 
  skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"]
};
console.log(developer.skills[0]);
console.log(developer.skills[2]);
console.log(developer.skills[developer.skills.length -1]);
// 9.4
const skillss = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log(skillss);
console.log(developer.skills[2]);



// Задание 2: Вывод имени и профессии в Console
console.log("Имя:", developer.name);
console.log("Профессия:", developer.position);

// Задание 3: Проверка типов данных через typeof
console.log("typeof name:", typeof developer.name);           // "string"
console.log("typeof age:", typeof developer.age);             // "number"
console.log("typeof projectCount:", typeof developer.projectCount); // "number"
console.log("typeof isAvailable:", typeof developer.isAvailable);   // "boolean"

/* 
  Объяснение для Задания 3:
  - typeof возвращает строку с названием типа данных ("string", "number", "boolean").
  - Строковые литералы дают "string", числа — "number", логические true/false — "boolean".
*/

// Задание 4: Вывод вложенных контактов через точечную запись
console.log("Email:", developer.contacts.email);
console.log("Телефон:", developer.contacts.phone);
console.log("Город:", developer.contacts.city);

// Задание 5: Доступ через квадратные скобки
console.log("Имя (скобки):", developer["name"]);
console.log("Город (скобки):", developer["contacts"]["city"]);

 
/* 
  Объяснение для Задания 5:
  - developer["name"] ищет свойство по строковому ключу "name".
  - developer[name] (без кавычек) интерпретировалось бы как переменная name, 
    и если её нет, вызвало бы ошибку ReferenceError.
*/


// Задание 6: Изменение свойств
console.log("Прежняя профессия:", developer.position);
developer["position"] = "JavaScript Developer";
developer["projectCount"] += 1;
developer["monthsLearning"] += 1;
console.log("Новая профессия:", developer.position);
console.log("Новое кол-во проектов:", developer.projectCount);
console.log("Новый стаж (месяцев):", developer.monthsLearning);

// Задание 7: Добавление новых свойств
developer.status = "Учусь";
developer.contacts["telegram"] = "@student_example";
console.log("Статус:", developer.status);
console.log("Telegram:", developer.contacts.telegram);

// Задание 8: Проверка через оператор in
console.log('name in developer:', "name" in developer);                // true
console.log('"portfolioUrl" in developer:', "portfolioUrl" in developer); // false
console.log('"contacts" in developer:', "contacts" in developer);        // true
console.log('"email" in developer.conacts:', "email" in developer.contacts); // true

/* 
  Объяснение для Задания 8:
  "email" в developer вернет false, так как email находится внутри вложенного объекта contacts.
  Поэтому нужно проверять непосредст венно внутри contacts: "email" in developer.contacts.
*/

// Задание 9: Сравнение undefined и null
developer.middleName = undefined;
developer.contacts.telegram = null;

console.log('"middleName" in developer:', "middleName" in developer); // true
console.log('"telegram" in developer.contacts:', "telegram" in developer.contacts); // true
console.log("middleName === undefined:", developer.middleName === undefined); // true
console.log("telegram === null:", developer.contacts.telegram === null);       // true

// Задание 10: Удаление свойств через delete
developer.tempNote = "Временная заметка";
delete developer.tempNote;
console.log('"tempNote" in developer:', "tempNote" in developer); // false
console.log("developer.tempNote:", developer.tempNote);           // undefined

/* 
  Объяснение для Задания 10:
  Оператор delete полностью стирает ключ и значение из объекта. 
  Присваивание null оставляет ключ в памяти, но меняет его значение на "пустое".
*/


// --- ЧАСТЬ III. Изменение существующего сайта ---

// Задание 11: Имя в .hero
const heroNameEl = document.querySelector("#developer-name");
if (heroNameEl) {
  heroNameEl.textContent = "Привет! Я " + developer.name + " 👋";
}

// Задание 12: Профессия в .hero
const heroPositionEl = document.querySelector("#developer-position");
if (heroPositionEl) {
  heroPositionEl.textContent = developer.position;
}

// Задание 13: Город и email в #about
const cityEl = document.querySelector("#developer-city");
const emailEl = document.querySelector("#developer-email");
if (cityEl) {
  cityEl.textContent = "Город: " + developer.contacts.city;
}
if (emailEl) {
  emailEl.textContent = "Email: " + developer.contacts.email;
}

// Задание 14: Статистика в #statistics
const statProjectsEl = document.querySelector("#stat-projects");
const statExperienceEl = document.querySelector("#stat-experience");
if (statProjectsEl) {
  statProjectsEl.textContent = developer.projectCount; // Обновится на 8
}
if (statExperienceEl) {
  statExperienceEl.textContent = developer.monthsLearning; // Обновится на 3
}

// Задание 15: Статус и итоговая проверка
const availabilityEl = document.querySelector("#developer-availability");
if (availabilityEl) {
  if (developer.isAvailable === true) {
    availabilityEl.textContent = "Открыт к новым проектам";
  } else {
    availabilityEl.textContent = "Сейчас не принимаю проекты";
  }
}
// 9.1
// Через JS уже выводятся: имя, профессия, город, email, статус, кол-во проектов и месяцев обучения.
// Статичны: заголовки секций и подписи карточек.

// 9.4 (возвращаем "JavaScript" для дальнейших заданий по условию)
developer.skills[2] = skillss;

// 9.5
const skillsCountEl = document.querySelector("#skills-count");
if (skillsCountEl) {
  skillsCountEl.textContent = developer.skills.length;
}

// 9.6
const newLength = developer.skills.push("React");
console.log("Новая длина:", newLength, "Добавлен:", developer.skills[developer.skills.length - 1]);

// 9.7
const removedSkill = developer.skills.pop();
console.log("Удален навык:", removedSkill);
if (skillsCountEl) {
  skillsCountEl.textContent = developer.skills.length;
}

// 9.8
for (let i = 0; i < developer.skills.length; i++) {
  console.log(i, developer.skills[i]);
}

// 9.9
let idx = 0;
while (idx < developer.skills.length) {
  console.log(developer.skills[idx]);
  idx++;
}

for (const skill of developer.skills) {
  console.log(skill);
}

// 9.10 удален


// 9.11
developer.services = [
  { icon: "◈", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой." },
  { icon: "▦", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера." },
  { icon: "⌘", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript." }
];
console.log(developer.services[0].title);
console.log(developer.services.length);

// 9.14
developer.services.push({
  icon: "⚙",
  title: "Веб-приложения",
  description: "Разработка интерактивных веб-приложений."
});

// 9.13 удален
// 10.1
function sayHello() {
  console.log("Привет, Growing Landing!");
}
sayHello();
sayHello();

// 10.2
function greet(name) {
  console.log("Привет, " + name + "!");
}
greet("Айбек");
greet("Алина");

// 10.3
function calculateTotal(price, quantity) {
  return price * quantity;
}
const total = calculateTotal(500, 3);
console.log(total);

// 10.4
function calculateDiscount(price, percent) {
  return price - (price * percent) / 100;
}
const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice);

// 10.5
function printNumber() {
  console.log(10);
}
function returnNumber() {
  return 10;
}
const a = printNumber();
const b = returnNumber();
console.log(a);
console.log(b);

// 10.6
function getDeveloperInfo() {
  const info = "Разработчик: " + developer.name;
  return info;
}
console.log(getDeveloperInfo());
// console.log(info);

// 10.7
const getProjectCount = function () {
  return developer.projectCount;
};
console.log(getProjectCount());

// 10.8
const getExperience = () => developer.monthsLearning;
console.log(getExperience());

// 10.9
function first() {
  return "JavaScript";
}
const second = function () {
  return "JavaScript";
};
const third = () => "JavaScript";

console.log(first(), second(), third());

// 10.10
function showSkills(skills) {
  for (let i = 0; i < skills.length; i++) {
    console.log(skills[i]);
  }
}
showSkills(developer.skills);

// 10.11
function createSkillTag(skill) {
  const span = document.createElement("span");
  span.classList.add("skill");
  span.textContent = skill;
  return span;
}

// 10.12
function renderSkills(skills) {
  const skillsContainer = document.querySelector("#skills-list");
  if (!skillsContainer) return;

  skillsContainer.replaceChildren();
  for (let i = 0; i < skills.length; i++) {
    const tag = createSkillTag(skills[i]);
    skillsContainer.appendChild(tag);
  }
}

// 10.13
function createServiceCard(service, index) {
  const article = document.createElement("article");
  article.classList.add("service-card");

  const icon = document.createElement("span");
  icon.classList.add("service-icon");
  icon.textContent = service.icon;

  const number = document.createElement("span");
  number.classList.add("card-number");
  number.textContent = String(index + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = service.title;

  const description = document.createElement("p");
  description.textContent = service.description;

  const arrow = document.createElement("span");
  arrow.classList.add("card-arrow");
  arrow.textContent = "↗";

  article.appendChild(icon);
  article.appendChild(number);
  article.appendChild(title);
  article.appendChild(description);
  article.appendChild(arrow);

  return article;
}

// 10.14
function renderServices(services) {
  const servicesContainer = document.querySelector("#services-list");
  if (!servicesContainer) return;

  servicesContainer.replaceChildren();
  for (let i = 0; i < services.length; i++) {
    const card = createServiceCard(services[i], i);
    servicesContainer.appendChild(card);
  }
}

// 10.15
if (developer.services.length === 3) {
  developer.services.push({
    icon: "⚙",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений."
  });
}

renderSkills(developer.skills);
renderServices(developer.services);

developer.services[0].title = "Современные лендинги";
renderServices(developer.services);
// === ЛАБОРАТОРНАЯ РАБОТА №11 ===

// 1. Переключение темы (Задания 02–05)
const themeBtn = document.querySelector(".theme-toggle");
console.log("Кнопка темы:", themeBtn);

if (themeBtn) {
  themeBtn.addEventListener("click", (event) => {
    console.log(event.type, event.target);
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");
    if (isDark) {
      themeBtn.textContent = "☀️";
      themeBtn.setAttribute("aria-label", "Переключить на светлую тему");
      themeBtn.setAttribute("aria-pressed", "true");
    } else {
      themeBtn.textContent = "🌙";
      themeBtn.setAttribute("aria-label", "Переключить на тёмную тему");
      themeBtn.setAttribute("aria-pressed", "false");
    }
  });
}

// 2. FAQ-аккордеон (Задания 06–10)
const faqQuestions = document.querySelectorAll(".faq-question");
console.log("Вопросов в FAQ:", faqQuestions.length);

for (const btn of faqQuestions) {
  console.log(btn.textContent.trim());
}

for (const button of faqQuestions) {
  button.addEventListener("click", () => {
    const currentItem = button.closest(".faq-item");
    const isAlreadyOpen = currentItem.classList.contains("active");

    const allItems = document.querySelectorAll(".faq-item");
    for (const item of allItems) {
      item.classList.remove("active");
      const itemBtn = item.querySelector(".faq-question");
      const itemIcon = item.querySelector(".faq-icon");
      if (itemBtn) itemBtn.setAttribute("aria-expanded", "false");
      if (itemIcon) itemIcon.textContent = "+";
    }

    if (!isAlreadyOpen) {
      currentItem.classList.add("active");
      button.setAttribute("aria-expanded", "true");
      const currentIcon = button.querySelector(".faq-icon");
      if (currentIcon) currentIcon.textContent = "−";
    }
  });
}

// 3. Слайдер отзывов (Задания 11–15)
const reviews = [
  {
    text: "Учебный отзыв: Сайт сверстан очень аккуратно, всё корректно отображается на телефоне и компьютере.",
    author: "Айбек К. (учебный проект)",
    rating: 5
  },
  {
    text: "Учебный отзыв: Понравилась понятная структура лендинга и быстрая работа интерактивных элементов.",
    author: "Алина Т. (учебный проект)",
    rating: 5
  },
  {
    text: "Учебный отзыв: Хорошая работа с цветом и шрифтами, код написан чисто и без лишних библиотек.",
    author: "Тимур М. (учебный проект)",
    rating: 4
  }
];

let currentIndex = 0;
console.log(reviews[currentIndex]);

function renderSlide() {
  const textEl = document.querySelector("#review-text");
  const authorEl = document.querySelector("#review-author");
  const ratingEl = document.querySelector("#review-rating");
  const counterEl = document.querySelector("#slider-counter");

  const review = reviews[currentIndex];

  if (textEl) textEl.textContent = review.text;
  if (authorEl) authorEl.textContent = review.author;
  if (ratingEl) {
    ratingEl.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
  }
  if (counterEl) {
    const currentNum = String(currentIndex + 1).padStart(2, "0");
    const totalNum = String(reviews.length).padStart(2, "0");
    counterEl.textContent = `${currentNum} / ${totalNum}`;
  }
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}

const prevBtn = document.querySelector(".slider-prev");
const nextBtn = document.querySelector(".slider-next");

if (prevBtn) prevBtn.addEventListener("click", prevSlide);
if (nextBtn) nextBtn.addEventListener("click", nextSlide);

renderSlide();

// === ЛАБОРАТОРНАЯ РАБОТА №12 ===

// Задание 01. Массив проектов (12 объектов: 4 landing, 4 shop, 4 app)
// Примечание: React намеренно отсутствует в категории "landing", чтобы можно было проверить Empty State
const projects = [
  {
    id: 1,
    title: "Кофейня «Зерно»",
    description: "Одностраничный промо-сайт спешелти-кофейни с меню и формой бронирования столика.",
    category: "landing",
    technologies: ["HTML", "CSS"],
    rating: 4,
    year: 2024,
    image: "images/project-1.jpg"
  },
  {
    id: 2,
    title: "Фитнес-клуб Pulse",
    description: "Адаптивный лендинг спортивного клуба с расписанием тренировок и калькулятором абонемента.",
    category: "landing",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 5,
    year: 2025,
    image: "images/project-2.jpg"
  },
  {
    id: 3,
    title: "Школа дизайна Pixel",
    description: "Посадочная страница онлайн-курсов по UI/UX-дизайну с программой обучения и отзывами.",
    category: "landing",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2025,
    image: "images/project-3.png"
  },
  {
    id: 4,
    title: "Архитектурное бюро Loft",
    description: "Минималистичный лендинг студии интерьеров с галереей реализованных квартир.",
    category: "landing",
    technologies: ["HTML", "CSS"],
    rating: 3,
    year: 2023,
    image: "images/project-4.jpg"
  },
  {
    id: 5,
    title: "Магазин кроссовок StepUp",
    description: "Каталог спортивной обуви с фильтрацией по размерам и быстрым добавлением в корзину.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 5,
    year: 2025,
    image: "images/project-5.jpg"
  },
  {
    id: 6,
    title: "Эко-лавка «Зелёный дом»",
    description: "Интернет-магазин натуральной косметики и товаров для дома с расчётом доставки.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    rating: 4,
    year: 2026,
    image: "images/project-6.png"
  },
  {
    id: 7,
    title: "Магазин гаджетов TechZone",
    description: "Витрина аксессуаров для смартфонов и ноутбуков со сравнением характеристик.",
    category: "shop",
    technologies: ["HTML", "CSS", "React"],
    rating: 5,
    year: 2026,
    image: "images/project-7.jpg"
  },
  {
    id: 8,
    title: "Книжный магазин «Страница»",
    description: "Онлайн-каталог художественной и технической литературы с подборками редакции.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2024,
    image: "images/project-8.jpg"
  },
  {
    id: 9,
    title: "Трекер задач FocusFlow",
    description: "Веб-приложение для планирования дня по методу Pomodoro с сохранением прогресса.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    rating: 5,
    year: 2026,
    image: "images/project-9.jpg"
  },
  {
    id: 10,
    title: "Погодный виджет SkyCast",
    description: "Интерактивное приложение прогноза погоды на 5 дней с динамической сменой иконок.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2025,
    image: "images/project-10.jpg"
  },
  {
    id: 11,
    title: "Учёт финансов MoneyBox",
    description: "Личный калькулятор доходов и расходов с распределением трат по категориям.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    rating: 5,
    year: 2026,
    image: "images/project-11.jpg"
  },
  {
    id: 12,
    title: "Генератор палитр ColorLab",
    description: "Инструмент для подбора цветовых сочетаний и копирования HEX-кодов в один клик.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 3,
    year: 2024,
    image: "images/project-12.jpg"
  }
];

// Задание 04. Названия проектов (map)
const projectTitles = projects.map((project) => project.title);
console.log("Названия проектов:", projectTitles);

// Задание 05. Проект по ID (find)
const foundProject = projects.find((project) => project.id === 5);
if (foundProject) {
  console.log("Найден проект с ID 5:", foundProject.title);
}

const missingProject = projects.find((project) => project.id === 999);
if (missingProject) {
  console.log("Найден проект:", missingProject.title);
} else {
  console.log("Проект с ID 999 не найден:", missingProject); // undefined
}
// Объяснение: если ID не найден, find() возвращает undefined. Попытка прочитать свойство
// у undefined (например, missingProject.title) вызовет ошибку TypeError: Cannot read properties of undefined.

// Задание 06. Проверка технологии (some + includes)
const hasReactProject = projects.some((project) => project.technologies.includes("React"));
const hasPythonProject = projects.some((project) => project.technologies.includes("Python"));
console.log("Есть ли проекты на React:", hasReactProject);   // true
console.log("Есть ли проекты на Python:", hasPythonProject); // false

// Задание 07. Создание карточки проекта (без innerHTML)
function createProjectCard(project) {
  const article = document.createElement("article");
  article.classList.add("project-card");

  const img = document.createElement("img");
  img.classList.add("project-img");
  img.src = project.image;
  img.alt = project.title;

  const body = document.createElement("div");
  body.classList.add("project-body");

  const title = document.createElement("h3");
  title.classList.add("project-title");
  title.textContent = project.title;

  const desc = document.createElement("p");
  desc.classList.add("project-desc");
  desc.textContent = project.description;

  const tagsContainer = document.createElement("div");
  tagsContainer.classList.add("project-tags");

  project.technologies.forEach((tech) => {
    const tag = document.createElement("span");
    tag.classList.add("project-tag");
    tag.textContent = tech;
    tagsContainer.appendChild(tag);
  });

  const meta = document.createElement("div");
  meta.classList.add("project-meta");

  const rating = document.createElement("span");
  rating.classList.add("project-rating");
  rating.textContent = "★ " + project.rating + " / 5";

  const year = document.createElement("span");
  year.classList.add("project-year");
  year.textContent = project.year + " г.";

  meta.appendChild(rating);
  meta.appendChild(year);

  body.appendChild(title);
  body.appendChild(desc);
  body.appendChild(tagsContainer);
  body.appendChild(meta);

  article.appendChild(img);
  article.appendChild(body);

  return article;
}

// Задание 08. Динамический вывод карточек
function renderProjects(items, currentLimit = 4) {
  const container = document.querySelector("#projects-list");
  if (!container) return;

  container.textContent = "";
  const visibleItems = items.slice(0, currentLimit);

  visibleItems.forEach((project) => {
    const card = createProjectCard(project);
    container.appendChild(card);
  });
}

// Задание 09. Фильтрация по категории
function filterProjects(items, category = "all") {
  if (category === "all") {
    return items;
  }
  return items.filter((project) => project.category === category);
}

// Задание 10. Фильтрация по технологии
function filterByTechnology(items, technology = "all") {
  if (technology === "all") {
    return items;
  }
  return items.filter((project) => project.technologies.includes(technology));
}

// Задание 11. Сортировка (через поверхностную копию Spread)
function sortProjects(items, sortBy = "default") {
  const copy = [...items];

  if (sortBy === "title-asc") {
    copy.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortBy === "title-desc") {
    copy.sort((a, b) => b.title.localeCompare(a.title));
  } else if (sortBy === "rating-desc") {
    copy.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "year-desc") {
    copy.sort((a, b) => b.year - a.year);
  }

  return copy;
}

// Задание 15. Единое состояние приложения
let currentCategory = "all";
let currentTechnology = "all";
let currentSort = "default";
let limit = 4; // Задание 13

// Задание 12. Счётчик
function updateCounter(foundCount) {
  const countEl = document.querySelector("#count");
  if (!countEl) return;

  const shownCount = Math.min(foundCount, limit);
  countEl.textContent = `Найдено ${foundCount} из ${projects.length} проектов. Показано ${shownCount}`;
}

// Задание 14. Empty State и видимость кнопки «Показать ещё»
function updateEmptyState(filteredItems) {
  const emptyEl = document.querySelector("#empty-state");
  const showMoreBtn = document.querySelector("#show-more");

  if (emptyEl) {
    emptyEl.classList.toggle("hidden", filteredItems.length > 0);
  }

  if (showMoreBtn) {
    showMoreBtn.classList.toggle("hidden", limit >= filteredItems.length);
  }
}

// Задание 15. Единое обновление интерфейса
function updateProjects() {
  const byCategory = filterProjects(projects, currentCategory);
  const byTech = filterByTechnology(byCategory, currentTechnology);
  const sorted = sortProjects(byTech, currentSort);

  renderProjects(sorted, limit);
  updateCounter(sorted.length);
  updateEmptyState(sorted);
}

// Задание 13. Показать ещё
function showMore() {
  limit += 4;
  updateProjects();
}

// Подключение обработчиков событий
const categoryButtons = document.querySelectorAll(".category");
categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    currentCategory = btn.dataset.category;
    limit = 4;
    updateProjects();
    
  });
});

const techSelect = document.querySelector("#tech");
if (techSelect) {
  techSelect.addEventListener("change", () => {
    currentTechnology = techSelect.value;
    limit = 4;
    updateProjects();
  });
}

const sortSelect = document.querySelector("#sort");
if (sortSelect) {
  sortSelect.addEventListener("change", () => {
    currentSort = sortSelect.value;
    limit = 4;
    updateProjects();
  });
}

const showMoreBtn = document.querySelector("#show-more");

if (showMoreBtn) {
  showMoreBtn.addEventListener("click", showMore);
}

// Начальный вызов после подключения событий
updateProjects();
// === ЛАБОРАТОРНАЯ РАБОТА №13 ===

// 1. Обновляем карточки услуг (добавляем кнопку «Заказать» и перерисовываем)
const serviceKeys = ["landing", "adaptive", "interactive", "webapp"];

createServiceCard = function (service, index) {
  const article = document.createElement("article");
  article.classList.add("service-card");

  const icon = document.createElement("span");
  icon.classList.add("service-icon");
  icon.textContent = service.icon;

  const number = document.createElement("span");
  number.classList.add("card-number");
  number.textContent = String(index + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = service.title;

  const description = document.createElement("p");
  description.textContent = service.description;

  const orderBtn = document.createElement("button");
  orderBtn.type = "button";
  orderBtn.classList.add("order-service-btn");
  orderBtn.textContent = "Заказать";
  orderBtn.dataset.service = serviceKeys[index] || "";

  const arrow = document.createElement("span");
  arrow.classList.add("card-arrow");
  arrow.textContent = "↗";

  article.appendChild(icon);
  article.appendChild(number);
  article.appendChild(title);
  article.appendChild(description);
  article.appendChild(orderBtn);
  article.appendChild(arrow);

  return article;
};

renderServices(developer.services);

// 2. Состояние поиска и функции поиска (Задания 02–05)
let query = "";

function searchProjects(items, searchQuery = "") {
  const normalized = searchQuery.trim().toLowerCase();
  if (!normalized) {
    return items;
  }

  return items.filter(
    (project) =>
      project.title.toLowerCase().includes(normalized) ||
      project.description.toLowerCase().includes(normalized) ||
      project.technologies.some((tech) => tech.toLowerCase().includes(normalized))
  );
}

updateProjects = function () {
  const searched = searchProjects(projects, query);
  const byCategory = filterProjects(searched, currentCategory);
  const byTech = filterByTechnology(byCategory, currentTechnology);
  const sorted = sortProjects(byTech, currentSort);

  renderProjects(sorted, limit);
  updateCounter(sorted.length);
  updateEmptyState(sorted);
};

const searchInput = document.querySelector("#project-search");
const clearSearchBtn = document.querySelector("#clear-search");

if (searchInput) {
  searchInput.addEventListener("input", () => {
    query = searchInput.value;
    limit = 4;
    updateProjects();
  });
}

if (clearSearchBtn && searchInput) {
  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    query = "";
    limit = 4;
    updateProjects();
  });
}

// 3. Форма обратной связи, валидация и маска телефона (Задания 07–14)
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const serviceSelect = document.querySelector("#service");
const messageInput = document.querySelector("#message");
const agreementInput = document.querySelector("#agreement");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const serviceError = document.querySelector("#service-error");
const messageError = document.querySelector("#message-error");
const agreementError = document.querySelector("#agreement-error");

const messageCounter = document.querySelector("#message-counter");
const formStatus = document.querySelector("#form-status");

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

function showResult(input, errorEl, message) {
  if (!input || !errorEl) return false;
  errorEl.textContent = message;
  input.classList.toggle("invalid", message !== "");
  input.classList.toggle("valid", message === "");
  input.setAttribute("aria-invalid", String(message !== ""));
  return message === "";
}

function validateName() {
  const value = nameInput.value.trim();
  let error = "";

  if (!value) {
    error = "Введите имя.";
  } else if (value.length < 2 || value.length > 50) {
    error = "Имя должно содержать от 2 до 50 символов.";
  } else if (!nameRe.test(value)) {
    error = "Допустимы только буквы, пробел или дефис.";
  }

  return showResult(nameInput, nameError, error);
}

function validateEmail() {
  const valid = emailRe.test(emailInput.value.trim());
  return showResult(emailInput, emailError, valid ? "" : "Введите корректный email.");
}

function validatePhone() {
  const cleaned = phoneInput.value.trim().replace(/[\s()-]/g, "");
  const valid = phoneRe.test(cleaned);
  return showResult(
    phoneInput,
    phoneError,
    valid ? "" : "Введите номер в формате +996 (XXX) XXX-XXX."
  );
}

function formatKyrgyzPhone(rawValue, isDeleting = false) {
  let digits = rawValue.replace(/\D/g, "");

  if (digits.startsWith("996")) {
    digits = digits.slice(3);
  } else if (digits.startsWith("0") && digits.length > 9) {
    digits = digits.slice(1);
  }

  digits = digits.slice(0, 9);

  if (!digits) {
    return "";
  }

  let result = `+996 (${digits.slice(0, 3)}`;
  if (digits.length > 3 || (!isDeleting && digits.length === 3)) {
    result += ") ";
  }
  if (digits.length > 3) {
    result += digits.slice(3, 6);
  }
  if (digits.length > 6 || (!isDeleting && digits.length === 6)) {
    result += "-";
  }
  if (digits.length > 6) {
    result += digits.slice(6, 9);
  }

  return result;
}

if (phoneInput) {
  phoneInput.addEventListener("input", (event) => {
    const isDeleting = event.inputType && event.inputType.startsWith("deleteContent");
    phoneInput.value = formatKyrgyzPhone(phoneInput.value, isDeleting);
  });
}

function validateService() {
  const valid = serviceSelect.value !== "";
  return showResult(serviceSelect, serviceError, valid ? "" : "Выберите услугу из списка.");
}

function validateMessage() {
  const value = messageInput.value.trim();
  let error = "";

  if (value.length < 10) {
    error = "Сообщение должно содержать минимум 10 символов.";
  } else if (value.length > 500) {
    error = "Сообщение не должно превышать 500 символов.";
  }

  return showResult(messageInput, messageError, error);
}

function validateAgreement() {
  const valid = agreementInput.checked;
  return showResult(
    agreementInput,
    agreementError,
    valid ? "" : "Необходимо подтвердить согласие."
  );
}

if (messageInput && messageCounter) {
  messageInput.addEventListener("input", () => {
    messageCounter.textContent = `${messageInput.value.length} / 500`;
  });
}

function clearValidationStyles() {
  const fields = [nameInput, emailInput, phoneInput, serviceSelect, messageInput, agreementInput];
  const errors = [nameError, emailError, phoneError, serviceError, messageError, agreementError];

  fields.forEach((field) => {
    if (!field) return;
    field.classList.remove("valid", "invalid");
    field.removeAttribute("aria-invalid");
  });

  errors.forEach((err) => {
    if (err) err.textContent = "";
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (formStatus) formStatus.textContent = "";

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isServiceValid = validateService();
    const isMessageValid = validateMessage();
    const isAgreementValid = validateAgreement();

    if (!(isNameValid && isEmailValid && isPhoneValid && isServiceValid && isMessageValid && isAgreementValid)) {
      return;
    }

    const formData = new FormData(contactForm);
    const dataObj = Object.fromEntries(formData);
    console.log("Данные формы:", dataObj);

    if (formStatus) {
      formStatus.textContent = `Спасибо, ${dataObj.name.trim()}! Заявка успешно обработана (учебная отправка).`;
    }

    contactForm.reset();
    clearValidationStyles();
    if (messageCounter) {
      messageCounter.textContent = "0 / 500";
    }
  });
}

const servicesContainer = document.querySelector("#services-list");
if (servicesContainer && serviceSelect && contactForm) {
  servicesContainer.addEventListener("click", (event) => {
    const orderBtn = event.target.closest(".order-service-btn");
    if (!orderBtn) return;

    const selectedService = orderBtn.dataset.service;
    if (selectedService) {
      serviceSelect.value = selectedService;
      validateService();
    }

    contactForm.scrollIntoView({ behavior: "smooth" });
    if (nameInput) {
      nameInput.focus();
    }
  });
}
