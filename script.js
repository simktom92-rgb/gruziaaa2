const img = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=86`;

const listings = [
  {
    title: "Двухкомнатная квартира в Ортачале, улица Горгасали",
    price: 800, currency: "лари", city: "Тбилиси", district: "Старый Тбилиси", type: "long",
    date: "14 июля 2026", rooms: 2, area: 58, badge: "Localiba",
    desc: "Меблированная квартира с центральным отоплением, техникой и удобным выездом к старому городу.",
    amenities: ["отопление", "мебель", "техника", "метро рядом"],
    photos: [
      img("1560448204-e02f11c3d0e2"), img("1505693416388-ac5ce068fe85"), img("1522708323590-d24dbb6b0267"), "https://img.localiba.ge/-GEO1514131-thumb_2734365.jpg.webp"
    ]
  },
  {
    title: "3-комнатная квартира в Рустави, 15 микрорайон",
    price: 1000, currency: "лари", city: "Рустави", district: "15 мкр", type: "long",
    date: "14 июля 2026", rooms: 3, area: 72, badge: "Новое",
    desc: "Обустроенная квартира с центральным отоплением, большой гостиной и спокойным двором.",
    amenities: ["3 комнаты", "отопление", "парковка"],
    photos: [img("1484154218962-a197022b5858"), img("1502672260266-1c1ef2d93688"), img("1493809842364-78817add7ffb"), "https://img.localiba.ge/-GEO1513868-thumb_2734350.jpg.webp"]
  },
  {
    title: "Люкс-номер Mgzavrebi в Бакуриани",
    price: 80, currency: "лари", city: "Бакуриани", district: "Самцхе-Джавахети", type: "daily",
    date: "14 июля 2026", rooms: 2, area: 42, badge: "Посуточно",
    desc: "Номер для четырех гостей: интернет, ТВ, душевая кабина, гардероб и холодильник.",
    amenities: ["Wi-Fi", "ТВ", "для 4 гостей", "горы"],
    photos: [img("1513694203232-719a280e022f"), img("1540518614846-7eded433c457"), img("1560185127-6ed189bf02f4"), "https://img.localiba.ge/-GEO1514108-thumb_2734210.jpg.webp"]
  },
  {
    title: "Трехкомнатный дом в Батуми рядом с бульваром",
    price: 200, currency: "лари", city: "Батуми", district: "Аджарская АР", type: "daily",
    date: "14 июля 2026", rooms: 3, area: 86, badge: "У моря",
    desc: "Частный дом в престижном районе Батуми, рядом с морем. В августе цена 250 лари.",
    amenities: ["море", "двор", "кондиционер", "балкон"],
    photos: [img("1499793983690-e29da59ef1c2"), img("1507525428034-b723cf961d3e"), img("1564013799919-ab600027ffc6"), "https://img.localiba.ge/-GEO1514098-thumb_2734141.jpg.webp"]
  },
  {
    title: "Квартира в Сабуртало с балконом",
    price: 600, currency: "$", gel: "1 575 лари", city: "Тбилиси", district: "Сабуртало", type: "long",
    date: "Главное", rooms: 3, area: 74, badge: "VIP",
    desc: "Светлая квартира в Сабуртало, удобная для семьи или удаленной работы.",
    amenities: ["балкон", "лифт", "рабочее место", "VIP"],
    photos: [img("1560448075-bb485b067938"), img("1560184897-ae75f418493e"), img("1524758631624-e2822e304c36"), "https://img.localiba.ge/-GEO1512458-thumb_2725139.jpg.webp"]
  },
  {
    title: "Номер 32 кв.м. в Bakuriani Inn",
    price: 120, currency: "лари", city: "Бакуриани", district: "Bakuriani Inn", type: "daily",
    date: "14 июля 2026", rooms: 1, area: 32, badge: "Отель",
    desc: "Посуточный номер для отдыха в Бакуриани с гостиничным сервисом и видом на курорт.",
    amenities: ["отель", "горы", "ресепшен", "Wi-Fi"],
    photos: [img("1566073771259-6a8506099945"), img("1560185127-1902ccdc5094"), img("1600585154340-be6161a56a0c"), "https://img.localiba.ge/-GEO1484825-thumb_2595941.jpg.webp"]
  },
  {
    title: "Апартаменты гостиничного типа в Абанотубани",
    price: 140, currency: "лари", city: "Тбилиси", district: "Абанотубани", type: "daily",
    date: "14 июля 2026", rooms: 3, area: 68, badge: "Старый город",
    desc: "3-комнатные апартаменты в исторической части Тбилиси, рядом с серными банями.",
    amenities: ["центр", "исторический район", "кухня", "Wi-Fi"],
    photos: [img("1507089947368-19c1da9775ae"), img("1615874694520-474822394e73"), img("1560448075-bb485b067938"), "https://img.localiba.ge/-GEO1463859-thumb_2500129.jpg.webp"]
  },
  {
    title: "Дом в Григолети 50 метров от моря",
    price: 135000, currency: "$", gel: "357 075 лари", city: "Уреки", district: "Гурия", type: "sale",
    date: "14 июля 2026", rooms: 5, area: 135, badge: "Море",
    desc: "Двухэтажный дом с мебелью, техникой и участком 300 кв.м. рядом с магнитным пляжем.",
    amenities: ["море", "участок", "камин", "5 комнат"],
    photos: [img("1505693416388-ac5ce068fe85"), img("1494526585095-c41746248156"), img("1568605114967-8130f3a36994"), "https://img.localiba.ge/-GEO1514118-thumb_2734322.jpg.webp"]
  },
  {
    title: "Хостел Loft Rooms в центре Тбилиси",
    price: 45, currency: "лари", city: "Тбилиси", district: "Вера", type: "hostel",
    date: "Сегодня", rooms: 1, area: 18, badge: "Хостел",
    desc: "Кровать в чистом хостеле с общей кухней, лаунжем и быстрым интернетом.",
    amenities: ["хостел", "кухня", "лаунж", "24/7"],
    photos: [img("1555854877-bab0e564b8d5"), img("1590490360182-c33d57733427"), img("1528909514045-2fa4ac7a08ba")]
  },
  {
    title: "Hostel Sea Line в Батуми",
    price: 55, currency: "лари", city: "Батуми", district: "Новый бульвар", type: "hostel",
    date: "Сегодня", rooms: 1, area: 20, badge: "У моря",
    desc: "Место в хостеле в пешей доступности от моря, рядом кафе и набережная.",
    amenities: ["море", "хостел", "кондиционер", "прачечная"],
    photos: [img("1566073771259-6a8506099945"), img("1560448204-603b3fc33ddc"), img("1582719478250-c89cae4dc85b")]
  },
  {
    title: "Мини-хостел в Кутаиси возле центра",
    price: 35, currency: "лари", city: "Кутаиси", district: "Центр", type: "hostel",
    date: "Сегодня", rooms: 1, area: 16, badge: "Бюджет",
    desc: "Недорогой вариант для путешественников: общая кухня, шкафчики, трансфер по запросу.",
    amenities: ["хостел", "дешево", "кухня", "трансфер"],
    photos: [img("1520250497591-112f2f40a3f4"), img("1560185127-6ed189bf02f4"), img("1560448075-bb485b067938")]
  },
  {
    title: "Гостевой хостел у Мцхеты",
    price: 50, currency: "лари", city: "Мцхета", district: "Старый город", type: "hostel",
    date: "Сегодня", rooms: 1, area: 22, badge: "Гестхаус",
    desc: "Комната в гостевом доме рядом с историческим центром и террасой для завтраков.",
    amenities: ["терраса", "завтрак", "хостел", "вид"],
    photos: [img("1600585154340-be6161a56a0c"), img("1600210492486-724fe5c67fb0"), img("1560448075-bb485b067938")]
  },
  {
    title: "Студия у метро Медицинский университет",
    price: 520, currency: "$", city: "Тбилиси", district: "Сабуртало", type: "long",
    date: "Вчера", rooms: 1, area: 38, badge: "Метро",
    desc: "Компактная студия с новой мебелью, отдельной кухней и быстрым доступом к метро.",
    amenities: ["метро", "студия", "новый ремонт", "лифт"],
    photos: [img("1505693416388-ac5ce068fe85"), img("1560185127-1902ccdc5094"), img("1522708323590-d24dbb6b0267")]
  },
  {
    title: "Апартаменты с видом на море в Батуми",
    price: 180, currency: "лари", city: "Батуми", district: "Орби", type: "daily",
    date: "Вчера", rooms: 2, area: 51, badge: "Вид",
    desc: "Апартаменты на высоком этаже с панорамным видом, балконом и кондиционером.",
    amenities: ["море", "балкон", "вид", "кондиционер"],
    photos: [img("1507525428034-b723cf961d3e"), img("1499793983690-e29da59ef1c2"), img("1564013799919-ab600027ffc6")]
  },
  {
    title: "Дом в Уреки для летнего отдыха",
    price: 260, currency: "лари", city: "Уреки", district: "Пляж", type: "daily",
    date: "Вчера", rooms: 4, area: 110, badge: "Семейный",
    desc: "Дом с зеленым двором, мангалом и быстрым проходом к пляжу.",
    amenities: ["море", "двор", "мангал", "семья"],
    photos: [img("1494526585095-c41746248156"), img("1568605114967-8130f3a36994"), img("1505693416388-ac5ce068fe85")]
  },
  {
    title: "Квартира с видом на Куру",
    price: 720, currency: "$", city: "Тбилиси", district: "Авлабари", type: "long",
    date: "13 июля 2026", rooms: 2, area: 64, badge: "Вид",
    desc: "Светлая квартира с видом на реку, отдельной спальней и гостиной.",
    amenities: ["вид", "балкон", "отопление", "центр"],
    photos: [img("1560448075-bb485b067938"), img("1507089947368-19c1da9775ae"), img("1615874694520-474822394e73")]
  },
  {
    title: "Квартира в новом комплексе в Ваке",
    price: 950, currency: "$", city: "Тбилиси", district: "Ваке", type: "long",
    date: "13 июля 2026", rooms: 3, area: 82, badge: "Премиум",
    desc: "Новый комплекс, охрана, паркинг, просторная кухня-гостиная и две спальни.",
    amenities: ["паркинг", "охрана", "новостройка", "балкон"],
    photos: [img("1560448204-e02f11c3d0e2"), img("1484154218962-a197022b5858"), img("1493809842364-78817add7ffb")]
  },
  {
    title: "Комната для студента в Дидубе",
    price: 300, currency: "лари", city: "Тбилиси", district: "Дидубе", type: "long",
    date: "12 июля 2026", rooms: 1, area: 18, badge: "Комната",
    desc: "Отдельная комната в квартире, рядом транспорт и магазины, коммунальные включены частично.",
    amenities: ["комната", "транспорт", "бюджет", "интернет"],
    photos: [img("1524758631624-e2822e304c36"), img("1522708323590-d24dbb6b0267"), img("1560448075-bb485b067938")]
  }
];

const grid = document.querySelector("#listingGrid");
const resultCount = document.querySelector("#resultCount");
const cityFilter = document.querySelector("#cityFilter");
const typeFilter = document.querySelector("#typeFilter");
const priceFilter = document.querySelector("#priceFilter");
const textSearch = document.querySelector("#textSearch");
const sortSelect = document.querySelector("#sortSelect");
const roomsFilter = document.querySelector("#roomsFilter");
const roomsValue = document.querySelector("#roomsValue");
const galleryOnly = document.querySelector("#galleryOnly");
const dialog = document.querySelector("#listingDialog");
const dialogContent = document.querySelector("#dialogContent");
const compareList = document.querySelector("#compareList");
const pinBoard = document.querySelector("#pinBoard");
const favorites = new Set();
const compared = new Set();
const photoIndex = new Map();

function money(item) {
  return `${item.price.toLocaleString("ru-RU")} ${item.currency}${item.gel ? ` / ${item.gel}` : ""}`;
}

function labelType(type) {
  return { long: "долгосрочно", daily: "посуточно", hostel: "хостел", sale: "продажа" }[type];
}

function currentListings() {
  const city = cityFilter.value;
  const type = typeFilter.value;
  const max = Number(priceFilter.value || 0);
  const rooms = Number(roomsFilter.value || 0);
  const query = textSearch.value.trim().toLowerCase();
  let data = listings.filter(item => {
    const text = `${item.title} ${item.city} ${item.district} ${item.desc} ${item.amenities.join(" ")}`.toLowerCase();
    return (city === "all" || item.city === city)
      && (type === "all" || item.type === type)
      && (!max || item.price <= max)
      && item.rooms >= rooms
      && (!galleryOnly.checked || item.photos.length >= 3)
      && (!query || text.includes(query));
  });
  if (sortSelect.value === "priceAsc") data = [...data].sort((a, b) => a.price - b.price);
  if (sortSelect.value === "priceDesc") data = [...data].sort((a, b) => b.price - a.price);
  if (sortSelect.value === "areaDesc") data = [...data].sort((a, b) => b.area - a.area);
  return data;
}

function cardTemplate(item) {
  const id = listings.indexOf(item);
  const index = photoIndex.get(id) || 0;
  return `
    <article class="card">
      <div class="gallery">
        <img src="${item.photos[index]}" alt="${item.title}">
        <span class="badge">${item.badge}</span>
        <div class="gallery-controls">
          <button data-prev="${id}" aria-label="Предыдущее фото">‹</button>
          <span class="photo-count">${index + 1}/${item.photos.length}</span>
          <button data-next="${id}" aria-label="Следующее фото">›</button>
        </div>
      </div>
      <div class="card-body">
        <div class="meta"><span>${item.city} > ${item.district}</span><span>${item.date}</span></div>
        <div class="price">${money(item)}</div>
        <h3 class="title">${item.title}</h3>
        <p class="desc">${item.desc}</p>
        <div class="amenities">${item.amenities.map(a => `<span>${a}</span>`).join("")}</div>
        <div class="meta"><span>${item.rooms} комн. · ${item.area} м²</span><span>${labelType(item.type)}</span></div>
        <div class="card-actions">
          <button class="primary" data-open="${id}">Подробнее</button>
          <button class="ghost ${favorites.has(id) ? "is-active" : ""}" data-fav="${id}" title="Избранное">♡</button>
          <button class="ghost ${compared.has(id) ? "is-active" : ""}" data-compare="${id}" title="Сравнить">⇄</button>
        </div>
      </div>
    </article>
  `;
}

function render() {
  const data = currentListings();
  roomsValue.textContent = roomsFilter.value;
  resultCount.textContent = `${data.length} из ${listings.length}`;
  grid.innerHTML = data.map(cardTemplate).join("") || `<p>Под эти фильтры пока ничего не найдено.</p>`;
  renderCompare();
  renderPins();
}

function renderPins() {
  const cities = [...new Set(currentListings().map(item => item.city))];
  const positions = {
    "Тбилиси": [56, 42], "Батуми": [18, 72], "Рустави": [66, 60], "Бакуриани": [43, 66],
    "Уреки": [24, 58], "Кутаиси": [31, 44], "Мцхета": [52, 34]
  };
  pinBoard.innerHTML = cities.map(city => {
    const [left, top] = positions[city] || [50, 50];
    return `<button class="pin" data-city="${city}" style="left:${left}%;top:${top}%">${city}</button>`;
  }).join("");
}

function renderCompare() {
  const items = [...compared].map(id => listings[id]);
  compareList.innerHTML = items.length ? items.map(item => `
    <div class="compare-pill">
      <b>${item.city}, ${item.district}</b>
      <span>${money(item)} · ${item.rooms} комн. · ${item.area} м²</span>
    </div>
  `).join("") : "Добавьте объявления кнопкой “Сравнить”.";
}

function openListing(index) {
  const item = listings[index];
  dialogContent.innerHTML = `
    <div class="dialog-layout">
      <div class="dialog-gallery">
        ${item.photos.map(photo => `<img src="${photo}" alt="${item.title}">`).join("")}
      </div>
      <div class="dialog-copy">
        <p class="kicker">${item.city} > ${item.district}</p>
        <h2>${item.title}</h2>
        <p class="price">${money(item)}</p>
        <p>${item.desc}</p>
        <div class="amenities">${item.amenities.map(a => `<span>${a}</span>`).join("")}</div>
        <p><b>Формат:</b> ${labelType(item.type)} · <b>Комнат:</b> ${item.rooms} · <b>Площадь:</b> ${item.area} м²</p>
        <p><b>Дата:</b> ${item.date}</p>
        <button class="primary">Показать контакты</button>
      </div>
    </div>`;
  dialog.showModal();
}

document.querySelector("#searchForm").addEventListener("submit", event => {
  event.preventDefault();
  render();
  document.querySelector("#catalog").scrollIntoView({ behavior: "smooth" });
});
[cityFilter, typeFilter, priceFilter, textSearch, sortSelect, roomsFilter, galleryOnly].forEach(el => el.addEventListener("input", render));
document.querySelector("#resetBtn").addEventListener("click", () => {
  cityFilter.value = "all";
  typeFilter.value = "all";
  priceFilter.value = "";
  textSearch.value = "";
  sortSelect.value = "featured";
  roomsFilter.value = "0";
  galleryOnly.checked = false;
  render();
});
document.querySelector("#quickChips").addEventListener("click", event => {
  const chip = event.target.closest("button");
  if (!chip) return;
  textSearch.value = chip.dataset.chip;
  if (chip.dataset.chip === "хостел") typeFilter.value = "hostel";
  render();
});
pinBoard.addEventListener("click", event => {
  const pin = event.target.closest(".pin");
  if (!pin) return;
  cityFilter.value = pin.dataset.city;
  document.querySelector("#mapHint").textContent = `Показаны объекты: ${pin.dataset.city}`;
  render();
});
grid.addEventListener("click", event => {
  const open = event.target.closest("[data-open]");
  const fav = event.target.closest("[data-fav]");
  const compare = event.target.closest("[data-compare]");
  const next = event.target.closest("[data-next]");
  const prev = event.target.closest("[data-prev]");
  if (open) openListing(Number(open.dataset.open));
  if (fav) {
    const id = Number(fav.dataset.fav);
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    render();
  }
  if (compare) {
    const id = Number(compare.dataset.compare);
    compared.has(id) ? compared.delete(id) : compared.add(id);
    render();
  }
  if (next || prev) {
    const id = Number((next || prev).dataset[next ? "next" : "prev"]);
    const total = listings[id].photos.length;
    const current = photoIndex.get(id) || 0;
    photoIndex.set(id, next ? (current + 1) % total : (current - 1 + total) % total);
    render();
  }
});
document.querySelector("#viewBtn").addEventListener("click", () => grid.classList.toggle("list-view"));
document.querySelector("#closeDialog").addEventListener("click", () => dialog.close());
document.querySelector("#themeBtn").addEventListener("click", () => document.body.classList.toggle("dark"));
document.querySelector("#publishBtn").addEventListener("click", () => document.querySelector("#publishDialog").showModal());
document.querySelector("#closePublish").addEventListener("click", () => document.querySelector("#publishDialog").close());
document.querySelector("#fakePublish").addEventListener("click", () => alert("Предпросмотр готов: в реальном сайте здесь появится карточка перед публикацией."));

render();
