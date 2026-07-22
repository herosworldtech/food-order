function renderSidebar(activePage) {
  const pages = [
    { id: 'home', page: 'home', icon: 'home', label: 'Home' },
    { id: 'favorites', page: 'favorites', icon: 'heart', label: 'Favourites' },
    { id: 'orders', page: 'orders', icon: 'orders', label: 'Orders' },
    { id: 'profile', page: 'profile', icon: 'profile', label: 'Profile' },
    { id: 'help', page: 'help', icon: 'help', label: 'Help' },
  ];

  const icons = {
    home: '<path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"/>',
    heart: '<path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"/>',
    orders: '<path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/>',
    profile: '<path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"/>',
    help: '<path stroke-linecap="round" stroke-linejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z"/>',
    logout: '<path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75"/>',
  };

  return `
    <aside class="hidden lg:flex flex-col items-center w-[72px] xl:w-[80px] bg-white border-r border-gray-100 py-6 shrink-0">
      <a href="${route('home')}" class="mb-8">
        <div class="w-10 h-10 bg-brand-green rounded-xl flex items-center justify-center">
          <span class="text-white font-bold text-lg">C</span>
        </div>
      </a>
      <nav class="flex flex-col items-center gap-2 flex-1">
        ${pages
          .map(
            (p) => `
          <a href="${route(p.page)}" title="${p.label}"
             class="sidebar-link w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 ${activePage === p.id ? 'bg-brand-green text-white shadow-md shadow-green-200' : 'text-gray-400 hover:bg-gray-50 hover:text-gray-600'}">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">${icons[p.icon]}</svg>
          </a>`
          )
          .join('')}
      </nav>
      <a href="${route('login')}" id="sidebar-logout" title="Sign out"
         class="w-11 h-11 rounded-xl flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all">
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">${icons.logout}</svg>
      </a>
    </aside>
  `;
}

function renderMobileNav(activePage) {
  const items = [
    { id: 'home', page: 'home', label: 'Home', icon: 'M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75' },
    { id: 'favorites', page: 'favorites', label: 'Saved', icon: 'M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z' },
    { id: 'orders', page: 'orders', label: 'Orders', icon: 'M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z' },
    { id: 'profile', page: 'profile', label: 'Profile', icon: 'M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z' },
  ];

  return `
    <nav class="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-50 px-2 pb-safe">
      <div class="flex justify-around items-center h-16 max-w-lg mx-auto">
        ${items
          .map(
            (item) => `
          <a href="${route(item.page)}" class="flex flex-col items-center gap-0.5 px-3 py-1 ${activePage === item.id ? 'text-brand-green' : 'text-gray-400'}">
            <svg class="w-6 h-6" fill="${activePage === item.id ? 'currentColor' : 'none'}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="${activePage === item.id ? '0' : '1.8'}">
              <path stroke-linecap="round" stroke-linejoin="round" d="${item.icon}"/>
            </svg>
            <span class="text-[10px] font-medium">${item.label}</span>
          </a>`
          )
          .join('')}
        <button type="button" id="mobile-cart-btn" class="flex flex-col items-center gap-0.5 px-3 py-1 text-gray-400 relative">
          <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z"/>
          </svg>
          <span class="text-[10px] font-medium">Cart</span>
          <span id="mobile-cart-badge" class="absolute top-0 right-1 w-4 h-4 bg-brand-green text-white text-[9px] font-bold rounded-full flex items-center justify-center hidden">0</span>
        </button>
      </div>
    </nav>
  `;
}

function renderOrderPanel(options = {}) {
  const { editable = true, showCheckout = true } = options;
  const user = User.get();
  const displayName = user ? user.name : 'Guest User';
  const avatar = asset(user?.avatar || DEFAULT_AVATAR);

  return `
    <aside id="order-panel" class="order-panel hidden xl:flex flex-col w-[340px] 2xl:w-[380px] bg-white border-l border-gray-100 shrink-0">
      <div class="flex items-center justify-end gap-3 px-6 pt-6 pb-4">
        <a href="${route('profile')}" class="flex items-center gap-2 group">
          <img src="${avatar}" alt="${displayName}" class="w-10 h-10 rounded-full object-cover ring-2 ring-gray-100 group-hover:ring-brand-green transition-all" onerror="this.onerror=null;this.src='${asset('images/default-avatar.svg')}'">
          <span class="text-sm font-semibold text-gray-800 hidden 2xl:block">${displayName.split(' ')[0]}</span>
        </a>
        <button type="button" id="cart-bag-btn" class="relative w-11 h-11 bg-brand-yellow/20 rounded-xl flex items-center justify-center hover:bg-brand-yellow/30 transition-colors">
          <svg class="w-5 h-5 text-brand-yellow-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z"/>
          </svg>
          <span id="cart-badge" class="absolute -top-1 -right-1 w-5 h-5 bg-brand-green text-white text-[10px] font-bold rounded-full flex items-center justify-center">0</span>
        </button>
      </div>

      <div class="px-6 pb-2 flex items-center justify-between">
        <h2 class="text-xl font-bold text-gray-900">My order</h2>
        ${editable ? `<a href="${route('checkout')}" class="w-8 h-8 flex items-center justify-center text-brand-yellow-dark hover:bg-brand-yellow/10 rounded-lg transition-colors" title="Edit order">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125"/>
          </svg>
        </a>` : ''}
      </div>

      <div id="cart-items" class="flex-1 overflow-y-auto px-6 space-y-4 cart-scroll"></div>

      <div class="px-6 py-4 space-y-4 border-t border-gray-50 mt-auto">
        <div class="bg-brand-yellow/15 rounded-2xl p-4 flex items-start gap-3">
          <div class="w-9 h-9 bg-brand-yellow/30 rounded-xl flex items-center justify-center shrink-0">
            <svg class="w-4 h-4 text-brand-yellow-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/>
              <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"/>
            </svg>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800">Delivery to Victoria Island</p>
            <p class="text-xs text-gray-500 mt-0.5">${DEFAULT_DELIVERY_TIME} · ${formatNaira(DELIVERY_FEE)} fee</p>
          </div>
        </div>

        <div class="flex items-center justify-between">
          <span class="text-gray-500 font-medium">Total Amount:</span>
          <span id="cart-total" class="text-2xl font-bold text-gray-900">${formatNaira(0)}</span>
        </div>

        ${
          showCheckout
            ? `<a href="${route('checkout')}" id="checkout-btn" class="block w-full bg-brand-green hover:bg-brand-green-dark text-white text-center font-semibold py-4 rounded-2xl transition-all shadow-lg shadow-green-200/50 hover:shadow-green-300/50 active:scale-[0.98]">
          Checkout
        </a>`
            : ''
        }
      </div>
    </aside>
  `;
}

function renderCartDrawer() {
  return `
    <div id="cart-drawer-overlay" class="fixed inset-0 bg-black/40 z-[60] hidden xl:hidden opacity-0 transition-opacity duration-300"></div>
    <div id="cart-drawer" class="fixed bottom-0 left-0 right-0 z-[70] bg-white rounded-t-3xl shadow-2xl transform translate-y-full transition-transform duration-300 xl:hidden max-h-[85vh] flex flex-col">
      <div class="flex justify-center pt-3 pb-2">
        <div class="w-10 h-1 bg-gray-200 rounded-full"></div>
      </div>
      <div class="px-6 pb-2 flex items-center justify-between">
        <h2 class="text-xl font-bold text-gray-900">My order</h2>
        <button type="button" id="close-cart-drawer" class="w-8 h-8 flex items-center justify-center text-gray-400 hover:bg-gray-100 rounded-lg">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
      <div id="drawer-cart-items" class="flex-1 overflow-y-auto px-6 space-y-4 cart-scroll"></div>
      <div class="px-6 py-4 border-t border-gray-100 space-y-3 pb-24">
        <div class="flex items-center justify-between">
          <span class="text-gray-500">Total:</span>
          <span id="drawer-cart-total" class="text-xl font-bold">${formatNaira(0)}</span>
        </div>
        <a href="${route('checkout')}" class="block w-full bg-brand-green text-white text-center font-semibold py-3.5 rounded-2xl">Checkout</a>
      </div>
    </div>
  `;
}

function renderDishCard(dish) {
  return `
    <article class="dish-card group cursor-pointer" data-dish-id="${dish.id}">
      <div class="relative overflow-hidden rounded-2xl mb-3 aspect-[4/3] bg-gray-100">
        <img src="${asset(dish.image)}" alt="${dish.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" onerror="this.onerror=null;this.src='${asset('images/jollof-chicken.jpg')}'">
        <button type="button" class="add-to-cart-btn absolute bottom-3 right-3 w-9 h-9 bg-white/95 backdrop-blur rounded-xl flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-all hover:bg-brand-green hover:text-white" data-id="${dish.id}" aria-label="Add to cart">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"/></svg>
        </button>
      </div>
      <h3 class="font-semibold text-gray-900 text-[15px] leading-snug mb-1.5 line-clamp-2">${dish.name}</h3>
      <div class="flex items-center gap-1.5 text-sm text-gray-500">
        <svg class="w-4 h-4 text-brand-yellow" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
        <span class="font-medium text-gray-700">${dish.rating}</span>
        <span class="text-gray-300">·</span>
        <span>${dish.restaurant}</span>
        <span class="text-gray-300">·</span>
        <span>${dish.type}</span>
      </div>
    </article>
  `;
}

function renderCategoryPill(cat, active) {
  const isActive = active === cat.id;
  return `
    <button type="button" data-category="${cat.id}"
      class="category-pill shrink-0 flex flex-col items-center gap-2 px-5 py-3 rounded-2xl border-2 transition-all duration-200 min-w-[88px]
      ${isActive ? 'border-brand-green bg-brand-green/5 shadow-sm' : 'border-transparent bg-white hover:border-gray-200 hover:shadow-sm'}">
      <span class="text-2xl">${cat.icon}</span>
      <span class="text-sm font-medium ${isActive ? 'text-brand-green' : 'text-gray-600'}">${cat.name}</span>
    </button>
  `;
}

function initCartUI() {
  function renderCartItems(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const items = Cart.getItems();

    if (items.length === 0) {
      container.innerHTML = `
        <div class="text-center py-10 text-gray-400">
          <svg class="w-12 h-12 mx-auto mb-3 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z"/>
          </svg>
          <p class="text-sm">Your cart is empty</p>
          <a href="${route('menu')}" class="text-brand-green text-sm font-medium mt-2 inline-block hover:underline">Browse menu</a>
        </div>`;
      return;
    }

    container.innerHTML = items
      .map(
        (item) => `
      <div class="flex items-center gap-3 cart-item" data-id="${item.id}">
        <img src="${asset(item.image)}" alt="${item.name}" class="w-14 h-14 rounded-xl object-cover shrink-0" onerror="this.onerror=null;this.src='${asset('images/jollof-chicken.jpg')}'">
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium text-gray-800 truncate">${item.qty} × ${item.name}</p>
          <p class="text-sm font-semibold text-gray-900 mt-0.5">${formatNaira(item.price * item.qty)}</p>
        </div>
        <div class="flex items-center gap-1 shrink-0">
          <button type="button" class="qty-minus w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200" data-id="${item.id}">−</button>
          <span class="w-6 text-center text-sm font-medium">${item.qty}</span>
          <button type="button" class="qty-plus w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200" data-id="${item.id}">+</button>
        </div>
      </div>`
      )
      .join('');
  }

  function updateCartDisplay() {
    const count = Cart.count();
    const total = Cart.total();

    ['cart-badge', 'mobile-cart-badge'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.textContent = count;
      el.classList.toggle('hidden', count === 0);
    });

    ['cart-total', 'drawer-cart-total'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = formatNaira(total);
    });

    renderCartItems('cart-items');
    renderCartItems('drawer-cart-items');

    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
      checkoutBtn.classList.toggle('opacity-50', count === 0);
      checkoutBtn.classList.toggle('pointer-events-none', count === 0);
    }
  }

  updateCartDisplay();
  window.addEventListener('cartUpdated', updateCartDisplay);

  document.addEventListener('click', (e) => {
    if (e.target.closest('.add-to-cart-btn')) {
      e.stopPropagation();
      const btn = e.target.closest('.add-to-cart-btn');
      Cart.add(btn.dataset.id);
      showToast('Added to your order');
    }

    if (e.target.closest('.qty-minus')) {
      const id = e.target.closest('.qty-minus').dataset.id;
      const item = Cart.getItems().find((i) => i.id === id);
      if (item) Cart.updateQty(id, item.qty - 1);
    }

    if (e.target.closest('.qty-plus')) {
      const id = e.target.closest('.qty-plus').dataset.id;
      const item = Cart.getItems().find((i) => i.id === id);
      if (item) Cart.updateQty(id, item.qty + 1);
    }

    if (e.target.closest('.dish-card') && !e.target.closest('.add-to-cart-btn')) {
      const id = e.target.closest('.dish-card').dataset.dishId;
      window.location.href = `${route('dish')}?id=${id}`;
    }
  });

  const openDrawer = () => {
    const overlay = document.getElementById('cart-drawer-overlay');
    const drawer = document.getElementById('cart-drawer');
    if (!overlay || !drawer) return;
    overlay.classList.remove('hidden');
    requestAnimationFrame(() => {
      overlay.classList.remove('opacity-0');
      drawer.classList.remove('translate-y-full');
    });
  };

  const closeDrawer = () => {
    const overlay = document.getElementById('cart-drawer-overlay');
    const drawer = document.getElementById('cart-drawer');
    if (!overlay || !drawer) return;
    overlay.classList.add('opacity-0');
    drawer.classList.add('translate-y-full');
    setTimeout(() => overlay.classList.add('hidden'), 300);
  };

  document.getElementById('mobile-cart-btn')?.addEventListener('click', openDrawer);
  document.getElementById('cart-bag-btn')?.addEventListener('click', () => {
    if (Cart.count() === 0) {
      showToast('Your cart is empty');
      return;
    }
    window.location.href = route('checkout');
  });
  document.getElementById('close-cart-drawer')?.addEventListener('click', closeDrawer);
  document.getElementById('cart-drawer-overlay')?.addEventListener('click', closeDrawer);

  document.getElementById('sidebar-logout')?.addEventListener('click', (e) => {
    if (User.isLoggedIn()) {
      e.preventDefault();
      User.logout();
      showToast('Signed out successfully');
      setTimeout(() => (window.location.href = route('login')), 800);
    }
  });
}

function initTailwindConfig() {
  return `
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            brand: {
              green: '#22C55E',
              'green-dark': '#16A34A',
              'green-light': '#DCFCE7',
              yellow: '#FBBF24',
              'yellow-dark': '#D97706',
            }
          },
          fontFamily: {
            sans: ['Inter', 'system-ui', 'sans-serif'],
          },
          animation: {
            'slide-in': 'slideIn 0.3s ease-out',
          },
          keyframes: {
            slideIn: {
              '0%': { transform: 'translateX(100%)', opacity: '0' },
              '100%': { transform: 'translateX(0)', opacity: '1' },
            }
          }
        }
      }
    }
  `;
}
