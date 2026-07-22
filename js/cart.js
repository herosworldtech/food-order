const CART_KEY = 'chopnow_cart';
const USER_KEY = 'chopnow_user';

const Cart = {
  getItems() {
    try {
      const items = JSON.parse(localStorage.getItem(CART_KEY)) || [];
      const legacyIds = {
        'akara-pap': 'small-chops-box',
        'fura-nono': 'pineapple-juice',
        'egusi-pounded-yam': 'pounded-yam-egusi',
      };
      return items.map((item) => {
        const id = legacyIds[item.id] || item.id;
        const dish = getDishById(id);
        if (dish) {
          return { ...item, id: dish.id, name: dish.name, price: dish.price, image: dish.image };
        }
        return item;
      });
    } catch {
      return [];
    }
  },

  saveItems(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent('cartUpdated'));
  },

  add(dishId, qty = 1) {
    const dish = getDishById(dishId);
    if (!dish) return;
    const items = this.getItems();
    const existing = items.find((i) => i.id === dishId);
    if (existing) {
      existing.qty += qty;
    } else {
      items.push({
        id: dish.id,
        name: dish.name,
        price: dish.price,
        image: dish.image,
        qty,
      });
    }
    this.saveItems(items);
  },

  remove(dishId) {
    const items = this.getItems().filter((i) => i.id !== dishId);
    this.saveItems(items);
  },

  updateQty(dishId, qty) {
    const items = this.getItems();
    const item = items.find((i) => i.id === dishId);
    if (!item) return;
    if (qty <= 0) {
      this.remove(dishId);
      return;
    }
    item.qty = qty;
    this.saveItems(items);
  },

  clear() {
    localStorage.removeItem(CART_KEY);
    window.dispatchEvent(new CustomEvent('cartUpdated'));
  },

  count() {
    return this.getItems().reduce((sum, i) => sum + i.qty, 0);
  },

  subtotal() {
    return this.getItems().reduce((sum, i) => sum + i.price * i.qty, 0);
  },

  total() {
    const sub = this.subtotal();
    return sub > 0 ? sub + DELIVERY_FEE : 0;
  },
};

const User = {
  get() {
    try {
      const user = JSON.parse(localStorage.getItem(USER_KEY));
      return user ? this.normalize(user) : null;
    } catch {
      return null;
    }
  },

  normalize(user) {
    if (!user) return user;
    const badAvatar =
      !user.avatar ||
      user.avatar.includes('unsplash') ||
      user.avatar.includes('avatar.jpg') ||
      user.avatar.startsWith('http');
    if (badAvatar) user.avatar = DEFAULT_AVATAR;
    return user;
  },

  save(user) {
    const normalized = this.normalize({ ...user });
    localStorage.setItem(USER_KEY, JSON.stringify(normalized));
  },

  logout() {
    localStorage.removeItem(USER_KEY);
  },

  isLoggedIn() {
    return !!this.get();
  },
};

function showToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'fixed top-4 right-4 z-[100] flex flex-col gap-2';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  const bg = type === 'success' ? 'bg-brand-green' : type === 'error' ? 'bg-red-500' : type === 'info' ? 'bg-gray-800' : 'bg-gray-800';
  toast.className = `${bg} text-white px-5 py-3 rounded-xl shadow-lg text-sm font-medium animate-slide-in`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}
