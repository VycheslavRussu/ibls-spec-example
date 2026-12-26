const app = document.getElementById("app");
const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menu-toggle");

function progressBar(subject) {
  const width = Math.round((subject.done / subject.total) * 100);
  return (
    '<div class="progress" style="background:' +
    subject.color +
    '29"><span style="width:' +
    width +
    "%;background:" +
    subject.color +
    '"></span></div>'
  );
}

function subjectsListHtml() {
  return SUBJECTS.map(function (subject) {
    return (
      '<div class="subject-item"><span class="subject-name">' +
      subject.name +
      "</span>" +
      (subject.gradeNote
        ? '<span class="subject-note">' + subject.gradeNote + "</span>"
        : "") +
      progressBar(subject) +
      "</div>"
    );
  }).join("");
}

function eventsHtml(filter) {
  return TODAY_EVENTS.filter(function (event) {
    return filter === "all" || event.type === filter;
  })
    .map(function (event) {
      return (
        '<article class="event-item"><strong>' +
        event.title +
        '</strong><div class="event-meta">' +
        event.time +
        "</div><p>" +
        event.note +
        "</p></article>"
      );
    })
    .join("");
}

function renderHome() {
  app.innerHTML =
    '<div class="home-layout">' +
    '<div class="home-tabs" role="tablist">' +
    '<button class="is-active" type="button" data-home-tab="subjects">Предметы</button>' +
    '<button type="button" data-home-tab="calendar">Календарь</button>' +
    '<button type="button" data-home-tab="events">Ближайшие события</button>' +
    '<button type="button" data-home-tab="diary">Дневник</button>' +
    "</div>" +
    '<section class="subject-list home-pane is-active" data-home-pane="subjects">' +
    subjectsListHtml() +
    "</section>" +
    '<section class="home-main">' +
    '<div class="home-pane is-active" data-home-pane="diary"><h2 class="section-title">Дневник</h2><div class="card"><div class="week-switch"><button type="button" aria-label="Предыдущая неделя">&lt;</button><strong>21 декабря — 25 декабря</strong><button type="button" aria-label="Следующая неделя">&gt;</button></div><p class="empty">Нет данных по дневнику на эту неделю</p></div></div>' +
    '<div class="home-pane is-active" data-home-pane="events"><h2 class="section-title">Ближайшие события</h2><div class="filters"><select class="select" id="event-filter" aria-label="Фильтр событий"><option value="all">Все</option><option value="online">Онлайн</option><option value="topic">Тема</option><option value="control">Контрольная</option></select></div><div class="card"><h3>Сегодня</h3><div class="event-day"><div><div>Пятница</div><div>25 декабря</div><div class="muted">ОНЛАЙН</div></div><div id="today-events">' +
    eventsHtml("all") +
    "</div></div></div></div>" +
    '<div class="home-bottom"><div class="home-pane is-active" data-home-pane="calendar"><h2 class="section-title">Календарь</h2><div class="card"><strong>Декабрь 2026</strong><div class="calendar-mini" style="margin-top:12px"><span>П</span><span>В</span><span>С</span><span>Ч</span><span>П</span><span>С</span><span>В</span><span>30</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span><span>10</span><span>11</span><span>12</span><span>13</span><span>14</span><span>15</span><span>16</span><span>17</span><span>18</span><span>19</span><span>20</span><span>21</span><span>22</span><span>23</span><span>24</span><span class="is-today">25</span><span>26</span><span>27</span><span>28</span><span>29</span><span>30</span><span>31</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span><span>10</span></div><div class="calendar-legend"><span><i class="legend-dot lesson"></i>Онлайн-урок</span><span><i class="legend-dot goal"></i>Цель</span></div></div></div>' +
    "</div>" +
    "</section></div>";

  bindHomeEvents();
  CrossSell.mount();
}

function bindHomeEvents() {
  const tabs = document.querySelectorAll("[data-home-tab]");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const pane = tab.getAttribute("data-home-tab");
      tabs.forEach(function (item) {
        item.classList.toggle("is-active", item === tab);
      });
      document.querySelectorAll("[data-home-pane]").forEach(function (block) {
        block.classList.toggle("is-active", block.getAttribute("data-home-pane") === pane);
      });
      const homeMain = document.querySelector(".home-main");
      if (homeMain) homeMain.classList.toggle("is-active", pane !== "subjects");
    });
  });

  const filter = document.getElementById("event-filter");
  if (filter) {
    filter.addEventListener("change", function () {
      document.getElementById("today-events").innerHTML = eventsHtml(filter.value);
    });
  }


}

function renderCart() {
  const item = CrossSell.getCartItem();
  const backLink = '<a class="btn btn-primary" href="#/">Перейти обратно</a>';
  if (!item) {
    app.innerHTML = `<section class="cart-page"><h1 class="page-title" tabindex="-1">Корзина</h1>
      <div class="card cart-empty"><span class="cart-empty-symbol" aria-hidden="true">＋</span>
      <h2>Пока нет выбранных занятий</h2><p>Вернитесь на главную и выберите занятия для Алекса.</p>${backLink}</div></section>`;
    app.querySelector("h1").focus();
    return;
  }

  const total = (item.price * item.months).toLocaleString("ru-RU") + " ₽";
  const monthlyPrice = item.price.toLocaleString("ru-RU") + " ₽";
  const period = item.months === 1 ? "1 месяц" : "3 месяца";
  app.innerHTML = `<section class="cart-page" aria-labelledby="cart-title">
    <a class="cart-back" href="#/">← На главную</a>
    <div class="cart-heading"><h1 class="page-title" id="cart-title" tabindex="-1">Корзина</h1><span class="cart-count">1 курс</span></div>
    <div class="cart-layout">
      <div>
        <article class="card cart-course">
          <div class="cart-course-top"><span class="cart-brand">IBLS+</span><span class="cart-format">Онлайн · В группе</span></div>
          <div class="cart-course-main"><div class="cart-course-symbol" aria-hidden="true">${item.symbol}</div>
            <div><h2>${item.subject}</h2><p>Дополнительные занятия с преподавателем</p><span class="cart-student">Алекс · 9 класс</span></div>
          </div>
          <dl class="cart-details"><div><dt>Период занятий</dt><dd>${period}</dd></div>
            <div><dt>В выбранном пакете</dt><dd>${item.lessons * 4 * item.months} занятий</dd></div>
            <div><dt>В неделю</dt><dd>${item.lessons} ${item.lessons === 5 ? "занятий" : "занятия"}</dd></div></dl>
        </article>
        <div class="cart-next"><span class="cart-next-icon" aria-hidden="true">✓</span><p>После покупки занятия появятся в личном кабинете Алекса, он сможет выбрать группу и время занятий</p></div>
      </div>
      <aside class="card cart-summary" aria-labelledby="cart-summary-title">
        <h2 id="cart-summary-title">Ваш выбор</h2>
        <dl><div><dt>Стоимость за месяц</dt><dd>${monthlyPrice}</dd></div><div><dt>Период</dt><dd>${period}</dd></div></dl>
        <div class="cart-total"><span>Итого</span><strong>${total}</strong><small>За весь выбранный период</small></div>
        ${backLink}
      </aside>
    </div>
  </section>`;
  app.querySelector("h1").focus();
}

function render() {
  const isCart = location.hash.split("?")[0] === "#/cart";
  sidebar.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  document.querySelector('[data-nav="home"]').classList.toggle("is-active", !isCart);

  if (isCart) renderCart();
  else renderHome();

  document.title = (isCart ? "Корзина" : "Главная") + " | IBLS";
}

menuToggle.addEventListener("click", function () {
  const isOpen = sidebar.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

window.addEventListener("hashchange", render);
render();
