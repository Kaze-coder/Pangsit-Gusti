import { ref, computed } from 'vue';
import defaultMenuData from '../data/menu.json';

const MENU_STORAGE_KEY = 'miegacoan_menu_data';

function normalizeMenuItem(item, index) {
  const stock = item.stock !== undefined ? Number(item.stock) : (item.isAvailable === false ? 0 : 35 + ((index * 7) % 30));
  const minStock = item.minStock !== undefined ? Number(item.minStock) : 10;
  return {
    ...item,
    stock,
    minStock,
    isAvailable: stock > 0 ? (item.isAvailable !== undefined ? item.isAvailable : true) : false,
  };
}

function loadMenu() {
  const cached = localStorage.getItem(MENU_STORAGE_KEY);
  if (cached) {
    try {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((item, idx) => normalizeMenuItem(item, idx));
      }
    } catch (e) {
      console.warn('Failed to parse cached menu data', e);
    }
  }
  return JSON.parse(JSON.stringify(defaultMenuData)).map((item, idx) => normalizeMenuItem(item, idx));
}

const menuItems = ref(loadMenu());
const isMenuLoading = ref(false);

function saveMenu() {
  localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(menuItems.value));
}

// Fetch live menu from MySQL backend
export async function fetchMenuFromApi() {
  try {
    isMenuLoading.value = true;
    const res = await fetch('/api/menu');
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        menuItems.value = json.data;
        saveMenu();
      }
    }
  } catch (err) {
    // Backend offline / fallback to local storage
    console.warn('[useMenu] Backend MySQL API not reachable, using local storage.');
  } finally {
    isMenuLoading.value = false;
  }
}

// Initial fetch on module load
if (typeof window !== 'undefined') {
  fetchMenuFromApi();
}

export function useMenu() {
  const categories = [
    { id: 'all', name: 'Semua Menu', icon: 'all' },
    { id: 'mie', name: 'Mie Pedas & Gurih', icon: 'mie' },
    { id: 'dimsum', name: 'Dimsum Renyah', icon: 'dimsum' },
    { id: 'minuman', name: 'Minuman Segar', icon: 'minuman' },
  ];

  const allItems = computed(() => menuItems.value);

  const getItemsByCategory = (catId) => {
    if (!catId || catId === 'all') return menuItems.value;
    return menuItems.value.filter((item) => item.category === catId);
  };

  const getItemById = (id) => {
    return menuItems.value.find((item) => item.id === id);
  };

  // CRUD Operations
  const addMenuItem = (itemData) => {
    const name = (itemData.name || '').trim();
    if (!name) return { success: false, message: 'Nama menu tidak boleh kosong.' };

    const basePrice = Math.max(0, Number(itemData.basePrice || 0));
    const stock = Math.max(0, Number(itemData.stock || 40));
    const minStock = Math.max(1, Number(itemData.minStock || 10));
    const id = (itemData.id || name.toLowerCase().replace(/[^a-z0-9]+/g, '-')) + '-' + Date.now().toString(36);

    const newItem = {
      id,
      name,
      category: itemData.category || 'mie',
      basePrice,
      stock,
      minStock,
      description: itemData.description || 'Menu lezat racikan spesial Pangsit Gusti.',
      image: itemData.image || '/background/gacoan.png',
      hasLevels: Boolean(itemData.hasLevels),
      levels: itemData.hasLevels ? [
        { level: 0, name: 'Level 0 (Tanpa Cabai)', priceAdd: 0, spicyCount: 0 },
        { level: 1, name: 'Level 1 (Sedang)', priceAdd: 0, spicyCount: 1 },
        { level: 2, name: 'Level 2 (Pedas)', priceAdd: 0, spicyCount: 2 },
        { level: 3, name: 'Level 3 (Super Pedas)', priceAdd: 0, spicyCount: 3 },
      ] : [],
      isAvailable: stock > 0,
      popular: Boolean(itemData.popular),
    };

    menuItems.value.unshift(newItem);
    saveMenu();

    // Sync to MySQL in background
    fetch('/api/menu', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newItem),
    }).catch(err => console.warn('[useMenu] Failed to sync addMenuItem to MySQL:', err));

    return { success: true, item: newItem };
  };

  const updateMenuItem = (id, fields) => {
    const idx = menuItems.value.findIndex((i) => i.id === id);
    if (idx !== -1) {
      const current = menuItems.value[idx];
      const updated = {
        ...current,
        ...fields,
        basePrice: fields.basePrice !== undefined ? Math.max(0, Number(fields.basePrice)) : current.basePrice,
        stock: fields.stock !== undefined ? Math.max(0, Number(fields.stock)) : current.stock,
        minStock: fields.minStock !== undefined ? Math.max(1, Number(fields.minStock)) : current.minStock,
      };

      if (updated.stock === 0) {
        updated.isAvailable = false;
      }

      menuItems.value[idx] = updated;
      saveMenu();

      // Sync to MySQL in background
      fetch(`/api/menu/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      }).catch(err => console.warn('[useMenu] Failed to sync updateMenuItem to MySQL:', err));

      return { success: true, item: updated };
    }
    return { success: false, message: 'Menu tidak ditemukan.' };
  };

  const deleteMenuItem = (id) => {
    menuItems.value = menuItems.value.filter((i) => i.id !== id);
    saveMenu();

    // Sync to MySQL in background
    fetch(`/api/menu/${id}`, {
      method: 'DELETE',
    }).catch(err => console.warn('[useMenu] Failed to sync deleteMenuItem to MySQL:', err));

    return { success: true };
  };

  // Stock / Inventory Operations
  const updateStock = (id, newStock) => {
    const item = menuItems.value.find((i) => i.id === id);
    if (item) {
      item.stock = Math.max(0, Number(newStock));
      item.isAvailable = item.stock > 0;
      saveMenu();

      // Sync to MySQL in background
      fetch(`/api/stock/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stock: item.stock }),
      }).catch(err => console.warn('[useMenu] Failed to sync updateStock to MySQL:', err));

      return { success: true, item };
    }
    return { success: false };
  };

  const adjustStock = (id, delta) => {
    const item = menuItems.value.find((i) => i.id === id);
    if (item) {
      item.stock = Math.max(0, Number(item.stock || 0) + Number(delta));
      item.isAvailable = item.stock > 0;
      saveMenu();

      // Sync to MySQL in background
      fetch('/api/stock/adjust', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, delta }),
      }).catch(err => console.warn('[useMenu] Failed to sync adjustStock to MySQL:', err));

      return { success: true, item };
    }
    return { success: false };
  };

  const bulkRestock = (target = 50) => {
    menuItems.value.forEach((item) => {
      if ((item.stock || 0) <= (item.minStock || 10)) {
        item.stock = Math.max(item.stock || 0, target);
        item.isAvailable = true;
      }
    });
    saveMenu();

    // Sync to MySQL in background
    fetch('/api/stock/bulk-restock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ target }),
    }).catch(err => console.warn('[useMenu] Failed to sync bulkRestock to MySQL:', err));

    return { success: true };
  };

  const decrementStock = (id, qty = 1) => {
    const item = menuItems.value.find((i) => i.id === id);
    if (item) {
      item.stock = Math.max(0, (item.stock || 0) - Number(qty));
      if (item.stock === 0) {
        item.isAvailable = false;
      }
      saveMenu();

      // Sync to MySQL in background
      fetch('/api/stock/adjust', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, delta: -qty }),
      }).catch(err => console.warn('[useMenu] Failed to sync decrementStock to MySQL:', err));
    }
  };

  const toggleAvailability = (id) => {
    const item = menuItems.value.find((i) => i.id === id);
    if (item) {
      item.isAvailable = !item.isAvailable;
      if (item.isAvailable && item.stock === 0) {
        item.stock = 25;
      }
      saveMenu();

      // Sync to MySQL in background
      fetch(`/api/stock/toggle/${id}`, {
        method: 'POST',
      }).catch(err => console.warn('[useMenu] Failed to sync toggleAvailability to MySQL:', err));
    }
  };

  const updatePrice = (id, newBasePrice) => {
    const item = menuItems.value.find((i) => i.id === id);
    if (item && newBasePrice > 0) {
      item.basePrice = Number(newBasePrice);
      saveMenu();

      // Sync to MySQL in background
      fetch(`/api/menu/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ basePrice: item.basePrice }),
      }).catch(err => console.warn('[useMenu] Failed to sync updatePrice to MySQL:', err));
      return { success: true, item };
    }
    return { success: false };
  };

  const resetToDefault = () => {
    menuItems.value = JSON.parse(JSON.stringify(defaultMenuData)).map((item, idx) =>
      normalizeMenuItem(item, idx)
    );
    saveMenu();

    // Sync all default items to MySQL
    for (const item of menuItems.value) {
      fetch(`/api/menu/${item.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item),
      }).catch(() => {});
    }

    return { success: true };
  };

  return {
    menuItems: allItems,
    categories,
    isMenuLoading,
    fetchMenu: fetchMenuFromApi,
    getItemsByCategory,
    getItemById,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    updateStock,
    adjustStock,
    bulkRestock,
    decrementStock,
    toggleAvailability,
    updatePrice,
    resetToDefault,
  };
}
