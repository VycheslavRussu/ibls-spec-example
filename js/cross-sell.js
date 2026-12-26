const CrossSell = (() => {
  const isParent = new URLSearchParams(location.search).get("role") === "parent";
  const offers = [
    {
      subject: "Математика", topic: "алгебре и геометрии", symbol: "ƒ(x)", price: 15340, lessons: 5,
      headline: "Поможем разобраться в сложных темах по", headlineSubject: "Математике",
      description: "На дополнительных занятиях IBLS+ преподаватель объяснит тему и разберёт задачи вместе с группой. Алекс сможет задать вопросы, если что-то осталось непонятным.",
      detail: "На занятиях по математике преподаватель разберёт сложные темы вместе с группой. Алекс сможет попрактиковаться и задать вопросы по ходу урока",
      practice: "Понять ход решения", practiceText: "Преподаватель разберёт задачу по шагам и объяснит, как получается ответ.",
    },
    {
      subject: "Физика", topic: "физике", symbol: "F = ma", price: 7848, lessons: 2,
      headline: "Разберём непонятное на занятиях по", headlineSubject: "Физике",
      description: "На занятиях IBLS+ преподаватель объяснит, как применять теорию в задачах. Алекс сможет потренироваться вместе с группой и задать вопросы по теме.",
      detail: "На занятиях по физике преподаватель разберёт сложные темы вместе с группой. Алекс сможет попрактиковаться и задать вопросы по ходу урока",
      practice: "Разобраться, как применять формулы", practiceText: "Преподаватель объяснит, как связать условие задачи с изученной темой и выбрать формулу.",
    },
    {
      subject: "Информатика", topic: "информатике", symbol: "{ }", price: 7848, lessons: 2,
      headline: "Объясним тему и потренируемся на задачах по", headlineSubject: "Информатике",
      description: "На дополнительных занятиях IBLS+ Алекс сможет разобрать тему с преподавателем и закрепить её на задачах. Если решение непонятно, можно задать вопрос на занятии.",
      detail: "На занятиях по информатике преподаватель разберёт сложные темы вместе с группой. Алекс сможет попрактиковаться и задать вопросы по ходу урока",
      practice: "Разобраться в решении задачи", practiceText: "Преподаватель объяснит ход решения и поможет связать его с изученной темой.",
    },
  ];
  const mobileLayout = window.matchMedia("(max-width: 991px)");
  mobileLayout.addEventListener("change", positionBanner);
  let currentIndex = 0;
  let returnFocus;

  function money(value) {
    return value.toLocaleString("ru-RU") + " ₽";
  }

  function mount() {
    if (!isParent) return;
    document.querySelector(".profile-name").textContent = "Родитель Алекса";
    document.querySelector(".profile-grade").textContent = "Алекс · 9 класс · заочное обучение";
    const main = document.querySelector(".home-main");
    if (!main) return;
    const section = document.createElement("section");
    section.className = "cross-sell";
    section.setAttribute("aria-label", "Дополнительные занятия для Алекса");
    section.setAttribute("aria-roledescription", "карусель");
    main.prepend(section);
    positionBanner();
    renderOffer();
  }

  function positionBanner() {
    const banner = document.querySelector(".cross-sell");
    if (!banner) return;
    const container = document.querySelector(mobileLayout.matches ? ".home-layout" : ".home-main");
    container.prepend(banner);
  }

  function renderOffer() {
    const offer = offers[currentIndex];
    const section = document.querySelector(".cross-sell");
    section.innerHTML = `
      <div class="cross-sell-body" aria-live="polite" aria-atomic="true">
        <div>
          <h2>${offer.headline} <span class="cross-sell-heading-subject">${offer.headlineSubject}</span></h2>
          <p class="cross-sell-description">${offer.description}</p>
          <button class="btn btn-primary" type="button" data-offer-open>Посмотреть занятия <span aria-hidden="true">↗</span></button>
          <span class="cross-sell-price">${money(offer.price)} / месяц</span>
        </div>
        <div class="cross-sell-art" aria-hidden="true"><span class="cross-sell-orbit"></span><span class="cross-sell-formula">${offer.symbol}</span><span class="cross-sell-spark">✦</span><span class="cross-sell-art-note">Разбираем<br>вместе</span></div>
      </div>
      <div class="cross-sell-bottom"><span>Занятия по ${offer.headlineSubject.toLocaleLowerCase("ru-RU")} онлайн · В группе · С преподавателем</span><div class="cross-sell-navigation"><button type="button" data-offer-prev aria-label="Предыдущий предмет">←</button><span>${currentIndex + 1} / ${offers.length}</span><button type="button" data-offer-next aria-label="Следующий предмет">→</button></div></div>`;
    section.querySelector("[data-offer-open]").addEventListener("click", openOffer);
    section.querySelector("[data-offer-prev]").addEventListener("click", previousOffer);
    section.querySelector("[data-offer-next]").addEventListener("click", nextOffer);
  }

  function changeOffer(direction, selector) {
    currentIndex = (currentIndex + direction + offers.length) % offers.length;
    renderOffer();
    document.querySelector(selector).focus();
  }

  function previousOffer() { changeOffer(-1, "[data-offer-prev]"); }
  function nextOffer() { changeOffer(1, "[data-offer-next]"); }

  function openOffer() {
    const offer = offers[currentIndex];
    returnFocus = document.activeElement;
    const dialog = document.createElement("dialog");
    dialog.className = "offer-dialog";
    dialog.setAttribute("aria-labelledby", "offer-title");
    dialog.innerHTML = `
      <button class="offer-close" type="button" aria-label="Закрыть окно">×</button>
      <h2 id="offer-title">${offer.subject} с преподавателем IBLS+</h2>
      <p class="offer-intro">${offer.detail}</p>
      <div class="offer-benefits">
        <div><h3>${offer.practice}</h3><p>${offer.practiceText}</p></div>
        <div><h3>Задать вопросы преподавателю</h3><p>Алекс сможет уточнить то, что осталось непонятным при разборе темы или задачи.</p></div>
      </div>
      <form class="offer-form">
        <fieldset><legend>Выберите период занятий · ${offer.lessons} ${offer.lessons === 5 ? "занятий" : "занятия"} в неделю</legend>
          <label class="offer-package"><input type="radio" name="package" value="1" checked><span><strong>На месяц, ${offer.lessons * 4} занятий</strong><small>Оплата за один месяц</small></span><strong>${money(offer.price)}</strong></label>
          <label class="offer-package"><input type="radio" name="package" value="3"><span><strong>На три месяца, ${offer.lessons * 4 * 3} занятий</strong><small>Оплата сразу за три месяца</small></span><strong>${money(offer.price * 3)}</strong></label>
        </fieldset>
        <div class="offer-checkout"><div><span>К оплате за выбранный период</span><strong id="offer-total" aria-live="polite">${money(offer.price)}</strong></div><button class="btn btn-primary" type="submit">Перейти в корзину →</button></div>
        <p class="offer-footnote">После покупки занятия появятся в личном кабинете Алекса, он сможет выбрать группу и время занятий</p>
      </form>`;
    document.body.append(dialog);
    document.body.classList.add("offer-is-open");
    dialog.querySelector(".offer-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", function (event) {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
    dialog.addEventListener("close", function () {
      document.body.classList.remove("offer-is-open");
      dialog.remove();
      if (returnFocus.isConnected) returnFocus.focus();
    });
    dialog.querySelector("form").addEventListener("change", function (event) {
      dialog.querySelector("#offer-total").textContent = money(offer.price * Number(event.target.value));
    });
    dialog.querySelector("form").addEventListener("submit", function (event) {
      event.preventDefault();
      const months = Number(new FormData(event.currentTarget).get("package"));
      try {
        sessionStorage.setItem("ibls-cart", JSON.stringify({ offerIndex: currentIndex, months }));
      } catch {
        // The URL also keeps the selection when browser storage is unavailable.
      }
      dialog.close();
      location.hash = "/cart?subject=" + currentIndex + "&months=" + months;
    });
    dialog.showModal();
  }

  function getCartItem() {
    const parameters = new URLSearchParams(location.hash.split("?")[1] || "");
    let selection;
    if (parameters.has("subject")) {
      selection = { offerIndex: Number(parameters.get("subject")), months: Number(parameters.get("months")) };
    } else {
      try {
        selection = JSON.parse(sessionStorage.getItem("ibls-cart"));
      } catch {
        return null;
      }
    }
    if (!selection || !Number.isInteger(selection.offerIndex)) return null;
    const offer = offers[selection.offerIndex];
    if (!offer || ![1, 3].includes(selection.months)) return null;
    return { ...offer, months: selection.months };
  }

  return { mount, getCartItem };
})();
