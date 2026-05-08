(function () {
  const els = {
    listingWrap: document.getElementById("listingWrap"),
    listingRow: document.getElementById("listingRow"),
    premiumRow: document.getElementById("premiumRow"),
    feedTabs: document.getElementById("feedTabs"),
    viewMode: document.getElementById("viewMode"),
    searchInput: document.getElementById("searchInput"),
    startExploringBtn: document.getElementById("startExploringBtn"),

    popularCats: document.getElementById("popularCats"),
    allCats: document.getElementById("allCats"),

    browseBtn: document.getElementById("browseBtn"),
    browseMenu: document.getElementById("browseMenu"),
    browseClose: document.getElementById("browseClose"),
    browseGrid: document.getElementById("browseGrid"),

    chatFab: document.getElementById("chatFab"),
    tryAiSearchBtn: document.getElementById("tryAiSearchBtn"),
    modal: document.getElementById("modal"),
    modalClose: document.getElementById("modalClose"),
  };

  const state = {
    activeTab: "forYou",
    viewMode: "carousel",
    query: "",
    favorites: new Set(),
  };

  // ---------------------------
  // Utilities
  // ---------------------------
  function formatEGP(n) {
    if (typeof n !== "number") return n;
    return n.toLocaleString("en-US");
  }

  function loadFavorites() {
    try {
      const raw = localStorage.getItem("weggo_favs");
      if (!raw) return;
      const arr = JSON.parse(raw);
      state.favorites = new Set(arr);
    } catch (_) {}
  }

  function saveFavorites() {
    try {
      localStorage.setItem("weggo_favs", JSON.stringify([...state.favorites]));
    } catch (_) {}
  }

  // Category icons: use Lucide (a real icon pack) to match the reference UI more closely.
  // (Lucide is loaded via CDN in index.html; we hydrate icons after rendering.)
  function iconSvg(name) {
    const map = {
      phone: "smartphone",
      car: "car-front",
      shirt: "shirt",
      gamepad: "gamepad-2",
      sofa: "sofa",
      home: "home",
      dumbbell: "dumbbell",
      book: "book-open"
    };

    const lucideName = map[name] || "sparkles";
    return `<i class="catLucide" data-lucide="${lucideName}" aria-hidden="true"></i>`;
  }

  function hydrateLucide() {
    try {
      if (window.lucide && typeof window.lucide.createIcons === "function") {
        window.lucide.createIcons();
      }
    } catch (_) {}
  }

  function metaIcon(kind) {
    if (kind === "location") {
      return `<svg viewBox="0 0 24 24" fill="none"><path d="M12 21s7-5.1 7-11a7 7 0 1 0-14 0c0 5.9 7 11 7 11Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 10.5a2 2 0 1 0-2-2 2 2 0 0 0 2 2Z" stroke="currentColor" stroke-width="2"/></svg>`;
    }
    if (kind === "time") {
      return `<svg viewBox="0 0 24 24" fill="none"><path d="M12 22a10 10 0 1 0-10-10 10 10 0 0 0 10 10Z" stroke="currentColor" stroke-width="2"/><path d="M12 6v6l4 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
    }
    return "";
  }

  function conditionTone(tone) {
    // matches CSS badge colors
    if (tone === "purple") return "badge--purple";
    if (tone === "teal") return "badge--teal";
    return "badge--blue";
  }

  function esc(s) {
    return String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  }

  // ---------------------------
  // Rendering
  // ---------------------------
  function renderCategoryCard(cat, compact) {
    const colorClass = {
      blue: "catIcon--blue",
      green: "catIcon--green",
      pink: "catIcon--pink",
      teal: "catIcon--teal",
      purple: "catIcon--purple",
      amber: "catIcon--amber",
      red: "catIcon--red",
      indigo: "catIcon--indigo"
    }[cat.color] || "catIcon--blue";

    if (compact) {
      return `
        <div class="catCard" role="button" tabindex="0" data-cat="${esc(cat.id)}">
          <div class="catCard__left">
            <div class="catIcon ${colorClass}" aria-hidden="true">${iconSvg(cat.icon)}</div>
            <div>
              <div class="catName">${esc(cat.name)}</div>
              <div class="catDesc">${esc(cat.items)} items</div>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="catCard" role="button" tabindex="0" data-cat="${esc(cat.id)}">
        <div class="catCard__left">
          <div class="catIcon ${colorClass}" aria-hidden="true">${iconSvg(cat.icon)}</div>
          <div>
            <div class="catName">${esc(cat.name)}</div>
            <div class="catDesc">${esc(cat.desc || "")}</div>
            <div class="catCountRow">
              <div class="catCount">${formatEGP(cat.items)}</div>
              <div>${cat.popular ? `<span class="popularTag">★ Popular</span>` : `<span>items</span>`}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function thumbKeyFromItem(item) {
    const c = (item.category || '').toLowerCase();
    if (c.includes('electronic')) return 'electronics';
    if (c.includes('furniture')) return 'furniture';
    if (c.includes('gaming')) return 'gaming';
    if (c.includes('vehicle') || c.includes('car') || c.includes('motor')) return 'vehicles';
    if (c.includes('fashion') || c.includes('clothes')) return 'fashion';
    if (c.includes('home') || c.includes('garden')) return 'home';
    if (c.includes('sport')) return 'sports';
    if (c.includes('book')) return 'books';
    return 'default';
  }

  function renderItemCard(item) {
    const liked = state.favorites.has(item.id);
    const verified = item.seller?.verified;

    return `
      <article class="card" data-id="${esc(item.id)}">
        <div class="card__media">
          <div class="card__thumb card__thumb--${thumbKeyFromItem(item)}" aria-hidden="true"></div>
          <div class="badge ${conditionTone(item.condition?.tone)}">${esc(item.condition?.label || "")}</div>
          <button class="likeBtn ${liked ? "is-on" : ""}" type="button" aria-label="Favorite">
            <span class="icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 21s-7-4.6-9.3-8.7C.7 8.9 2.6 5.5 6 5.2c1.9-.2 3.6.7 4.5 2 .9-1.3 2.6-2.2 4.5-2 3.4.3 5.3 3.7 3.3 7.1C19 16.4 12 21 12 21Z"
                  stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
              </svg>
            </span>
          </button>
          <div class="catTag">${esc(item.category)}</div>
        </div>

        <div class="card__body">
          <div class="card__title">${esc(item.title)}</div>

          <div class="metaRow">
            <div class="metaLine">
              <span class="icon" aria-hidden="true">${metaIcon("location")}</span>
              <span>${esc(item.location)}</span>
            </div>
            <div class="metaLine">
              <span class="icon" aria-hidden="true">${metaIcon("time")}</span>
              <span>${esc(item.timeAgo)}</span>
            </div>
          </div>

          <div class="sellerRow">
            <div class="seller">
              <div class="seller__name">${esc(item.seller?.name || "Seller")}</div>
              ${verified ? `<span class="verified">✓ Verified</span>` : ``}
            </div>
            <div class="rating">
              <span class="star">★</span>
              <span>${esc(item.seller?.rating ?? "")}</span>
              <span>(${esc(item.seller?.reviews ?? "")})</span>
            </div>
          </div>

          <div class="priceRow">
            <div class="price">${formatEGP(item.priceEGP)} EGP</div>
            <a class="viewLink" href="#item-${esc(item.id)}">View</a>
          </div>
        </div>
      </article>
    `;
  }

  async function renderFeed() {
    const items = await window.WeggoAPI.getFeed(state.activeTab);
    const q = state.query.trim().toLowerCase();

    const filtered = !q
      ? items
      : items.filter(i =>
          (i.title || "").toLowerCase().includes(q) ||
          (i.category || "").toLowerCase().includes(q) ||
          (i.location || "").toLowerCase().includes(q)
        );

    els.listingRow.innerHTML = filtered.map(renderItemCard).join("");
  }

  async function renderPremium() {
    const items = await window.WeggoAPI.getPremium();
    els.premiumRow.innerHTML = items.map(renderItemCard).join("");
  }

  async function renderCategories() {
    const cats = await window.WeggoAPI.getCategories();
    els.popularCats.innerHTML = cats.popular.map(c => renderCategoryCard(c, false)).join("");
    els.allCats.innerHTML = cats.all.map(c => renderCategoryCard(c, true)).join("");

    // Browse menu uses "all"
    els.browseGrid.innerHTML = cats.all.map(c => renderCategoryCard(c, true)).join("");

    // Hydrate Lucide icons inserted via data-lucide.
    hydrateLucide();
  }

  // ---------------------------
  // Interaction
  // ---------------------------
  function setActiveTab(tab) {
    state.activeTab = tab;

    [...els.feedTabs.querySelectorAll(".tabCard")].forEach(btn => {
      btn.classList.toggle("is-active", btn.dataset.tab === tab);
    });

    renderFeed().catch(console.error);
  }

  function setViewMode(mode) {
    state.viewMode = mode;
    els.listingWrap.dataset.mode = mode;
    [...els.viewMode.querySelectorAll(".segmented__btn")].forEach(btn => {
      btn.classList.toggle("is-active", btn.dataset.mode === mode);
    });
  }

  function toggleFavorite(itemId) {
    if (state.favorites.has(itemId)) state.favorites.delete(itemId);
    else state.favorites.add(itemId);
    saveFavorites();
  }

  function openBrowse() {
    els.browseMenu.classList.add("is-open");
    els.browseMenu.setAttribute("aria-hidden", "false");
  }

  function closeBrowse() {
    els.browseMenu.classList.remove("is-open");
    els.browseMenu.setAttribute("aria-hidden", "true");
  }

  function openModal() {
    els.modal.classList.add("is-open");
    els.modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    els.modal.classList.remove("is-open");
    els.modal.setAttribute("aria-hidden", "true");
  }

  // ---------------------------
  // Event wiring
  // ---------------------------
  function wireEvents() {
    els.feedTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".tabCard");
      if (!btn) return;
      setActiveTab(btn.dataset.tab);
    });

    els.viewMode.addEventListener("click", (e) => {
      const btn = e.target.closest(".segmented__btn");
      if (!btn) return;
      setViewMode(btn.dataset.mode);
    });

    els.listingRow.addEventListener("click", (e) => {
      const like = e.target.closest(".likeBtn");
      if (!like) return;
      const card = e.target.closest(".card");
      if (!card) return;
      toggleFavorite(card.dataset.id);
      like.classList.toggle("is-on");
    });

    els.premiumRow.addEventListener("click", (e) => {
      const like = e.target.closest(".likeBtn");
      if (!like) return;
      const card = e.target.closest(".card");
      if (!card) return;
      toggleFavorite(card.dataset.id);
      like.classList.toggle("is-on");
    });

    // Search (filter current feed)
    els.searchInput.addEventListener("input", () => {
      state.query = els.searchInput.value;
      renderFeed().catch(console.error);
    });

    els.startExploringBtn.addEventListener("click", () => {
      document.getElementById("personalized")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    // Browse menu
    els.browseBtn.addEventListener("click", openBrowse);
    els.browseClose.addEventListener("click", closeBrowse);
    els.browseMenu.addEventListener("click", (e) => {
      if (e.target === els.browseMenu) closeBrowse();
      // allow clicking outside panel
      if (e.target && e.target.classList.contains("browse")) closeBrowse();
    });

    // Chat modal
    els.chatFab.addEventListener("click", openModal);
    els.tryAiSearchBtn.addEventListener("click", openModal);
    els.modalClose.addEventListener("click", closeModal);
    els.modal.addEventListener("click", (e) => {
      const close = e.target.closest("[data-close='true']");
      if (close) closeModal();
    });

    // Esc key closes modal / browse
    window.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      closeModal();
      closeBrowse();
    });
  }

  // ---------------------------
  // Init
  // ---------------------------
  async function init() {
    loadFavorites();
    wireEvents();
    setViewMode(state.viewMode);

    await renderCategories();
    await renderPremium();
    await renderFeed();
  }

  init().catch(console.error);
})();
