/* ==========================================================================
   De'Flora Café — Vanilla JS Application Controller
   Handles Menu Filtering, Variant Toggles, Order Bag State, Lightbox & Forms
   ========================================================================== */

(function () {
  "use strict";

  // Application State (replacing React useState hooks)
  const state = {
    activeCategory: "all",
    dietFilter: "all", // 'all' | 'veg' | 'nonveg'
    searchQuery: "",
    pastaSelections: {
      "ps-1": "veg",
      "ps-2": "veg",
      "ps-3": "veg"
    },
    burgerCheeseAddons: {}, // { 'bg-1': true/false }
    cart: JSON.parse(localStorage.getItem("deflora_cart") || "[]")
  };

  // DOM References
  const menuGrid = document.getElementById("menuGrid");
  const categoryTabsEl = document.getElementById("categoryTabs");
  const searchInput = document.getElementById("menuSearchInput");
  const dietButtons = document.querySelectorAll(".diet-btn");
  const cartBadge = document.getElementById("cartBadge");
  const cartItemsContainer = document.getElementById("cartItemsContainer");
  const billSubtotalEl = document.getElementById("billSubtotal");
  const billGstEl = document.getElementById("billGst");
  const billTotalEl = document.getElementById("billTotal");
  const orderDrawer = document.getElementById("orderDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const galleryGrid = document.getElementById("galleryGrid");
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const toastEl = document.getElementById("toast");

  // Toast Helper
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2600);
  }

  // Persist & Update Order Bag UI
  function saveCart() {
    localStorage.setItem("deflora_cart", JSON.stringify(state.cart));
    renderCart();
  }

  function addToCart(itemPayload) {
    const existing = state.cart.find((entry) => entry.key === itemPayload.key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ ...itemPayload, qty: 1 });
    }
    saveCart();
    showToast(`Added "${itemPayload.label}" to your order bag`);
  }

  function updateCartQty(key, delta) {
    const idx = state.cart.findIndex((entry) => entry.key === key);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    saveCart();
  }

  function renderCart() {
    const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    if (cartBadge) cartBadge.textContent = totalCount;

    if (!cartItemsContainer) return;
    if (state.cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div style="text-align:center; padding: 2.5rem 1rem; color: var(--text-muted);">
          <p style="font-size: 2rem; margin-bottom: 0.5rem;">☕</p>
          <p style="font-weight: 600; color: var(--text-dark);">Your café bag is empty</p>
          <p style="font-size: 0.86rem; margin-top: 0.35rem;">Tap <strong>+ Add</strong> on any burger, pizza, coffee, or shake from the menu.</p>
        </div>
      `;
    } else {
      cartItemsContainer.innerHTML = state.cart
        .map(
          (item) => `
          <div class="cart-item">
            <div>
              <strong style="color: var(--text-dark); font-size: 0.94rem;">${item.label}</strong>
              <div style="font-size: 0.8rem; color: var(--text-muted);">₹${item.price} each</div>
            </div>
            <div style="display:flex; align-items:center; gap:0.75rem;">
              <div class="qty-controls">
                <button type="button" class="qty-btn" data-qty-key="${item.key}" data-delta="-1" aria-label="Decrease quantity">−</button>
                <span style="font-weight:700; font-size:0.88rem;">${item.qty}</span>
                <button type="button" class="qty-btn" data-qty-key="${item.key}" data-delta="1" aria-label="Increase quantity">+</button>
              </div>
              <strong style="min-width:48px; text-align:right; color:var(--text-dark);">₹${item.price * item.qty}</strong>
            </div>
          </div>
        `
        )
        .join("");
    }

    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const gst = Math.round(subtotal * 0.05);
    const grandTotal = subtotal + gst;

    if (billSubtotalEl) billSubtotalEl.textContent = `₹${subtotal}`;
    if (billGstEl) billGstEl.textContent = `₹${gst}`;
    if (billTotalEl) billTotalEl.textContent = `₹${grandTotal}`;
  }

  // Render Category Tabs
  function renderCategoryTabs() {
    if (!categoryTabsEl) return;
    const allTab = `<button type="button" class="cat-tab ${state.activeCategory === "all" ? "active" : ""}" data-cat="all">All Categories (12)</button>`;
    const tabs = MENU_CATEGORIES.map(
      (cat) => `
      <button type="button" class="cat-tab ${state.activeCategory === cat.id ? "active" : ""}" data-cat="${cat.id}">
        ${cat.icon} ${cat.title}
      </button>
    `
    ).join("");
    categoryTabsEl.innerHTML = allTab + tabs;
  }

  // Render Filtered Menu Categories & Interactive Controls
  function renderMenu() {
    if (!menuGrid) return;
    const query = state.searchQuery.trim().toLowerCase();

    const filteredCategories = MENU_CATEGORIES.filter(
      (cat) => state.activeCategory === "all" || cat.id === state.activeCategory
    )
      .map((cat) => {
        const matchingItems = cat.items.filter((item) => {
          const matchesQuery =
            !query ||
            item.name.toLowerCase().includes(query) ||
            item.note.toLowerCase().includes(query) ||
            cat.title.toLowerCase().includes(query);

          if (!matchesQuery) return false;
          if (state.dietFilter === "all") return true;
          if (item.diet === "both") return true;
          return item.diet === state.dietFilter;
        });
        return { ...cat, items: matchingItems };
      })
      .filter((cat) => cat.items.length > 0);

    if (filteredCategories.length === 0) {
      menuGrid.innerHTML = `
        <div class="menu-empty-state" style="grid-column: 1 / -1;">
          <h3 style="font-family: var(--font-display); color: var(--text-dark); margin-bottom: 0.4rem;">No matching dishes found</h3>
          <p style="color: var(--text-muted); margin-bottom: 1rem;">Try clearing your search filter or switching back to All Categories.</p>
          <button type="button" class="btn btn-primary" id="resetFiltersBtn">Reset Menu Filters</button>
        </div>
      `;
      const resetBtn = document.getElementById("resetFiltersBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.activeCategory = "all";
          state.dietFilter = "all";
          state.searchQuery = "";
          if (searchInput) searchInput.value = "";
          dietButtons.forEach((b) => b.classList.toggle("active", b.dataset.diet === "all"));
          renderCategoryTabs();
          renderMenu();
        });
      }
      return;
    }

    menuGrid.innerHTML = filteredCategories
      .map((cat) => {
        const itemsHtml = cat.items
          .map((item) => {
            // Determine active diet & price for dual-option Pasta or Cheese-addon Burger
            let effectiveDiet = item.diet;
            let effectivePrice = item.price;
            let variantControls = "";

            if (item.diet === "both") {
              const selectedPastaType =
                state.dietFilter === "nonveg"
                  ? "nonveg"
                  : state.dietFilter === "veg"
                  ? "veg"
                  : state.pastaSelections[item.id] || "veg";
              effectiveDiet = selectedPastaType;
              effectivePrice = selectedPastaType === "nonveg" ? item.nonVegPrice : item.price;

              variantControls = `
                <div class="variant-toggle-group" role="group" aria-label="Choose Veg or Non-Veg">
                  <button type="button" class="variant-pill ${selectedPastaType === "veg" ? "active" : ""}" data-pasta-id="${item.id}" data-pasta-type="veg">Veg ₹${item.price}</button>
                  <button type="button" class="variant-pill ${selectedPastaType === "nonveg" ? "active" : ""}" data-pasta-id="${item.id}" data-pasta-type="nonveg">Non-Veg ₹${item.nonVegPrice}</button>
                </div>
              `;
            } else if (cat.supportsCheeseAddon) {
              const hasCheese = Boolean(state.burgerCheeseAddons[item.id]);
              if (hasCheese) effectivePrice += 19;
              variantControls = `
                <div class="variant-toggle-group">
                  <button type="button" class="variant-pill ${hasCheese ? "active" : ""}" data-cheese-id="${item.id}">
                    ${hasCheese ? "✓ Extra Cheese Added (+₹19)" : "+ Add Cheese (₹19)"}
                  </button>
                </div>
              `;
            }

            return `
              <li class="menu-item-row">
                <div class="item-info">
                  <div class="item-title-line">
                    <span class="diet-dot ${effectiveDiet}" title="${effectiveDiet === "veg" ? "Pure Veg" : "Non-Veg"}"></span>
                    <span class="item-name">${item.name}</span>
                  </div>
                  <span class="item-note">${item.note}</span>
                  ${variantControls}
                </div>
                <div class="item-actions">
                  <span class="item-price">₹${effectivePrice}</span>
                  <button type="button" class="add-btn" data-add-item="${item.id}" data-cat-id="${cat.id}">+ Add</button>
                </div>
              </li>
            `;
          })
          .join("");

        return `
          <article class="menu-category-card">
            <div>
              <div class="cat-banner">
                <div class="cat-banner-left">
                  <span class="cat-icon">${cat.icon}</span>
                  <h3>${cat.title}</h3>
                </div>
                <span class="cat-badge">${cat.badge}</span>
              </div>
              <ul class="menu-items-list">
                ${itemsHtml}
              </ul>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Render Gallery & Lightbox Triggers
  function renderGallery() {
    if (!galleryGrid || typeof GALLERY_ITEMS === "undefined") return;
    galleryGrid.innerHTML = GALLERY_ITEMS.map(
      (photo, index) => `
      <figure class="gallery-card" data-gallery-idx="${index}" tabindex="0" role="button" aria-label="View ${photo.title}">
        <img src="${photo.src}" alt="${photo.title}" loading="lazy" />
        <figcaption class="gallery-caption">
          <strong>${photo.title}</strong>
          <span>${photo.caption}</span>
        </figcaption>
      </figure>
    `
    ).join("");
  }

  function openLightbox(index) {
    const photo = GALLERY_ITEMS[index];
    if (!photo || !lightboxModal) return;
    lightboxImg.src = photo.src;
    lightboxImg.alt = photo.title;
    lightboxTitle.textContent = photo.title;
    lightboxDesc.textContent = photo.caption;
    lightboxModal.classList.add("is-open");
    lightboxModal.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove("is-open");
    lightboxModal.setAttribute("aria-hidden", "true");
  }

  // Drawer Open / Close
  function openDrawer() {
    if (!orderDrawer || !drawerBackdrop) return;
    orderDrawer.classList.add("is-open");
    drawerBackdrop.classList.add("is-open");
    orderDrawer.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    if (!orderDrawer || !drawerBackdrop) return;
    orderDrawer.classList.remove("is-open");
    drawerBackdrop.classList.remove("is-open");
    orderDrawer.setAttribute("aria-hidden", "true");
  }

  // Event Delegation for Menu Grid
  if (menuGrid) {
    menuGrid.addEventListener("click", (e) => {
      const pastaBtn = e.target.closest("[data-pasta-id]");
      if (pastaBtn) {
        const id = pastaBtn.dataset.pastaId;
        const type = pastaBtn.dataset.pastaType;
        state.pastaSelections[id] = type;
        renderMenu();
        return;
      }

      const cheeseBtn = e.target.closest("[data-cheese-id]");
      if (cheeseBtn) {
        const id = cheeseBtn.dataset.cheeseId;
        state.burgerCheeseAddons[id] = !state.burgerCheeseAddons[id];
        renderMenu();
        return;
      }

      const addBtn = e.target.closest("[data-add-item]");
      if (addBtn) {
        const itemId = addBtn.dataset.addItem;
        const catId = addBtn.dataset.catId;
        const category = MENU_CATEGORIES.find((c) => c.id === catId);
        const item = category && category.items.find((i) => i.id === itemId);
        if (!item) return;

        let label = item.name;
        let price = item.price;
        let key = item.id;

        if (item.diet === "both") {
          const pType =
            state.dietFilter === "nonveg"
              ? "nonveg"
              : state.dietFilter === "veg"
              ? "veg"
              : state.pastaSelections[item.id] || "veg";
          label = `${item.name} (${pType === "nonveg" ? "Non-Veg" : "Veg"})`;
          price = pType === "nonveg" ? item.nonVegPrice : item.price;
          key = `${item.id}-${pType}`;
        } else if (category.supportsCheeseAddon && state.burgerCheeseAddons[item.id]) {
          label = `${item.name} + Extra Cheese`;
          price = item.price + 19;
          key = `${item.id}-cheese`;
        }

        addToCart({ key, label, price });
      }
    });
  }

  // Category Tabs Click
  if (categoryTabsEl) {
    categoryTabsEl.addEventListener("click", (e) => {
      const tab = e.target.closest(".cat-tab");
      if (!tab) return;
      state.activeCategory = tab.dataset.cat;
      renderCategoryTabs();
      renderMenu();
    });
  }

  // Diet Filter Click
  dietButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.dietFilter = btn.dataset.diet;
      dietButtons.forEach((b) => b.classList.toggle("active", b === btn));
      renderMenu();
    });
  });

  // Search Input
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderMenu();
    });
  }

  // Cart Quantity Buttons & Copy Order Summary
  if (cartItemsContainer) {
    cartItemsContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-qty-key]");
      if (!btn) return;
      updateCartQty(btn.dataset.qtyKey, Number(btn.dataset.delta));
    });
  }

  const openCartBtn = document.getElementById("openCartBtn");
  const closeCartBtn = document.getElementById("closeCartBtn");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const copyOrderBtn = document.getElementById("copyOrderBtn");

  if (openCartBtn) openCartBtn.addEventListener("click", openDrawer);
  if (closeCartBtn) closeCartBtn.addEventListener("click", closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeDrawer);

  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      state.cart = [];
      saveCart();
      showToast("Order bag cleared");
    });
  }

  if (copyOrderBtn) {
    copyOrderBtn.addEventListener("click", () => {
      if (state.cart.length === 0) {
        showToast("Add items to your order bag first");
        return;
      }
      const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
      const gst = Math.round(subtotal * 0.05);
      const lines = [
        "De'Flora Café — Table / Takeaway Order",
        "--------------------------------------",
        ...state.cart.map((i) => `${i.qty}x ${i.label} — ₹${i.price * i.qty}`),
        "--------------------------------------",
        `Subtotal: ₹${subtotal}`,
        `GST (5%): ₹${gst}`,
        `Grand Total: ₹${subtotal + gst}`
      ].join("\n");

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lines).then(() => {
          showToast("Order summary copied! Paste on Instagram DM @de_flora_cafe");
        });
      } else {
        showToast("Order summary ready!");
      }
    });
  }

  // Gallery Lightbox Events
  if (galleryGrid) {
    galleryGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-gallery-idx]");
      if (card) openLightbox(Number(card.dataset.galleryIdx));
    });
  }

  const closeLightboxBtn = document.getElementById("closeLightboxBtn");
  if (closeLightboxBtn) closeLightboxBtn.addEventListener("click", closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  // Reservation Form Submission
  const bookingForm = document.getElementById("bookingForm");
  const bookingConfirmation = document.getElementById("bookingConfirmation");
  if (bookingForm && bookingConfirmation) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("guestName").value.trim();
      const guests = document.getElementById("guestCount").value;
      const date = document.getElementById("bookingDate").value;
      const time = document.getElementById("bookingTime").value;
      const occasion = document.getElementById("bookingOccasion").value;

      bookingConfirmation.innerHTML = `
        <strong>Table Reserved at De'Flora Café!</strong><br />
        Thank you, <strong>${name}</strong>. Your table for <strong>${guests}</strong> on <strong>${date}</strong> at <strong>${time}</strong> (${occasion}) is logged. We look forward to hosting you — <em>Eat Good, Feel Good!</em>
      `;
      bookingConfirmation.classList.add("is-visible");
      showToast("Table reservation confirmed!");
      bookingForm.reset();
    });
  }

  // Mobile Menu Toggle & Sticky Header Scroll State
  const mobileToggle = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");
  const siteHeader = document.getElementById("siteHeader");

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        mobileToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!siteHeader) return;
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
    },
    { passive: true }
  );

  // IntersectionObserver for Scroll Reveal Animations
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Escape key closes Drawer / Lightbox
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDrawer();
      closeLightbox();
    }
  });

  // Set default date in reservation form to today
  const dateInput = document.getElementById("bookingDate");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.value = today;
    dateInput.min = today;
  }

  // Initial Render
  renderCategoryTabs();
  renderMenu();
  renderGallery();
  renderCart();
})();
