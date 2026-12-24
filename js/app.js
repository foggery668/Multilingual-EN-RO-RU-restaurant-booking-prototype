/* All You Can Eat Tiraspol: vanilla JS prototype */
const T = {
  en: {
    nav: ["How It Works", "Live Buffet Menu", "Book a Table"],
    h1: "Unlimited Culinary Experience in the Heart of Tiraspol",
    sub: "Grill, Moldovan classics, fresh salads and desserts. Come hungry, stay two hours.",
    widget: "Instant Table Reservation", date: "Date", shift: "Choose a shift",
    lunch: "Lunch Buffet", dinner: "Dinner Buffet", perAdult: "MDL/adult", closed: "Kitchen reset", tip: "Kitchen reset between shifts",
    adults: "Adults", kids: "Children (under 10, 50% off)", drinks: "Unlimited soft drinks & wine (+90 MDL per guest)",
    groupQ: "Planning a celebration for 10+ guests?", groupBtn: "Request a group package", groupNote: "Instant booking supports up to 10 guests.",
    calc: "Price breakdown", adSub: "Adults", kidSub: "Children (50% off)", drinkSub: "Drinks package", total: "Total",
    name: "Full name", phone: "Phone number", phoneHint: "Format: +373 XX XXX XXX (e.g. +373 69 123 456)",
    errName: "Please enter your name so we can hold the table.", errPhone: "Phone number must look like +373 XX XXX XXX, for example +373 69 123 456.",
    confirm: "Confirm reservation", errGuests: "Add at least one adult to book.",
    howT: "How it works", steps: [["Choose your shift", "Lunch from 12:00 or dinner from 17:00. Pick what suits your day."], ["2-hour dining limit", "Each table is yours for 120 minutes per visit, so everyone gets a seat."], ["Zero food waste", "Eat as much as you like. A small surcharge applies only to untouched full plates."]],
    menuT: "Live buffet menu", legend: "Dietary legend:", cats: ["All", "Grill Station", "Moldovan Classics", "Fresh Salads", "Desserts"],
    diets: ["Vegetarian", "Gluten-Free", "Nut-Free"], none: "No dishes match these filters. Clear a filter to see more.", clear: "Clear filters",
    booked: "Reservation confirmed", id: "Booking ID", status: "Status", confirmed: "Confirmed", cancelled: "Cancelled",
    cal: "Add to calendar", calToast: "Added to your calendar.", mod: "Modify booking", cancel: "Cancel reservation", newB: "Make a new reservation",
    cancelQ: "Cancel this reservation?", cancelTxt: "Your table will be released. This cannot be undone.", keep: "Keep booking", yesCancel: "Yes, cancel",
    modT: "Modify booking", save: "Save changes", saved: "Booking updated.", cancelledToast: "Reservation cancelled.", maxNote: "Up to 10 guests per instant booking.",
    gT: "Group / event package request", gType: "Event type", gTypes: ["Birthday", "Corporate", "Wedding party", "Other"], gGuests: "Number of guests", gSend: "Send request", gSent: "Request sent. We will call you within one business day.",
    guests: "guests", footer: "Open daily 12:00 to 22:00. Strada Stefan cel Mare, Tiraspol.", day: "Date",
  },
  ro: {
    nav: ["Cum funcționează", "Meniu Bufet Live", "Rezervă o masă"],
      h1: "Experiență culinară nelimitată în inima Tiraspol",
    sub: "Grătar, clasice moldovenești, salate proaspete și deserturi. Vino flămând, rămâi două ore.",
    widget: "Rezervare instantanee de masă", date: "Data", shift: "Alege tura",
    lunch: "Bufet de prânz", dinner: "Bufet de cină", perAdult: "MDL/adult", closed: "Pauză bucătărie", tip: "Bucătăria se resetează între ture",
    adults: "Adulți", kids: "Copii (sub 10 ani, -50%)", drinks: "Băuturi răcoritoare și vin nelimitat (+90 MDL/persoană)",
    groupQ: "Plănuiești o sărbătoare pentru peste 10 persoane?", groupBtn: "Solicită pachet de grup", groupNote: "Rezervarea instantanee acceptă până la 10 persoane.",
    calc: "Detalii preț", adSub: "Adulți", kidSub: "Copii (-50%)", drinkSub: "Pachet băuturi", total: "Total",
    name: "Nume complet", phone: "Număr de telefon", phoneHint: "Format: +373 XX XXX XXX (ex. +373 69 123 456)",
    errName: "Introdu numele pentru a putea reține masa.", errPhone: "Numărul trebuie să arate ca +373 XX XXX XXX, de exemplu +373 69 123 456.",
    confirm: "Confirmă rezervarea", errGuests: "Adaugă cel puțin un adult.",
    howT: "Cum funcționează", steps: [["Alege tura", "Prânz de la 12:00 sau cină de la 17:00."], ["Limită de 2 ore", "Masa este a ta timp de 120 de minute, ca toți să aibă loc."], ["Zero risipă", "Mănâncă cât vrei. Taxă mică doar pentru farfuriile pline neatinse."]],
    menuT: "Meniu bufet live", legend: "Legendă dietetică:", cats: ["Toate", "Stație grătar", "Clasice moldovenești", "Salate proaspete", "Deserturi"],
    diets: ["Vegetarian", "Fără gluten", "Fără nuci"], none: "Niciun preparat nu se potrivește. Șterge un filtru.", clear: "Șterge filtrele",
    booked: "Rezervare confirmată", id: "ID rezervare", status: "Stare", confirmed: "Confirmată", cancelled: "Anulată",
    cal: "Adaugă în calendar", calToast: "Adăugat în calendar.", mod: "Modifică rezervarea", cancel: "Anulează rezervarea", newB: "Rezervare nouă",
    cancelQ: "Anulezi această rezervare?", cancelTxt: "Masa va fi eliberată. Acțiunea nu poate fi anulată.", keep: "Păstrează", yesCancel: "Da, anulează",
    modT: "Modifică rezervarea", save: "Salvează", saved: "Rezervare actualizată.", cancelledToast: "Rezervare anulată.", maxNote: "Maximum 10 persoane la rezervarea instantanee.",
    gT: "Cerere pachet grup / eveniment", gType: "Tip eveniment", gTypes: ["Zi de naștere", "Corporate", "Nuntă", "Altele"], gGuests: "Număr de persoane", gSend: "Trimite cererea", gSent: "Cerere trimisă. Te sunăm în maximum o zi lucrătoare.",
      guests: "persoane", footer: "Deschis zilnic 12:00 – 22:00. Strada Ștefan cel Mare, Tiraspol.", day: "Data",
  },
  ru: {
    nav: ["Как это работает", "Меню шведского стола", "Забронировать стол"],
    h1: "Безграничный кулинарный опыт в сердце Тирасполя",
    sub: "Гриль, молдавская классика, свежие салаты и десерты. Приходите голодными, оставайтесь на два часа.",
    widget: "Мгновенное бронирование стола", date: "Дата", shift: "Выберите смену",
    lunch: "Обеденный буфет", dinner: "Ужин-буфет", perAdult: "MDL/взрослый", closed: "Перерыв кухни", tip: "Кухня готовится между сменами",
    adults: "Взрослые", kids: "Дети (до 10 лет, скидка 50%)", drinks: "Безлимит напитков и вина (+90 MDL с гостя)",
    groupQ: "Планируете праздник для 10+ гостей?", groupBtn: "Запросить групповой пакет", groupNote: "Мгновенная бронь доступна до 10 гостей.",
    calc: "Расчёт стоимости", adSub: "Взрослые", kidSub: "Дети (скидка 50%)", drinkSub: "Пакет напитков", total: "Итого",
    name: "Полное имя", phone: "Номер телефона", phoneHint: "Формат: +373 XX XXX XXX (напр. +373 69 123 456)",
    errName: "Введите имя, чтобы мы закрепили стол.", errPhone: "Номер должен выглядеть как +373 XX XXX XXX, например +373 69 123 456.",
    confirm: "Подтвердить бронь", errGuests: "Добавьте хотя бы одного взрослого.",
    howT: "Как это работает", steps: [["Выберите смену", "Обед с 12:00 или ужин с 17:00."], ["Лимит 2 часа", "Стол ваш на 120 минут, чтобы место нашлось каждому."], ["Без потерь еды", "Ешьте сколько хотите. Небольшой сбор только за нетронутые полные тарелки."]],
    menuT: "Меню шведского стола", legend: "Диетические отметки:", cats: ["Все", "Станция гриль", "Молдавская классика", "Свежие салаты", "Десерты"],
    diets: ["Вегетарианское", "Без глютена", "Без орехов"], none: "Блюд по этим фильтрам нет. Сбросьте фильтр.", clear: "Сбросить фильтры",
    booked: "Бронь подтверждена", id: "Номер брони", status: "Статус", confirmed: "Подтверждена", cancelled: "Отменена",
    cal: "Добавить в календарь", calToast: "Добавлено в календарь.", mod: "Изменить бронь", cancel: "Отменить бронь", newB: "Новая бронь",
    cancelQ: "Отменить эту бронь?", cancelTxt: "Стол будет освобождён. Действие нельзя отменить.", keep: "Оставить", yesCancel: "Да, отменить",
    modT: "Изменить бронь", save: "Сохранить", saved: "Бронь обновлена.", cancelledToast: "Бронь отменена.", maxNote: "До 10 гостей при мгновенной брони.",
    gT: "Запрос группового / event-пакета", gType: "Тип события", gTypes: ["День рождения", "Корпоратив", "Свадьба", "Другое"], gGuests: "Количество гостей", gSend: "Отправить запрос", gSent: "Запрос отправлен. Мы позвоним в течение рабочего дня.",
    guests: "гостей", footer: "Ежедневно 12:00 – 22:00. ул. Штефан чел Маре, Тирасполь.", day: "Дата",
  },
};
const LI = { en: 0, ro: 1, ru: 2 };
/* c: 1 grill, 2 moldovan, 3 salads, 4 desserts. v = vegetarian, gf = gluten-free, nf = nut-free */
const DISHES = [
  { n: "Moldovan Mici & Pork Neck", c: 1, v: 0, gf: 1, nf: 1, d: ["Charcoal-grilled garlic mici beside smoky pork neck with mustard.", "Mici la grătar cu usturoi și ceafă de porc afumată, cu muștar.", "Мичи с чесноком на углях и копчёная свиная шея с горчицей."] },
  { n: "Grilled Salmon Fillet", c: 1, v: 0, gf: 1, nf: 1, d: ["Atlantic salmon with lemon butter and dill.", "Somon atlantic cu unt cu lămâie și mărar.", "Атлантический лосось с лимонным маслом и укропом."] },
  { n: "Herb-Marinated Chicken Skewers", c: 1, v: 0, gf: 1, nf: 1, d: ["Juicy thigh meat marinated in thyme and paprika.", "Pulpă fragedă marinată în cimbru și boia.", "Сочное мясо бедра в маринаде из тимьяна и паприки."] },
  { n: "Grilled Halloumi & Peppers", c: 1, v: 1, gf: 1, nf: 1, d: ["Golden halloumi with charred peppers and olive oil.", "Halloumi auriu cu ardei copți și ulei de măsline.", "Золотистый халлуми с печёным перцем и оливковым маслом."] },
  { n: "Sarmale in Vine Leaves", c: 2, v: 0, gf: 1, nf: 1, d: ["Rolled pork and rice, slow-cooked, served with sour cream.", "Sarmale cu porc și orez, fierte lent, cu smântână.", "Голубцы со свининой и рисом, томлёные, со сметаной."] },
  { n: "Plăcinte with Cheese & Herbs", c: 2, v: 1, gf: 0, nf: 1, d: ["Crisp pastry filled with brânză and fresh dill.", "Plăcinte crocante cu brânză și mărar proaspăt.", "Хрустящие плацинды с брынзой и свежим укропом."] },
  { n: "Mămăligă with Brânză & Smântână", c: 2, v: 1, gf: 1, nf: 1, d: ["Creamy cornmeal with salty cheese and sour cream.", "Mămăligă cremoasă cu brânză sărată și smântână.", "Кукурузная мамалыга с брынзой и сметаной."] },
  { n: "Quinoa & Roasted Veggie Bowl", c: 3, v: 1, gf: 1, nf: 1, d: ["Quinoa, roasted zucchini, carrots and lemon-tahini dressing.", "Quinoa, dovlecei și morcovi copți, dressing lămâie-tahini.", "Киноа, запечённые цуккини и морковь, соус лимон-тахини."] },
  { n: "Zacuscă & Garden Tomato Salad", c: 3, v: 1, gf: 1, nf: 1, d: ["Ripe tomatoes, cucumber and a spoon of house zacuscă.", "Roșii coapte, castraveți și zacuscă de casă.", "Спелые томаты, огурцы и ложка домашней зэкуски."] },
  { n: "Beetroot, Walnut & Goat Cheese", c: 3, v: 1, gf: 1, nf: 0, d: ["Roasted beets, toasted walnuts and creamy goat cheese.", "Sfeclă coaptă, nuci prăjite și brânză de capră.", "Печёная свёкла, жареные грецкие орехи и козий сыр."] },
  { n: "Homemade Honey Cake", c: 4, v: 1, gf: 0, nf: 1, d: ["Seven thin layers with honey and soured cream.", "Șapte straturi subțiri cu miere și smântână.", "Семь тонких коржей с мёдом и сметанным кремом."] },
  { n: "Cozonac & Walnut Baklava", c: 4, v: 1, gf: 0, nf: 0, d: ["Sweet braided bread beside syrupy walnut baklava.", "Cozonac pufos și baclava cu nuci în sirop.", "Сладкий козонак и ореховая пахлава в сиропе."] },
];
const BAND = ["", "#b45309", "#b91c1c", "#4d7c0f", "#a16207"];
const DIET_ICON = { v: "🌿", gf: "🌾", nf: "🥜" };
const DKEYS = ["v", "gf", "nf"];
const RATE = { lunch: 250, dinner: 350 }, DRINK = 90, MAX = 10;

/* ---------- helpers ---------- */
const $ = (s) => document.querySelector(s);
const mdl = (n) => n.toLocaleString("en-US") + " MDL";
const phoneOk = (p) => /^\+373[\s-]?\d{2}[\s-]?\d{3}[\s-]?\d{3}$/.test(p.trim());
const calc = (shift, a, k, dr) => {
  const ad = a * RATE[shift], kid = Math.round(k * RATE[shift] * 0.5), drk = dr ? (a + k) * DRINK : 0;
  return { ad, kid, drk, total: ad + kid + drk };
};
const nextFriday = () => {
  const d = new Date(); d.setDate(d.getDate() + ((5 - d.getDay() + 7) % 7 || 7));
  return d.toISOString().slice(0, 10);
};
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- state ---------- */
const S = { lang: "en", date: nextFriday(), shift: "dinner", adults: 2, kids: 0, drinks: false, cat: 0, diets: { v: 0, gf: 0, nf: 0 }, booking: null };
const t = () => T[S.lang];
const shiftName = (k) => (k === "lunch" ? t().lunch : t().dinner);
const fmtDate = (d) => new Date(d + "T12:00:00").toLocaleDateString({ en: "en-GB", ro: "ro-RO", ru: "ru-RU" }[S.lang], { weekday: "long", day: "numeric", month: "long" });

function toast(msg) {
  const el = $("#toast"); el.textContent = "✓ " + msg; el.hidden = false;
  clearTimeout(toast.id); toast.id = setTimeout(() => (el.hidden = true), 2800);
}

/* ---------- rendering ---------- */
function applyLang() {
  document.documentElement.lang = S.lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = el.dataset.i18n.split(".").reduce((o, k) => o[k], t());
    el.textContent = v;
  });
  document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("on", b.dataset.lang === S.lang));
  $("#phoneHint").textContent = t().phoneHint;
  $("#date").value = S.date;
  renderShifts(); renderPrice(); renderSteps(); renderMenu(); renderConfirmation();
  ["errName", "errPhone", "errGuests"].forEach((id) => ($("#" + id).textContent = ""));
}

function renderShifts() {
  const T_ = t();
  const slot = (k, h) => `<button class="shift ${S.shift === k ? "on" : ""}" data-shift="${k}" aria-pressed="${S.shift === k}"><span><b>${shiftName(k)}</b><small>${h}</small></span><span class="price">${RATE[k]} ${T_.perAdult}</span></button>`;
  $("#shifts").innerHTML =
    slot("lunch", "12:00 – 16:00") +
    `<button class="shift off" aria-disabled="true" tabindex="0"><span><b>${T_.closed}</b><small>16:00 – 17:00</small></span><span class="tip" role="tooltip">${T_.tip}</span></button>` +
    slot("dinner", "17:00 – 22:00");
}

function renderPrice() {
  const T_ = t(), p = calc(S.shift, S.adults, S.kids, S.drinks), total = S.adults + S.kids;
  $("#adults").textContent = S.adults; $("#kids").textContent = S.kids;
  $("#adLbl").textContent = `${T_.adSub} (${S.adults} × ${RATE[S.shift]})`;
  $("#kidLbl").textContent = `${T_.kidSub} (${S.kids} × ${RATE[S.shift] / 2})`;
  $("#adVal").textContent = mdl(p.ad); $("#kidVal").textContent = mdl(p.kid);
  $("#drkVal").textContent = mdl(p.drk); $("#total").textContent = mdl(p.total);
  const big = total > MAX;
  $("#group").hidden = !big; $("#bookPart").hidden = big;
}

function renderSteps() {
  const icons = ["🕛", "⏱", "♻"];
  $("#steps").innerHTML = t().steps.map((s, i) => `<div class="step ${i === 1 ? "hl" : ""}"><i>${i + 1}</i>${icons[i]}<h3>${s[0]}</h3><p>${s[1]}</p></div>`).join("");
}

function renderMenu() {
  const T_ = t(), li = LI[S.lang];
  $("#cats").innerHTML = T_.cats.map((c, i) => `<button class="pill ${S.cat === i ? "on" : ""}" data-cat="${i}">${c}</button>`).join("");
  $("#diets").innerHTML = DKEYS.map((k, i) => `<button class="pill ${S.diets[k] ? "on" : ""}" data-diet="${k}" aria-pressed="${!!S.diets[k]}">${DIET_ICON[k]} ${T_.diets[i]}</button>`).join("");
  $("#clear").hidden = !DKEYS.some((k) => S.diets[k]);
  const list = DISHES.filter((d) => (!S.cat || d.c === S.cat) && DKEYS.every((k) => !S.diets[k] || d[k]));
  $("#dishes").innerHTML = list.length
    ? list.map((d) => `<article class="dish"><div class="band" style="background:${BAND[d.c]}"></div><div class="body"><span class="badge">${T_.cats[d.c]}</span><h3>${d.n}</h3><p>${d.d[li]}</p><div class="tags">${DKEYS.map((k, i) => (d[k] ? `<span class="tag">${DIET_ICON[k]} ${T_.diets[i]}</span>` : "")).join("")}</div></div></article>`).join("")
    : `<p class="empty">${T_.none}</p>`;
}

function renderConfirmation() {
  const el = $("#confirmation"), b = S.booking, T_ = t();
  if (!b) { el.hidden = true; return; }
  const ok = b.status === "ok", p = calc(b.shift, b.adults, b.kids, b.drinks);
  el.hidden = false;
  el.innerHTML = `<div class="confirm ${ok ? "" : "cancelled"}">
    <div class="chead"><span style="font-size:1.8rem">${ok ? "✅" : "🚫"}</span><h2>${ok ? T_.booked : T_.cancelled}</h2><span class="bid" title="${T_.id}">${b.id}</span></div>
    <dl class="facts">
      <div><dt>${T_.day}</dt><dd>${fmtDate(b.date)}</dd></div>
      <div><dt>${T_.shift}</dt><dd style="text-transform:none">${shiftName(b.shift)}, ${b.shift === "lunch" ? "12:00 – 16:00" : "17:00 – 22:00"}</dd></div>
      <div><dt>${T_.adults} + ${T_.guests}</dt><dd>${b.adults} + ${b.kids} (${b.adults + b.kids} ${T_.guests})</dd></div>
      <div><dt>${T_.status}</dt><dd style="color:${ok ? "var(--green)" : "var(--red)"}">${ok ? T_.confirmed : T_.cancelled}</dd></div>
      <div class="price"><dt style="font-family:system-ui;font-size:.85rem;color:var(--muted)">${T_.total}</dt><dd style="text-transform:none">${mdl(p.total)}</dd></div>
    </dl>
    <div class="acts">${ok
      ? `<button class="btn" data-act="cal">📅 ${T_.cal}</button><button class="btn alt" data-act="mod">✏️ ${T_.mod}</button><button class="btn danger" data-act="cancel">${T_.cancel}</button>`
      : `<button class="btn" data-act="new">${T_.newB}</button>`}</div></div>`;
}

/* ---------- modals ---------- */
function openModal(title, html) { $("#mTitle").textContent = title; $("#mBody").innerHTML = html; $("#overlay").hidden = false; }
function closeModal() { $("#overlay").hidden = true; }

function groupModal() {
  const T_ = t();
  openModal(T_.gT, `<label class="field">${T_.name}<input id="gName"><small class="err" id="gEN"></small></label>
    <label class="field">${T_.phone}<input id="gPhone" placeholder="+373 69 123 456"><small class="err" id="gEP"></small></label>
    <label class="field">${T_.gType}<select id="gType">${T_.gTypes.map((x) => `<option>${x}</option>`).join("")}</select></label>
    <label class="field">${T_.gGuests}<input id="gGuests" type="number" min="11" value="${Math.max(11, S.adults + S.kids)}"></label>
    <button class="btn big" id="gSend">${T_.gSend}</button>`);
  $("#gSend").onclick = () => {
    const bad = { n: !$("#gName").value.trim(), p: !phoneOk($("#gPhone").value) };
    $("#gEN").textContent = bad.n ? t().errName : ""; $("#gEP").textContent = bad.p ? t().errPhone : "";
    if (bad.n || bad.p) return;
    closeModal(); toast(t().gSent);
  };
}

function cancelModal() {
  const T_ = t();
  openModal(T_.cancelQ, `<p>${T_.cancelTxt}</p><div class="two"><button class="btn alt" id="keep">${T_.keep}</button><button class="btn red" id="yes">${T_.yesCancel}</button></div>`);
  $("#keep").onclick = closeModal;
  $("#yes").onclick = () => { S.booking.status = "cancelled"; closeModal(); renderConfirmation(); toast(t().cancelledToast); };
}

function modifyModal() {
  const T_ = t(), e = { shift: S.booking.shift, adults: S.booking.adults, kids: S.booking.kids };
  const draw = () => {
    const p = calc(e.shift, e.adults, e.kids, S.booking.drinks), full = e.adults + e.kids >= MAX;
    openModal(T_.modT, `<div class="two"><button class="pill ${e.shift === "lunch" ? "on" : ""}" data-s="lunch">${T_.lunch}</button><button class="pill ${e.shift === "dinner" ? "on" : ""}" data-s="dinner">${T_.dinner}</button></div>
      <div class="counter"><span>👤 ${T_.adults}</span><span class="ctl"><button data-m="adults" data-d="-1">−</button><b>${e.adults}</b><button class="plus" data-m="adults" data-d="1" ${full ? "disabled" : ""}>+</button></span></div>
      <div class="counter"><span>🧒 ${T_.kids}</span><span class="ctl"><button data-m="kids" data-d="-1">−</button><b>${e.kids}</b><button class="plus" data-m="kids" data-d="1" ${full ? "disabled" : ""}>+</button></span></div>
      <p class="muted">${T_.maxNote}</p><p class="price" style="text-align:right;font-size:1.7rem;color:#fcd34d">${mdl(p.total)}</p>
      <button class="btn big" id="saveMod">${T_.save}</button>`);
    $("#mBody").onclick = (ev) => {
      const s = ev.target.closest("[data-s]"), m = ev.target.closest("[data-m]");
      if (s) { e.shift = s.dataset.s; draw(); }
      if (m && !m.disabled) { const k = m.dataset.m; e[k] = Math.max(k === "adults" ? 1 : 0, e[k] + +m.dataset.d); draw(); }
      if (ev.target.id === "saveMod") { Object.assign(S.booking, e); closeModal(); renderConfirmation(); toast(t().saved); }
    };
  };
  draw();
}

/* ---------- events ---------- */
document.addEventListener("click", (ev) => {
  const q = (s) => ev.target.closest(s);
  let el;
  if ((el = q("[data-lang]"))) { S.lang = el.dataset.lang; applyLang(); }
  else if ((el = q("[data-shift]"))) { S.shift = el.dataset.shift; renderShifts(); renderPrice(); }
  else if ((el = q("[data-c]"))) { const k = el.dataset.c; S[k] = Math.max(k === "adults" ? 0 : 0, S[k] + +el.dataset.d); renderPrice(); }
  else if ((el = q("[data-cat]"))) { S.cat = +el.dataset.cat; renderMenu(); }
  else if ((el = q("[data-diet]"))) { S.diets[el.dataset.diet] ^= 1; renderMenu(); }
  else if (q("#clear")) { S.diets = { v: 0, gf: 0, nf: 0 }; renderMenu(); }
  else if (q("#groupBtn")) groupModal();
  else if (q("#confirm")) submit();
  else if ((el = q("[data-act]"))) {
    const a = el.dataset.act;
    if (a === "cal") toast(t().calToast);
    if (a === "mod") modifyModal();
    if (a === "cancel") cancelModal();
    if (a === "new") { S.booking = null; $("#name").value = ""; $("#phone").value = ""; renderConfirmation(); }
  }
  else if (q("#mClose") || ev.target.id === "overlay") closeModal();
});
$("#date").addEventListener("change", (e) => (S.date = e.target.value));
$("#drinks").addEventListener("change", (e) => { S.drinks = e.target.checked; renderPrice(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

function submit() {
  const T_ = t(), name = $("#name").value.trim(), phone = $("#phone").value;
  $("#errName").textContent = name ? "" : T_.errName;
  $("#errPhone").textContent = phoneOk(phone) ? "" : T_.errPhone;
  $("#errGuests").textContent = S.adults < 1 ? T_.errGuests : "";
  if (!name || !phoneOk(phone) || S.adults < 1) return;
  S.booking = { id: "#AYCE-" + (1000 + Math.floor(Math.random() * 9000)), date: S.date, shift: S.shift, adults: S.adults, kids: S.kids, drinks: S.drinks, name, phone, status: "ok" };
  renderConfirmation(); toast(T_.booked);
  $("#confirmation").scrollIntoView({ behavior: "smooth", block: "center" });
}

$("#date").min = new Date().toISOString().slice(0, 10);
applyLang();
