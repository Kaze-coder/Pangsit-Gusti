import { ref, computed } from 'vue';
import { useMenu } from './useMenu';
import { getStaticQris, generateDynamicQris, generateQrisDataUrl, MERCHANT_INFO } from '../utils/qris';

const CART_STORAGE_KEY = 'miegacoan_cart_data';
const ORDERS_STORAGE_KEY = 'miegacoan_orders_data';

// Initial demo orders to populate Kasir and Admin dashboards realistically
const initialOrders = [
  {
    id: 'PG-849201',
    orderMode: 'dinein',
    tableNumber: '12',
    customerName: 'Bima Satria',
    customerPhone: '081234567890',
    items: [
      {
        cartItemId: 'item-1',
        name: 'Pangsit Gusti Spesial',
        level: 2,
        levelName: 'Level 2 (Pedas Manis)',
        price: 10500,
        qty: 2,
        notes: 'Pangsitnya dipisah ya',
      },
      {
        cartItemId: 'item-2',
        name: 'Udang Rambutan',
        level: null,
        levelName: null,
        price: 9500,
        qty: 1,
        notes: '',
      },
      {
        cartItemId: 'item-3',
        name: 'Es Gobak Sodor',
        level: null,
        levelName: null,
        price: 9500,
        qty: 2,
        notes: 'Es sedikit',
      },
    ],
    subtotal: 40000,
    tax: 4000,
    packagingFee: 0,
    total: 44000,
    paymentMethod: 'QRIS',
    paymentStatus: 'PAID',
    status: 'cooking',
    createdAt: new Date(Date.now() - 15 * 60000).toISOString(),
  },
  {
    id: 'PG-849195',
    orderMode: 'pickup',
    tableNumber: '',
    customerName: 'Siti Rahma',
    customerPhone: '085799881122',
    items: [
      {
        cartItemId: 'item-4',
        name: 'Mie Hompimpa',
        level: 1,
        levelName: 'Level 1 (Asin Gurih)',
        price: 10500,
        qty: 1,
        notes: '',
      },
      {
        cartItemId: 'item-5',
        name: 'Siomay Ayam Udang',
        level: null,
        levelName: null,
        price: 9500,
        qty: 2,
        notes: 'Saus sambal diperbanyak',
      },
      {
        cartItemId: 'item-6',
        name: 'Lemon Tea Ice',
        level: null,
        levelName: null,
        price: 6000,
        qty: 1,
        notes: '',
      },
    ],
    subtotal: 35500,
    tax: 3550,
    packagingFee: 2000,
    total: 41050,
    paymentMethod: 'GoPay',
    paymentStatus: 'PAID',
    status: 'ready',
    createdAt: new Date(Date.now() - 32 * 60000).toISOString(),
  },
  {
    id: 'PG-849180',
    orderMode: 'takeaway',
    tableNumber: '',
    customerName: 'Dimas Wicaksono',
    customerPhone: '081388776655',
    items: [
      {
        cartItemId: 'item-7',
        name: 'Mie Suit',
        level: null,
        levelName: 'Gurih Tidak Pedas',
        price: 10500,
        qty: 2,
        notes: 'Tidak pakai daun bawang',
      },
      {
        cartItemId: 'item-8',
        name: 'Pangsit Goreng',
        level: null,
        levelName: null,
        price: 10000,
        qty: 1,
        notes: '',
      },
      {
        cartItemId: 'item-9',
        name: 'Teh Tarik Ice',
        level: null,
        levelName: null,
        price: 6500,
        qty: 2,
        notes: '',
      },
    ],
    subtotal: 44000,
    tax: 4400,
    packagingFee: 2000,
    total: 50400,
    paymentMethod: 'ShopeePay',
    paymentStatus: 'PAID',
    status: 'completed',
    createdAt: new Date(Date.now() - 95 * 60000).toISOString(),
  },
];

function loadCart() {
  const cached = localStorage.getItem(CART_STORAGE_KEY);
  if (cached) {
    try {
      return JSON.parse(cached);
    } catch (e) {
      console.warn('Failed to parse cached cart', e);
    }
  }
  return [];
}

function loadOrders() {
  const cached = localStorage.getItem(ORDERS_STORAGE_KEY);
  if (cached) {
    try {
      return JSON.parse(cached);
    } catch (e) {
      console.warn('Failed to parse cached orders', e);
    }
  }
  return initialOrders;
}

const cart = ref(loadCart());
const orders = ref(loadOrders());
const isOrdersLoading = ref(false);

function saveCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart.value));
}

function saveOrders() {
  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders.value));
}

// Fetch live orders from MySQL backend
export async function fetchOrdersFromApi() {
  try {
    isOrdersLoading.value = true;
    const res = await fetch('/api/orders');
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        orders.value = json.data;
        saveOrders();
      }
    }
  } catch (err) {
    console.warn('[useOrders] MySQL backend API not reachable, using cached orders.');
  } finally {
    isOrdersLoading.value = false;
  }
}

// Module auto-fetch
if (typeof window !== 'undefined') {
  fetchOrdersFromApi();
}

export function useOrders() {
  // Cart operations
  const addToCart = (menuItem, selectedLevel = null, notes = '', qty = 1) => {
    const levelNumber = selectedLevel ? selectedLevel.level : null;
    const levelName = selectedLevel ? selectedLevel.name : '';
    const priceAdd = selectedLevel ? selectedLevel.priceAdd || 0 : 0;
    const finalPrice = menuItem.basePrice + priceAdd;

    const existing = cart.value.find(
      (c) =>
        c.menuItemId === menuItem.id &&
        c.level === levelNumber &&
        (c.notes || '').trim() === (notes || '').trim()
    );

    if (existing) {
      existing.qty += qty;
    } else {
      cart.value.push({
        cartItemId: `c_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        menuItemId: menuItem.id,
        id: menuItem.id,
        name: menuItem.name,
        category: menuItem.category,
        image: menuItem.image,
        level: levelNumber,
        levelName,
        price: finalPrice,
        qty,
        notes: notes.trim(),
      });
    }
    saveCart();
  };

  const updateCartQty = (cartItemId, delta) => {
    const index = cart.value.findIndex((c) => c.cartItemId === cartItemId);
    if (index !== -1) {
      cart.value[index].qty += delta;
      if (cart.value[index].qty <= 0) {
        cart.value.splice(index, 1);
      }
      saveCart();
    }
  };

  const removeFromCart = (cartItemId) => {
    cart.value = cart.value.filter((c) => c.cartItemId !== cartItemId);
    saveCart();
  };

  const clearCart = () => {
    cart.value = [];
    saveCart();
  };

  // Computeds for cart
  const cartCount = computed(() => {
    return cart.value.reduce((sum, item) => sum + item.qty, 0);
  });

  const cartSubtotal = computed(() => {
    return cart.value.reduce((sum, item) => sum + item.price * item.qty, 0);
  });

  const cartTax = computed(() => {
    return Math.round(cartSubtotal.value * 0.1); // PB1 10%
  });

  const calculateGrandTotal = (orderMode = 'pickup') => {
    const packaging = orderMode === 'takeaway' || orderMode === 'pickup' ? 2000 : 0;
    return cartSubtotal.value + cartTax.value + packaging;
  };

  // Order Placement
  const createOrder = async ({
    orderMode = 'pickup',
    tableNumber = '',
    customerName = 'Pelanggan Pangsit Gusti',
    customerPhone = '',
    paymentMethod = 'QRIS',
    customItems = null, // Can pass manual items from POS Kasir
  }) => {
    const itemsToOrder = customItems || [...cart.value];
    if (itemsToOrder.length === 0) return null;

    const subtotal = itemsToOrder.reduce((sum, i) => sum + i.price * i.qty, 0);
    const tax = Math.round(subtotal * 0.1);
    const packagingFee = orderMode === 'takeaway' || orderMode === 'pickup' ? 2000 : 0;
    const total = subtotal + tax + packagingFee;

    const orderId = `PG-${Math.floor(100000 + Math.random() * 900000)}`;
    const isQrisFamily = paymentMethod === 'QRIS' || paymentMethod === 'GoPay' || paymentMethod === 'ShopeePay';

    const paymentStatus = isQrisFamily || paymentMethod === 'Cash' ? 'PENDING' : 'PAID';
    const status = isQrisFamily ? 'waiting_payment' : 'confirmed';

    // Generate local QRIS metadata immediately for zero-lag display (Dynamic with pre-filled amount)
    let qrisData = null;
    if (isQrisFamily) {
      const qrisInfo = generateDynamicQris({ amount: total, orderId });
      let qrImageUrl = '';
      try {
        qrImageUrl = await generateQrisDataUrl(qrisInfo.rawString);
      } catch (e) {
        console.warn('[useOrders] Failed to generate local QR data URL', e);
      }
      qrisData = {
        ...qrisInfo,
        qrImageUrl,
      };
    }

    const newOrder = {
      id: orderId,
      orderMode,
      tableNumber: orderMode === 'dinein' ? tableNumber : '',
      customerName: customerName.trim() || 'Pelanggan Pangsit Gusti',
      customerPhone: customerPhone.trim(),
      items: itemsToOrder,
      subtotal,
      tax,
      packagingFee,
      total,
      paymentMethod,
      paymentStatus,
      status,
      qrisPayload: qrisData ? qrisData.rawString : null,
      paymentProof: null,
      qrisData,
      createdAt: new Date().toISOString(),
    };

    orders.value.unshift(newOrder);
    saveOrders();

    // Decrement stock for ordered items in inventory locally
    const { decrementStock } = useMenu();
    itemsToOrder.forEach((it) => {
      const itemId = it.menuItemId || it.id;
      if (itemId) {
        decrementStock(itemId, it.qty || 1);
      }
    });

    if (!customItems) {
      clearCart();
    }

    // Sync to MySQL in background
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: orderId,
          orderMode,
          tableNumber,
          customerName,
          customerPhone,
          items: itemsToOrder,
          paymentMethod,
        }),
      });

      if (res.ok) {
        const json = await res.json();
        if (json.success && json.order) {
          const idx = orders.value.findIndex((o) => o.id === orderId);
          if (idx !== -1) {
            orders.value[idx] = {
              ...orders.value[idx],
              ...json.order,
              qrisData: json.qrisData || orders.value[idx].qrisData,
            };
            saveOrders();
            return orders.value[idx];
          }
        }
      }
    } catch (err) {
      console.warn('[useOrders] Failed to sync order to MySQL:', err);
    }

    return newOrder;
  };

  const updateOrderStatus = (orderId, newStatus) => {
    const order = orders.value.find((o) => o.id === orderId);
    if (order) {
      order.status = newStatus;
      if (newStatus === 'completed' || newStatus === 'ready') {
        order.paymentStatus = 'PAID';
      }
      saveOrders();

      // Sync status to MySQL in background
      fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      }).catch((err) => console.warn('[useOrders] Failed to sync order status to MySQL:', err));
    }
  };

  const updatePaymentStatus = (orderId, newPaymentStatus) => {
    const order = orders.value.find((o) => o.id === orderId);
    if (order) {
      order.paymentStatus = newPaymentStatus;
      if (newPaymentStatus === 'PAID' && order.status === 'waiting_payment') {
        order.status = 'confirmed';
      }
      saveOrders();

      fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentStatus: newPaymentStatus }),
      }).catch(() => {});
    }
  };

  // Confirm payment in backend and local state
  const confirmPayment = async (orderId) => {
    const order = orders.value.find((o) => o.id === orderId);
    if (order) {
      order.paymentStatus = 'PAID';
      if (order.status === 'waiting_payment') {
        order.status = 'confirmed';
      }
      saveOrders();
    }

    try {
      const res = await fetch(`/api/orders/${orderId}/confirm-payment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.order) {
          const idx = orders.value.findIndex((o) => o.id === orderId);
          if (idx !== -1) {
            orders.value[idx] = {
              ...orders.value[idx],
              ...json.order,
            };
            saveOrders();
            return { success: true, order: orders.value[idx] };
          }
        }
      }
    } catch (err) {
      console.warn('[useOrders] confirmPayment API error:', err);
    }
    return { success: true, order };
  };

  // Upload proof of payment
  const uploadPaymentProof = async (orderId, proofImage) => {
    const order = orders.value.find((o) => o.id === orderId);
    if (order) {
      order.paymentProof = proofImage;
      saveOrders();
    }

    try {
      const res = await fetch(`/api/orders/${orderId}/upload-proof`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ proofImage }),
      });
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.order) {
          const idx = orders.value.findIndex((o) => o.id === orderId);
          if (idx !== -1) {
            orders.value[idx] = {
              ...orders.value[idx],
              ...json.order,
            };
            saveOrders();
          }
          return { success: true, order: json.order };
        }
      }
    } catch (err) {
      console.warn('[useOrders] uploadPaymentProof API error:', err);
    }
    return { success: true, order };
  };

  // Check live payment status from server
  const checkPaymentStatus = async (orderId) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`);
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          const idx = orders.value.findIndex((o) => o.id === orderId);
          if (idx !== -1) {
            orders.value[idx] = {
              ...orders.value[idx],
              ...json.data,
            };
            saveOrders();
            return orders.value[idx];
          }
          return json.data;
        }
      }
    } catch (err) {}
    return orders.value.find((o) => o.id === orderId) || null;
  };

  // Get or generate QRIS payload and image for order
  const getQrisData = async (orderId) => {
    try {
      const res = await fetch(`/api/orders/${orderId}/qris`);
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          return json.data;
        }
      }
    } catch (err) {
      console.warn('[useOrders] Failed to fetch server QRIS:', err);
    }

    // Local fallback
    const ord = orders.value.find((o) => o.id === orderId);
    if (ord) {
      const dynamic = generateDynamicQris({ amount: ord.total, orderId: ord.id });
      const qrImageUrl = await generateQrisDataUrl(dynamic.rawString);
      return {
        ...dynamic,
        qrImageUrl,
      };
    }
    return null;
  };

  const getOrderById = (orderId) => {
    return orders.value.find((o) => o.id === orderId);
  };

  const allOrders = computed(() => orders.value);

  const activeOrders = computed(() => {
    return orders.value.filter(
      (o) => o.status !== 'completed' && o.status !== 'cancelled'
    );
  });

  return {
    cart,
    cartCount,
    cartSubtotal,
    cartTax,
    calculateGrandTotal,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    orders: allOrders,
    activeOrders,
    isOrdersLoading,
    fetchOrders: fetchOrdersFromApi,
    createOrder,
    updateOrderStatus,
    updatePaymentStatus,
    confirmPayment,
    uploadPaymentProof,
    checkPaymentStatus,
    getQrisData,
    getOrderById,
    merchantInfo: MERCHANT_INFO,
  };
}
