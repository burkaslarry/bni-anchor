const I18N = {
  zh: {
    title: "BNI Anchor 會員名錄",
    docTitle: "BNI Anchor 香港分會｜星期四商務人脈網絡與會員名錄",
    kicker: "BNI Anchor 香港分會",
    headline: "Stronger. Bigger. We are <span>Anchor</span>.",
    lead: "一站式瀏覽 BNI Anchor 專業會員：姓名、行業、公司與業務介紹。可用關鍵字搜尋，亦可以業務類別篩選。每週四聚會，Givers Gain®。",
    search: "搜尋姓名、公司、行業或介紹",
    searchAria: "搜尋會員",
    all: "全部類別",
    count: (n) => `${n} 位會員`,
    categories: "9 個業務類別",
    thursday: "星期四分會",
    company: "公司",
    profession: "專業",
    category: "業務類別",
    intro: "業務介紹",
    role: "分會職務",
    gold: "金章會員",
    empty: "沒有符合的會員，請試其他關鍵字。",
    close: "關閉",
    menuOpen: "開啟選單",
    menuClose: "關閉選單",
    themeLight: "淺色模式",
    themeDark: "深色模式",
    footer: "BNI Anchor 分會會員名錄。資料來自 2026 年 10 月會員名單。",
    instagram: "Instagram",
    navMembers: "會員名單",
    navClients: "我們的客戶",
    navInquire: "查詢",
    clientsTitle: "我們的客戶",
    inquireChapter: "BNI Anchor 分會",
    inquireTitle: "查詢",
    labelFirst: "名字",
    labelLast: "姓氏",
    labelPhone: "電話",
    labelEmail: "電子郵件",
    labelIndustry: "公司行業",
    inquireSubmit: "提交，想來一次商務會議",
    inquireNote: "提交後會開啟 WhatsApp，資料會發送予BNI Anchor 司庫",
    inquireError: "請填妥名字、姓氏、電話、電郵與公司行業。",
    waIntro: "BNI Anchor 分會查詢",
    waIntent: "我想來一次商務會議。",
    waTo: "謝謝。",
    metaDesc: "BNI Anchor 是香港的 BNI 星期四分會，2025 年 11 月 6 日成立。瀏覽會員名錄與客戶，或經 WhatsApp 預約商務會議。時間與地址請留意 Facebook 及 Instagram。",
    navLocation: "聚會地點",
    locationTitle: "商務會議",
    locationLead: "BNI Anchor 是香港的 BNI 星期四分會，2025年 11月6日成立。服務本地專業人士與企業主，貫徹 Givers Gain ，互相引薦和轉介，尋求長期生意和合作機會。",
    locationWhen: "商務會議時間和地址請留意 Facebook / IG 專頁"
  },
  en: {
    title: "BNI Anchor Member Directory",
    docTitle: "BNI Anchor Hong Kong | Thursday Business Networking Chapter",
    kicker: "BNI Anchor Hong Kong",
    headline: "Stronger. Bigger. We are <span>Anchor</span>.",
    lead: "Browse BNI Anchor members by name, profession, company and introduction. Search by keyword or filter by business category. We meet on Thursdays. Givers Gain®.",
    search: "Search name, company, profession or introduction",
    searchAria: "Search members",
    all: "All categories",
    count: (n) => `${n} members`,
    categories: "9 business categories",
    thursday: "Thursday chapter",
    company: "Company",
    profession: "Profession",
    category: "Business category",
    intro: "Introduction",
    role: "Chapter role",
    gold: "Gold Club member",
    empty: "No members match that search. Try another keyword.",
    close: "Close",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    themeLight: "Light mode",
    themeDark: "Dark mode",
    footer: "BNI Anchor chapter member directory. Information from the October 2026 member list.",
    instagram: "Instagram",
    navMembers: "Members",
    navClients: "Our Clients",
    navInquire: "Enquire",
    clientsTitle: "Our Clients",
    inquireChapter: "BNI Anchor Chapter",
    inquireTitle: "Enquire",
    labelFirst: "First name",
    labelLast: "Last name",
    labelPhone: "Phone",
    labelEmail: "Email",
    labelIndustry: "Company / industry",
    inquireSubmit: "Submit — I'd like to visit a business meeting",
    inquireNote: "Submit opens WhatsApp with your details to BNI Anchor Treasurer",
    inquireError: "Please complete first name, last name, phone, email and industry.",
    waIntro: "BNI Anchor chapter enquiry",
    waIntent: "I would like to visit a business meeting.",
    waTo: "Please follow up with Frankie Ng. Thank you.",
    metaDesc: "BNI Anchor is a Thursday BNI chapter in Hong Kong, founded on 6 November 2025. Browse members and clients, or book a visitor meeting on WhatsApp. Check Facebook and Instagram for time and venue.",
    navLocation: "Location",
    locationTitle: "Business meeting",
    locationLead: "BNI Anchor is a Thursday BNI chapter in Hong Kong, founded on 6 November 2025. We serve local professionals and business owners, practising Givers Gain through introductions and referrals for long-term business and collaboration.",
    locationWhen: "Please check our Facebook and Instagram pages for meeting time and address."
  }
};

const state = {
  lang: localStorage.getItem("bni-lang") || "zh",
  theme: localStorage.getItem("bni-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
  query: "",
  category: "all",
  activeId: null
};

const $ = (sel) => document.querySelector(sel);

function t(key) {
  return I18N[state.lang][key];
}

function catMeta(id) {
  return window.BNI_CATEGORIES.find((c) => c.id === id);
}

function applyChrome() {
  document.documentElement.lang = state.lang === "zh" ? "zh-Hant" : "en";
  document.documentElement.dataset.theme = state.theme;
  document.title = t("docTitle");
  $("#kicker").textContent = t("kicker");
  $("#headline").innerHTML = t("headline");
  $("#lead").textContent = t("lead");
  $("#search").placeholder = t("search");
  $("#search").setAttribute("aria-label", t("searchAria"));
  $("#theme-light").textContent = t("themeLight");
  $("#theme-dark").textContent = t("themeDark");
  $("#theme-light").setAttribute("aria-pressed", state.theme === "light" ? "true" : "false");
  $("#theme-dark").setAttribute("aria-pressed", state.theme === "dark" ? "true" : "false");
  $("#lang-en").setAttribute("aria-pressed", state.lang === "en" ? "true" : "false");
  $("#lang-zh").setAttribute("aria-pressed", state.lang === "zh" ? "true" : "false");
  $("#menu-btn").setAttribute("aria-label", $("#float-nav").classList.contains("open") ? t("menuClose") : t("menuOpen"));
  $("#stat-count").innerHTML = `<b>${window.BNI_MEMBERS.length}</b> ${state.lang === "zh" ? "位會員" : "members"}`;
  $("#stat-cats").textContent = t("categories");
  $("#stat-day").textContent = t("thursday");
  $("#footer-copy").textContent = t("footer");
  $("#ig-link").textContent = t("instagram");
  $("#nav-members").textContent = t("navMembers");
  $("#nav-clients").textContent = t("navClients");
  $("#nav-location").textContent = t("navLocation");
  $("#nav-inquire").textContent = t("navInquire");
  $("#clients-title").textContent = t("clientsTitle");
  $("#inquire-chapter").textContent = t("inquireChapter");
  $("#inquire-title").textContent = t("inquireTitle");
  $("#label-first").textContent = t("labelFirst");
  $("#label-last").textContent = t("labelLast");
  $("#label-phone").textContent = t("labelPhone");
  $("#label-email").textContent = t("labelEmail");
  $("#label-industry").textContent = t("labelIndustry");
  $("#inquire-submit").textContent = t("inquireSubmit");
  $("#location-title").textContent = t("locationTitle");
  $("#location-lead").textContent = t("locationLead");
  $("#location-when").textContent = t("locationWhen");
  setMeta('meta[name="description"]', t("metaDesc"));
  setMeta('meta[property="og:title"]', t("docTitle"));
  setMeta('meta[property="og:description"]', t("metaDesc"));
  setMeta('meta[property="og:locale"]', state.lang === "zh" ? "zh_HK" : "en_US");
  setMeta('meta[name="twitter:title"]', t("docTitle"));
  setMeta('meta[name="twitter:description"]', t("metaDesc"));
  const note = $("#inquire-note");
  if (note && !note.classList.contains("error")) note.textContent = t("inquireNote");
}

function setMeta(selector, value) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute("content", value);
}

function matches(member) {
  if (state.category !== "all" && member.category !== state.category) return false;
  const q = state.query.trim().toLowerCase();
  if (!q) return true;
  const cat = catMeta(member.category);
  const hay = [
    member.name,
    member.companyZh,
    member.companyEn,
    member.professionZh,
    member.professionEn,
    member.introZh,
    member.introEn,
    member.roleZh,
    member.roleEn,
    member.keywords,
    member.instagram?.join(" "),
    cat?.zh,
    cat?.en
  ].filter(Boolean).join(" ").toLowerCase();
  return hay.includes(q);
}

function renderChips() {
  const wrap = $("#chips");
  const items = [{ id: "all", zh: t("all"), en: t("all") }, ...window.BNI_CATEGORIES];
  wrap.innerHTML = items.map((c) => {
    const label = c.id === "all" ? t("all") : (state.lang === "zh" ? c.zh : c.en);
    const pressed = state.category === c.id;
    return `<button class="chip" type="button" data-cat="${c.id}" aria-pressed="${pressed}">${label}</button>`;
  }).join("");
}

function igButtons(handles) {
  if (!handles?.length) return "";
  return `<div class="ig-row">${handles.map((h) => `
    <a class="ig-btn" href="https://www.instagram.com/${h}/" target="_blank" rel="noreferrer">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" stroke-width="1.7"/>
        <circle cx="12" cy="12" r="4.1" stroke="currentColor" stroke-width="1.7"/>
        <circle cx="17.4" cy="6.6" r="1.05" fill="currentColor"/>
      </svg>
      @${h}
    </a>`).join("")}</div>`;
}

function cardHTML(m) {
  const cat = catMeta(m.category);
  const profession = state.lang === "zh" ? m.professionZh : m.professionEn;
  const company = state.lang === "zh" ? m.companyZh : m.companyEn;
  const intro = state.lang === "zh" ? m.introZh : m.introEn;
  const role = state.lang === "zh" ? m.roleZh : m.roleEn;
  const catLabel = state.lang === "zh" ? cat.zh : cat.en;
  return `
    <article class="card-wrap">
      <div class="card-shell" style="--cat:${cat.color}" data-id="${m.id}">
        <button class="card" type="button" data-id="${m.id}">
          <div class="card-top">
            <img class="avatar" src="images/members/${m.id}.png?v=20261130a" alt="${m.name}" width="84" height="84" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='images/members/_placeholder.png?v=20261130a'">
            <div>
              <div class="badges">
                <span class="badge">${catLabel}</span>
                ${role ? `<span class="badge role">${role}</span>` : ""}
                ${m.gold ? `<span class="badge gold">${t("gold")}</span>` : ""}
              </div>
              <h2 class="card-name">${m.name}</h2>
              <p class="profession">${profession}</p>
            </div>
          </div>
          ${company ? `<p class="company">${company}</p>` : ""}
          <p class="intro">${intro}</p>
        </button>
        ${igButtons(m.instagram)}
      </div>
    </article>
  `;
}

function renderGrid() {
  const list = window.BNI_MEMBERS.filter(matches);
  const grid = $("#grid");
  const empty = $("#empty");
  if (!list.length) {
    grid.innerHTML = "";
    empty.hidden = false;
    empty.textContent = t("empty");
    return;
  }
  empty.hidden = true;
  grid.innerHTML = list.map(cardHTML).join("");
}

function openModal(id) {
  const m = window.BNI_MEMBERS.find((x) => x.id === id);
  if (!m) return;
  const cat = catMeta(m.category);
  const profession = state.lang === "zh" ? m.professionZh : m.professionEn;
  const company = state.lang === "zh" ? m.companyZh : m.companyEn;
  const intro = state.lang === "zh" ? m.introZh : m.introEn;
  const role = state.lang === "zh" ? m.roleZh : m.roleEn;
  const catLabel = state.lang === "zh" ? cat.zh : cat.en;
  state.activeId = id;
  const modal = $("#modal");
  modal.hidden = false;
  modal.innerHTML = `
    <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="member-title" style="--cat:${cat.color}">
      <button class="modal-close" type="button" data-close aria-label="${t("close")}">×</button>
      <div class="modal-head">
        <img src="images/members/${m.id}.png?v=20261130a" alt="${m.name}" width="120" height="120" onerror="this.onerror=null;this.src='images/members/_placeholder.png?v=20261130a'">
        <div>
          <div class="badges">
            <span class="badge">${catLabel}</span>
            ${role ? `<span class="badge role">${role}</span>` : ""}
            ${m.gold ? `<span class="badge gold">${t("gold")}</span>` : ""}
          </div>
          <h2 id="member-title">${m.name}</h2>
          <p class="profession">${profession}</p>
        </div>
      </div>
      <dl class="modal-grid">
        ${company ? `<div class="field"><dt>${t("company")}</dt><dd>${company}</dd></div>` : ""}
        <div class="field"><dt>${t("profession")}</dt><dd>${profession}</dd></div>
        <div class="field"><dt>${t("category")}</dt><dd>${catLabel}</dd></div>
        <div class="field"><dt>${t("intro")}</dt><dd>${intro}</dd></div>
        ${m.instagram?.length ? `<div class="field"><dt>Instagram</dt><dd>${igButtons(m.instagram)}</dd></div>` : ""}
      </dl>
    </div>
  `;
  modal.querySelector(".modal-close").focus();
}

function closeModal() {
  state.activeId = null;
  const modal = $("#modal");
  modal.hidden = true;
  modal.innerHTML = "";
}

function render() {
  applyChrome();
  renderChips();
  renderGrid();
  if (state.activeId) openModal(state.activeId);
}

function setMenuOpen(open) {
  const nav = $("#float-nav");
  const btn = $("#menu-btn");
  const panel = $("#float-panel");
  const backdrop = $("#float-backdrop");
  nav.classList.toggle("open", open);
  btn.setAttribute("aria-expanded", open ? "true" : "false");
  btn.setAttribute("aria-label", open ? t("menuClose") : t("menuOpen"));
  panel.hidden = !open;
  backdrop.hidden = !open;
}

function pinToTop() {
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
  root.style.scrollBehavior = previous;
}

function init() {
  history.scrollRestoration = "manual";
  pinToTop();
  applyChrome();
  render();
  pinToTop();

  $("#search").addEventListener("input", (e) => {
    state.query = e.target.value;
    renderGrid();
  });

  $("#chips").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    state.category = btn.dataset.cat;
    renderChips();
    renderGrid();
  });

  $("#grid").addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    const card = e.target.closest("[data-id]");
    if (card) openModal(card.dataset.id);
  });

  $("#modal").addEventListener("click", (e) => {
    if (e.target.id === "modal" || e.target.closest("[data-close]")) closeModal();
  });

  $("#menu-btn").addEventListener("click", () => {
    setMenuOpen(!$("#float-nav").classList.contains("open"));
  });

  $("#float-backdrop").addEventListener("click", () => setMenuOpen(false));

  $("#float-panel").addEventListener("click", (e) => {
    const link = e.target.closest("a[href^='#']");
    if (!link) return;
    e.preventDefault();
    const href = link.getAttribute("href");
    const target = document.querySelector(href);
    setMenuOpen(false);
    requestAnimationFrame(() => {
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
      history.pushState(null, "", href);
    });
  });

  $("#lang-en").addEventListener("click", () => {
    state.lang = "en";
    localStorage.setItem("bni-lang", state.lang);
    render();
  });

  $("#lang-zh").addEventListener("click", () => {
    state.lang = "zh";
    localStorage.setItem("bni-lang", state.lang);
    render();
  });

  $("#theme-light").addEventListener("click", () => {
    state.theme = "light";
    localStorage.setItem("bni-theme", state.theme);
    applyChrome();
  });

  $("#theme-dark").addEventListener("click", () => {
    state.theme = "dark";
    localStorage.setItem("bni-theme", state.theme);
    applyChrome();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    closeModal();
    setMenuOpen(false);
  });

  $("#inquire-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const first = $("#inq-first").value.trim();
    const last = $("#inq-last").value.trim();
    const phone = $("#inq-phone").value.trim();
    const email = $("#inq-email").value.trim();
    const industry = $("#inq-industry").value.trim();
    const note = $("#inquire-note");
    if (!first || !last || !phone || !email || !industry) {
      note.classList.add("error");
      note.textContent = t("inquireError");
      return;
    }
    note.classList.remove("error");
    note.textContent = t("inquireNote");
    const lines = [
      t("waIntro"),
      "",
      t("waIntent"),
      "",
      `${t("labelFirst")}: ${first}`,
      `${t("labelLast")}: ${last}`,
      `${t("labelPhone")}: ${phone}`,
      `${t("labelEmail")}: ${email}`,
      `${t("labelIndustry")}: ${industry}`,
      "",
      t("waTo")
    ];
    const url = `https://wa.me/85266989778?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener");
  });
}

document.addEventListener("DOMContentLoaded", init);
