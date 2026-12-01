import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { runMigrations } from './migrate.js';
import { getPool } from './db.js';
import { getStaticQris, generateDynamicQris, generateQrisDataUrl, MERCHANT_INFO } from './qris.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Helper: map MySQL menu_item row to camelCase frontend model
function mapMenuItem(row) {
  let levels = [];
  try {
    levels = typeof row.levels === 'string' ? JSON.parse(row.levels) : (row.levels || []);
  } catch (e) {
    levels = [];
  }

  return {
    id: row.id,
    name: row.name,
    category: row.category,
    basePrice: Number(row.base_price),
    stock: Number(row.stock),
    minStock: Number(row.min_stock),
    description: row.description || '',
    image: row.image || '/background/gacoan.png',
    hasLevels: Boolean(row.has_levels),
    levels,
    isAvailable: Boolean(row.is_available) && Number(row.stock) > 0,
    popular: Boolean(row.popular),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// Helper: map MySQL order row to camelCase frontend model
function mapOrder(row) {
  let items = [];
  try {
    items = typeof row.items === 'string' ? JSON.parse(row.items) : (row.items || []);
  } catch (e) {
    items = [];
  }

  return {
    id: row.id,
    orderMode: row.order_mode,
    tableNumber: row.table_number || '',
    customerName: row.customer_name,
    customerPhone: row.customer_phone || '',
    items,
    subtotal: Number(row.subtotal),
    tax: Number(row.tax),
    packagingFee: Number(row.packaging_fee),
    total: Number(row.total),
    paymentMethod: row.payment_method,
    paymentStatus: row.payment_status,
    status: row.status,
    qrisPayload: row.qris_payload || null,
    paymentProof: row.payment_proof || null,
    createdAt: row.created_at,
  };
}

// Helper: map MySQL user row to camelCase frontend model
function mapUser(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone || '',
    role: row.role || 'customer',
    avatar: row.avatar || 'PL',
    totalOrders: Number(row.total_orders || 0),
    totalSpend: Number(row.total_spend || 0),
    lastOrderDate: row.last_order_date || null,
    status: row.status || 'active',
    createdAt: row.created_at,
  };
}

// ==========================================
// 1. HEALTH CHECK
// ==========================================
app.get('/api/health', async (req, res) => {
  try {
    const pool = getPool();
    await pool.query('SELECT 1');
    res.json({
      status: 'ok',
      database: 'connected',
      merchant: MERCHANT_INFO.name,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// ==========================================
// 2. CATEGORIES & MENU ROUTES
// ==========================================
app.get('/api/categories', async (req, res) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query('SELECT * FROM menu_categories ORDER BY sort_order ASC');
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.get('/api/menu', async (req, res) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query('SELECT * FROM menu_items ORDER BY created_at ASC');
    const items = rows.map(mapMenuItem);
    res.json({ success: true, data: items });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.post('/api/menu', async (req, res) => {
  try {
    const pool = getPool();
    const b = req.body;
    const name = (b.name || '').trim();
    if (!name) return res.status(400).json({ success: false, message: 'Nama menu tidak boleh kosong.' });

    const id = (b.id || name.toLowerCase().replace(/[^a-z0-9]+/g, '-')) + '-' + Date.now().toString(36);
    const basePrice = Math.max(0, Number(b.basePrice || 0));
    const stock = Math.max(0, Number(b.stock || 40));
    const minStock = Math.max(1, Number(b.minStock || 10));
    const hasLevels = Boolean(b.hasLevels);
    const levels = hasLevels && Array.isArray(b.levels) && b.levels.length > 0
      ? b.levels
      : (hasLevels ? [
          { level: 0, name: 'Level 0 (Tanpa Cabai)', priceAdd: 0, spicyCount: 0 },
          { level: 1, name: 'Level 1 (Sedang)', priceAdd: 0, spicyCount: 1 },
          { level: 2, name: 'Level 2 (Pedas)', priceAdd: 0, spicyCount: 2 },
          { level: 3, name: 'Level 3 (Super Pedas)', priceAdd: 0, spicyCount: 3 },
        ] : []);

    await pool.query(
      `INSERT INTO menu_items
        (id, name, category, base_price, stock, min_stock, description, image, has_levels, levels, is_available, popular)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        name,
        b.category || 'mie',
        basePrice,
        stock,
        minStock,
        b.description || 'Menu lezat racikan spesial Pangsit Gusti.',
        b.image || '/background/gacoan.png',
        hasLevels,
        JSON.stringify(levels),
        stock > 0,
        Boolean(b.popular),
      ]
    );

    const [createdRows] = await pool.query('SELECT * FROM menu_items WHERE id = ?', [id]);
    res.json({ success: true, item: mapMenuItem(createdRows[0]) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.put('/api/menu/:id', async (req, res) => {
  try {
    const pool = getPool();
    const { id } = req.params;
    const b = req.body;

    const [existing] = await pool.query('SELECT * FROM menu_items WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ success: false, message: 'Menu tidak ditemukan.' });
    }

    const current = existing[0];
    const name = b.name !== undefined ? String(b.name).trim() : current.name;
    const category = b.category !== undefined ? b.category : current.category;
    const basePrice = b.basePrice !== undefined ? Math.max(0, Number(b.basePrice)) : current.base_price;
    const stock = b.stock !== undefined ? Math.max(0, Number(b.stock)) : current.stock;
    const minStock = b.minStock !== undefined ? Math.max(1, Number(b.minStock)) : current.min_stock;
    const description = b.description !== undefined ? b.description : current.description;
    const image = b.image !== undefined ? b.image : current.image;
    const hasLevels = b.hasLevels !== undefined ? Boolean(b.hasLevels) : Boolean(current.has_levels);
    const levels = b.levels !== undefined ? (typeof b.levels === 'string' ? b.levels : JSON.stringify(b.levels)) : current.levels;
    const isAvailable = stock > 0 ? (b.isAvailable !== undefined ? Boolean(b.isAvailable) : Boolean(current.is_available)) : false;
    const popular = b.popular !== undefined ? Boolean(b.popular) : Boolean(current.popular);

    await pool.query(
      `UPDATE menu_items SET
        name = ?, category = ?, base_price = ?, stock = ?, min_stock = ?,
        description = ?, image = ?, has_levels = ?, levels = ?, is_available = ?, popular = ?
       WHERE id = ?`,
      [name, category, basePrice, stock, minStock, description, image, hasLevels, levels, isAvailable, popular, id]
    );

    const [updatedRows] = await pool.query('SELECT * FROM menu_items WHERE id = ?', [id]);
    res.json({ success: true, item: mapMenuItem(updatedRows[0]) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.delete('/api/menu/:id', async (req, res) => {
  try {
    const pool = getPool();
    const { id } = req.params;
    await pool.query('DELETE FROM menu_items WHERE id = ?', [id]);
    res.json({ success: true, message: 'Menu berhasil dihapus.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ==========================================
// 3. INVENTORY & STOCK OPERATIONS
// ==========================================
app.put('/api/stock/:id', async (req, res) => {
  try {
    const pool = getPool();
    const { id } = req.params;
    const { stock, minStock } = req.body;

    const newStock = Math.max(0, Number(stock || 0));
    const isAvailable = newStock > 0;

    if (minStock !== undefined) {
      await pool.query(
        'UPDATE menu_items SET stock = ?, min_stock = ?, is_available = ? WHERE id = ?',
        [newStock, Math.max(1, Number(minStock)), isAvailable, id]
      );
    } else {
      await pool.query(
        'UPDATE menu_items SET stock = ?, is_available = ? WHERE id = ?',
        [newStock, isAvailable, id]
      );
    }

    const [updatedRows] = await pool.query('SELECT * FROM menu_items WHERE id = ?', [id]);
    res.json({ success: true, item: mapMenuItem(updatedRows[0]) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.post('/api/stock/adjust', async (req, res) => {
  try {
    const pool = getPool();
    const { id, delta } = req.body;
    const [rows] = await pool.query('SELECT stock FROM menu_items WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ success: false, message: 'Item not found' });

    const currentStock = Number(rows[0].stock || 0);
    const newStock = Math.max(0, currentStock + Number(delta || 0));
    const isAvailable = newStock > 0;

    await pool.query(
      'UPDATE menu_items SET stock = ?, is_available = ? WHERE id = ?',
      [newStock, isAvailable, id]
    );

    const [updatedRows] = await pool.query('SELECT * FROM menu_items WHERE id = ?', [id]);
    res.json({ success: true, item: mapMenuItem(updatedRows[0]) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.post('/api/stock/bulk-restock', async (req, res) => {
  try {
    const pool = getPool();
    const target = Math.max(10, Number(req.body.target || 50));
    await pool.query(
      'UPDATE menu_items SET stock = ?, is_available = TRUE WHERE stock <= min_stock',
      [target]
    );
    const [all] = await pool.query('SELECT * FROM menu_items ORDER BY created_at ASC');
    res.json({ success: true, data: all.map(mapMenuItem) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.post('/api/stock/toggle/:id', async (req, res) => {
  try {
    const pool = getPool();
    const { id } = req.params;
    const [rows] = await pool.query('SELECT stock, is_available FROM menu_items WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ success: false, message: 'Item not found' });

    let isAvailable = !Boolean(rows[0].is_available);
    let stock = Number(rows[0].stock);
    if (isAvailable && stock === 0) {
      stock = 25; // default restock
    }

    await pool.query(
      'UPDATE menu_items SET is_available = ?, stock = ? WHERE id = ?',
      [isAvailable, stock, id]
    );

    const [updatedRows] = await pool.query('SELECT * FROM menu_items WHERE id = ?', [id]);
    res.json({ success: true, item: mapMenuItem(updatedRows[0]) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ==========================================
// 4. AUTH & CUSTOMER DATABASE
// ==========================================
app.post('/api/auth/login', async (req, res) => {
  try {
    const pool = getPool();
    const { email, identifier, phone, password } = req.body;
    const cleanId = (identifier || email || phone || '').trim();
    const cleanEmail = cleanId.toLowerCase();
    const cleanPass = (password || '').trim();

    if (!cleanId || !cleanPass) {
      return res.status(400).json({ success: false, message: 'Nomor WhatsApp / Email dan password wajib diisi.' });
    }

    const [rows] = await pool.query(
      'SELECT * FROM users WHERE (LOWER(email) = ? OR phone = ?) AND password = ?',
      [cleanEmail, cleanId, cleanPass]
    );

    if (rows.length === 0) {
      return res.status(401).json({ success: false, message: 'Nomor WhatsApp / Email atau password salah. Jika belum punya akun, silakan daftar.' });
    }

    const user = rows[0];
    const sessionToken = `jwt_${user.role}_${Date.now()}_${Math.random().toString(36).substring(2)}`;

    res.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        role: user.role,
        avatar: user.avatar || 'PL',
        token: sessionToken,
        loginAt: new Date().toISOString(),
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const pool = getPool();
    const { name, email, phone, password } = req.body;

    const cleanName = (name || '').trim();
    const cleanPhone = (phone || '').trim();
    const cleanEmail = (email || '').trim().toLowerCase() || `${cleanPhone}@pelanggan.pangsitgusti.id`;
    const cleanPass = (password || '').trim();

    if (!cleanName || !cleanPhone || !cleanPass) {
      return res.status(400).json({ success: false, message: 'Nama, nomor WhatsApp, dan password wajib diisi.' });
    }

    const [existing] = await pool.query(
      'SELECT id FROM users WHERE LOWER(email) = ? OR (phone != "" AND phone = ?)',
      [cleanEmail, cleanPhone]
    );
    if (existing.length > 0) {
      return res.status(409).json({ success: false, message: 'Nomor WhatsApp atau Email ini sudah terdaftar. Silakan pilih tab Masuk.' });
    }

    const id = `CUST-${Math.floor(1000 + Math.random() * 9000)}`;
    const avatar = cleanName.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase() || 'PL';

    await pool.query(
      `INSERT INTO users (id, name, email, phone, password, role, avatar, status)
       VALUES (?, ?, ?, ?, ?, 'customer', ?, 'active')`,
      [id, cleanName, cleanEmail, cleanPhone, cleanPass, avatar]
    );

    const [newRow] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
    const user = newRow[0];
    const sessionToken = `jwt_customer_${Date.now()}_${Math.random().toString(36).substring(2)}`;

    res.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        role: user.role,
        avatar: user.avatar || 'PL',
        token: sessionToken,
        loginAt: new Date().toISOString(),
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.get('/api/customers', async (req, res) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query(
      'SELECT * FROM users WHERE role = "customer" ORDER BY created_at DESC'
    );
    res.json({ success: true, data: rows.map(mapUser) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.post('/api/customers', async (req, res) => {
  try {
    const pool = getPool();
    const { name, phone, email, password } = req.body;
    const cleanName = (name || '').trim();
    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanPhone = (phone || '').trim();
    const cleanPass = (password || 'pelanggan123').trim();

    if (!cleanName || !cleanEmail) {
      return res.status(400).json({ success: false, message: 'Nama dan email wajib diisi.' });
    }

    const [existing] = await pool.query('SELECT id FROM users WHERE LOWER(email) = ?', [cleanEmail]);
    if (existing.length > 0) {
      return res.status(409).json({ success: false, message: 'Email sudah terdaftar.' });
    }

    const id = `CUST-${Math.floor(1000 + Math.random() * 9000)}`;
    const avatar = cleanName.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase() || 'PL';

    await pool.query(
      `INSERT INTO users (id, name, email, phone, password, role, avatar, status)
       VALUES (?, ?, ?, ?, ?, 'customer', ?, 'active')`,
      [id, cleanName, cleanEmail, cleanPhone, cleanPass, avatar]
    );

    const [newRow] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
    res.json({ success: true, customer: mapUser(newRow[0]) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.delete('/api/customers/:id', async (req, res) => {
  try {
    const pool = getPool();
    const { id } = req.params;
    await pool.query('DELETE FROM users WHERE id = ? AND role = "customer"', [id]);
    res.json({ success: true, message: 'Pelanggan berhasil dihapus.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ==========================================
// 5. ORDERS & REAL-TIME QRIS TRANSACTIONS
// ==========================================
app.get('/api/orders', async (req, res) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query('SELECT * FROM orders ORDER BY created_at DESC');
    res.json({ success: true, data: rows.map(mapOrder) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.get('/api/orders/:id', async (req, res) => {
  try {
    const pool = getPool();
    const { id } = req.params;
    const [rows] = await pool.query('SELECT * FROM orders WHERE id = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Pesanan tidak ditemukan.' });
    }
    res.json({ success: true, data: mapOrder(rows[0]) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Dynamic QRIS fetch / generator for an order
app.get('/api/orders/:id/qris', async (req, res) => {
  try {
    const pool = getPool();
    const { id } = req.params;
    const [rows] = await pool.query('SELECT * FROM orders WHERE id = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Pesanan tidak ditemukan.' });
    }

    const ord = rows[0];
    let rawString = ord.qris_payload;
    if (!rawString) {
      const generated = generateDynamicQris({ amount: ord.total, orderId: ord.id });
      rawString = generated.rawString;
      await pool.query('UPDATE orders SET qris_payload = ? WHERE id = ?', [rawString, ord.id]);
    }

    const qrImageUrl = await generateQrisDataUrl(rawString);

    res.json({
      success: true,
      data: {
        orderId: ord.id,
        amount: Number(ord.total),
        merchantName: MERCHANT_INFO.name,
        nmid: MERCHANT_INFO.nmid,
        acquirer: MERCHANT_INFO.acquirer,
        rawString,
        qrImageUrl,
        paymentStatus: ord.payment_status,
        status: ord.status,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Place new order
app.post('/api/orders', async (req, res) => {
  try {
    const pool = getPool();
    const {
      id: customId,
      orderMode = 'pickup',
      tableNumber = '',
      customerName = 'Pelanggan Pangsit Gusti',
      customerPhone = '',
      items = [],
      paymentMethod = 'QRIS',
    } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Keranjang belanja kosong.' });
    }

    const subtotal = items.reduce((sum, i) => sum + Number(i.price || 0) * Number(i.qty || 1), 0);
    const tax = Math.round(subtotal * 0.1);
    const packagingFee = orderMode === 'takeaway' || orderMode === 'pickup' ? 2000 : 0;
    const total = subtotal + tax + packagingFee;
    const orderId = customId || `PG-${Math.floor(100000 + Math.random() * 900000)}`;

    const isQrisFamily = paymentMethod === 'QRIS' || paymentMethod === 'GoPay' || paymentMethod === 'ShopeePay';

    let paymentStatus = 'PENDING';
    let status = 'confirmed';
    let qrisInfo = null;
    let qrImageUrl = null;

    if (isQrisFamily) {
      paymentStatus = 'PENDING';
      status = 'waiting_payment';
      qrisInfo = generateDynamicQris({ amount: total, orderId });
      qrImageUrl = await generateQrisDataUrl(qrisInfo.rawString);
    } else if (paymentMethod === 'Cash') {
      paymentStatus = 'PENDING';
      status = 'confirmed';
    } else {
      paymentStatus = 'PAID';
      status = 'confirmed';
    }

    // 1. Insert order
    await pool.query(
      `INSERT INTO orders
        (id, order_mode, table_number, customer_name, customer_phone, items, subtotal, tax, packaging_fee, total, payment_method, payment_status, status, qris_payload)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        orderId,
        orderMode,
        orderMode === 'dinein' ? tableNumber : '',
        customerName.trim(),
        customerPhone.trim(),
        JSON.stringify(items),
        subtotal,
        tax,
        packagingFee,
        total,
        paymentMethod,
        paymentStatus,
        status,
        qrisInfo ? qrisInfo.rawString : null,
      ]
    );

    // 2. Automatically decrement stock in MySQL
    for (const item of items) {
      const itemId = item.id || item.cartItemId || item.menuItemId;
      const qty = Number(item.qty || 1);
      if (itemId) {
        await pool.query(
          `UPDATE menu_items
           SET stock = GREATEST(0, stock - ?),
               is_available = CASE WHEN stock - ? <= 0 THEN FALSE ELSE is_available END
           WHERE id = ?`,
          [qty, qty, itemId]
        );
      }
    }

    // 3. Update customer spend & order count if matches email/phone
    if (customerPhone) {
      await pool.query(
        `UPDATE users
         SET total_orders = total_orders + 1,
             total_spend = total_spend + ?,
             last_order_date = CURDATE()
         WHERE phone = ?`,
        [total, customerPhone]
      );
    }

    const [createdRows] = await pool.query('SELECT * FROM orders WHERE id = ?', [orderId]);
    const createdOrder = mapOrder(createdRows[0]);

    res.json({
      success: true,
      order: createdOrder,
      qrisData: qrisInfo
        ? {
            ...qrisInfo,
            qrImageUrl,
          }
        : null,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Confirm payment (Cashier / Admin / Webhook / Simulation)
app.post('/api/orders/:id/confirm-payment', async (req, res) => {
  try {
    const pool = getPool();
    const { id } = req.params;

    const [existing] = await pool.query('SELECT * FROM orders WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ success: false, message: 'Pesanan tidak ditemukan.' });
    }

    await pool.query(
      `UPDATE orders
       SET payment_status = 'PAID',
           status = CASE WHEN status = 'waiting_payment' THEN 'confirmed' ELSE status END
       WHERE id = ?`,
      [id]
    );

    const [updatedRows] = await pool.query('SELECT * FROM orders WHERE id = ?', [id]);
    res.json({
      success: true,
      message: 'Pembayaran QRIS berhasil dikonfirmasi dan diverifikasi.',
      order: mapOrder(updatedRows[0]),
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Upload proof of payment
app.post('/api/orders/:id/upload-proof', async (req, res) => {
  try {
    const pool = getPool();
    const { id } = req.params;
    const { proofImage } = req.body;

    if (!proofImage) {
      return res.status(400).json({ success: false, message: 'Bukti transfer tidak boleh kosong.' });
    }

    await pool.query('UPDATE orders SET payment_proof = ? WHERE id = ?', [proofImage, id]);
    const [updatedRows] = await pool.query('SELECT * FROM orders WHERE id = ?', [id]);
    res.json({
      success: true,
      message: 'Bukti pembayaran berhasil diunggah. Kasir akan segera memverifikasi.',
      order: mapOrder(updatedRows[0]),
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// General update status
app.put('/api/orders/:id/status', async (req, res) => {
  try {
    const pool = getPool();
    const { id } = req.params;
    const { status, paymentStatus } = req.body;

    if (!status && !paymentStatus) {
      return res.status(400).json({ success: false, message: 'Status atau paymentStatus wajib diisi.' });
    }

    if (status && paymentStatus) {
      await pool.query('UPDATE orders SET status = ?, payment_status = ? WHERE id = ?', [status, paymentStatus, id]);
    } else if (status) {
      await pool.query('UPDATE orders SET status = ? WHERE id = ?', [status, id]);
    } else if (paymentStatus) {
      await pool.query('UPDATE orders SET payment_status = ? WHERE id = ?', [paymentStatus, id]);
    }

    const [updatedRows] = await pool.query('SELECT * FROM orders WHERE id = ?', [id]);
    if (updatedRows.length === 0) {
      return res.status(404).json({ success: false, message: 'Pesanan tidak ditemukan.' });
    }
    res.json({ success: true, order: mapOrder(updatedRows[0]) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Webhook endpoint for Payment Gateways (Midtrans/Tripay/Moota/Xendit)
app.post('/api/qris/webhook', async (req, res) => {
  try {
    const pool = getPool();
    const body = req.body || {};
    const orderId = body.order_id || body.orderId || body.reference || body.bill_no;

    if (!orderId) {
      return res.status(400).json({ success: false, message: 'Nomor referensi / orderId wajib disertakan.' });
    }

    await pool.query(
      `UPDATE orders
       SET payment_status = 'PAID',
           status = CASE WHEN status = 'waiting_payment' THEN 'confirmed' ELSE status END
       WHERE id = ?`,
      [orderId]
    );

    res.json({ success: true, message: `Status pesanan ${orderId} berhasil diperbarui menjadi PAID.` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ==========================================
// BOOTSTRAP SERVER & AUTO-MIGRATIONS
// ==========================================
async function startServer() {
  try {
    await runMigrations();
    app.listen(PORT, () => {
      console.log(`[API Server] Running at http://127.0.0.1:${PORT}`);
      console.log(`[API Server] Connected to MySQL database '${process.env.DB_NAME || 'pangsit_gusti_db'}'`);
      console.log(`[QRIS] Dynamic QRIS engine active for Merchant: ${MERCHANT_INFO.name} (NMID: ${MERCHANT_INFO.nmid})`);
    });
  } catch (err) {
    console.error('[API Server Boot Error]', err);
    process.exit(1);
  }
}

startServer();
