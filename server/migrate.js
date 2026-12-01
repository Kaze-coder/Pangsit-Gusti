import { initDatabase, getPool } from './db.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function runMigrations() {
  console.log('[Migration] Starting database migration & setup...');
  await initDatabase();
  const pool = getPool();

  // 1. Table: Categories
  await pool.query(`
    CREATE TABLE IF NOT EXISTS menu_categories (
      id VARCHAR(32) PRIMARY KEY,
      name VARCHAR(64) NOT NULL,
      icon VARCHAR(32) NOT NULL,
      sort_order INT DEFAULT 0
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  // 2. Table: Menu Items
  await pool.query(`
    CREATE TABLE IF NOT EXISTS menu_items (
      id VARCHAR(64) PRIMARY KEY,
      name VARCHAR(128) NOT NULL,
      category VARCHAR(32) NOT NULL,
      base_price INT NOT NULL DEFAULT 0,
      stock INT NOT NULL DEFAULT 40,
      min_stock INT NOT NULL DEFAULT 10,
      description TEXT,
      image VARCHAR(255),
      has_levels BOOLEAN DEFAULT FALSE,
      levels JSON,
      is_available BOOLEAN DEFAULT TRUE,
      popular BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_category (category)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  // 3. Table: Users (Staff & Customers)
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id VARCHAR(36) PRIMARY KEY,
      email VARCHAR(128) UNIQUE NOT NULL,
      phone VARCHAR(32),
      password VARCHAR(128) NOT NULL,
      name VARCHAR(128) NOT NULL,
      role VARCHAR(16) DEFAULT 'customer',
      avatar VARCHAR(16) DEFAULT 'PL',
      total_orders INT DEFAULT 0,
      total_spend INT DEFAULT 0,
      last_order_date VARCHAR(32) NULL,
      status VARCHAR(16) DEFAULT 'active',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_role (role),
      INDEX idx_email (email)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  // 4. Table: Orders
  await pool.query(`
    CREATE TABLE IF NOT EXISTS orders (
      id VARCHAR(32) PRIMARY KEY,
      order_mode VARCHAR(16) NOT NULL DEFAULT 'pickup',
      table_number VARCHAR(16) DEFAULT '',
      customer_name VARCHAR(128) NOT NULL,
      customer_phone VARCHAR(32) DEFAULT '',
      items JSON NOT NULL,
      subtotal INT NOT NULL DEFAULT 0,
      tax INT NOT NULL DEFAULT 0,
      packaging_fee INT NOT NULL DEFAULT 0,
      total INT NOT NULL DEFAULT 0,
      payment_method VARCHAR(32) DEFAULT 'QRIS',
      payment_status VARCHAR(16) DEFAULT 'PENDING',
      status VARCHAR(24) DEFAULT 'confirmed',
      qris_payload TEXT NULL,
      payment_proof TEXT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_status (status),
      INDEX idx_created (created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  // Ensure columns exist if table was created previously
  try {
    await pool.query('ALTER TABLE orders ADD COLUMN qris_payload TEXT NULL');
  } catch (e) {}
  try {
    await pool.query('ALTER TABLE orders ADD COLUMN payment_proof TEXT NULL');
  } catch (e) {}

  console.log('[Migration] Tables created / verified successfully.');

  // ==========================================
  // SEED: Categories
  // ==========================================
  const [catRows] = await pool.query('SELECT COUNT(*) as count FROM menu_categories');
  if (catRows[0].count === 0) {
    const defaultCategories = [
      ['all', 'Semua Menu', 'all', 0],
      ['mie', 'Mie Pedas & Gurih', 'mie', 1],
      ['dimsum', 'Dimsum Renyah', 'dimsum', 2],
      ['minuman', 'Minuman Segar', 'minuman', 3],
    ];
    await pool.query(
      'INSERT INTO menu_categories (id, name, icon, sort_order) VALUES ?',
      [defaultCategories]
    );
    console.log('[Migration] Seeded default categories.');
  }

  // ==========================================
  // SEED: Menu Items
  // ==========================================
  const [menuRows] = await pool.query('SELECT COUNT(*) as count FROM menu_items');
  if (menuRows[0].count === 0) {
    const menuJsonPath = path.resolve(__dirname, '../src/data/menu.json');
    if (fs.existsSync(menuJsonPath)) {
      const rawMenu = JSON.parse(fs.readFileSync(menuJsonPath, 'utf-8'));
      for (let i = 0; i < rawMenu.length; i++) {
        const item = rawMenu[i];
        const stock = 35 + ((i * 7) % 30);
        const minStock = 10;
        await pool.query(
          `INSERT INTO menu_items
            (id, name, category, base_price, stock, min_stock, description, image, has_levels, levels, is_available, popular)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            item.id,
            item.name,
            item.category || 'mie',
            item.basePrice || 0,
            stock,
            minStock,
            item.description || '',
            item.image || '/background/gacoan.png',
            Boolean(item.hasLevels),
            JSON.stringify(item.levels || []),
            item.isAvailable !== undefined ? item.isAvailable : true,
            Boolean(item.popular),
          ]
        );
      }
      console.log(`[Migration] Seeded ${rawMenu.length} menu items from menu.json.`);
    }
  }

  // ==========================================
  // SEED: Users (Staff + Demo Customers)
  // ==========================================
  const [userRows] = await pool.query('SELECT COUNT(*) as count FROM users');
  if (userRows[0].count === 0) {
    const defaultUsers = [
      // Staff
      ['USR-ADMIN-1', 'admin@pangsitgusti.id', '081122334455', 'admin123', 'Budi Santoso', 'admin', 'AD', 0, 0, null, 'active'],
      ['USR-KASIR-1', 'kasir@pangsitgusti.id', '081399887766', 'kasir123', 'Rian Prasetya', 'cashier', 'KS', 0, 0, null, 'active'],
      ['USR-ADMIN-2', 'admin@gacoan.id', '081122334455', 'admin123', 'Budi Santoso', 'admin', 'AD', 0, 0, null, 'active'],
      ['USR-KASIR-2', 'kasir@gacoan.id', '081399887766', 'kasir123', 'Rian Prasetya', 'cashier', 'KS', 0, 0, null, 'active'],
      // Customers
      ['CUST-1001', 'bima.satria@gmail.com', '081234567890', 'pelanggan123', 'Bima Satria', 'customer', 'BS', 6, 264000, '2026-11-20', 'active'],
      ['CUST-1002', 'siti.rahma@yahoo.com', '085799881122', 'pelanggan123', 'Siti Rahma', 'customer', 'SR', 4, 185000, '2026-11-22', 'active'],
      ['CUST-1003', 'dimas.anggara@gmail.com', '081987654321', 'pelanggan123', 'Dimas Anggara', 'customer', 'DA', 3, 110000, '2026-11-18', 'active'],
      ['CUST-1004', 'dewi.lestari@outlook.com', '082155443322', 'pelanggan123', 'Dewi Lestari', 'customer', 'DL', 8, 340000, '2026-11-24', 'active'],
      ['CUST-1005', 'bayu.pratama@gmail.com', '087811223344', 'pelanggan123', 'Bayu Pratama', 'customer', 'BP', 2, 75000, '2026-11-21', 'active'],
    ];

    await pool.query(
      `INSERT INTO users
        (id, email, phone, password, name, role, avatar, total_orders, total_spend, last_order_date, status)
       VALUES ?`,
      [defaultUsers]
    );
    console.log('[Migration] Seeded default staff and customer accounts.');
  }

  // ==========================================
  // SEED: Orders (Demo Initial Orders)
  // ==========================================
  const [orderCountRows] = await pool.query('SELECT COUNT(*) as count FROM orders');
  if (orderCountRows[0].count === 0) {
    const demoOrders = [
      [
        'PG-849201',
        'dinein',
        '12',
        'Bima Satria',
        '081234567890',
        JSON.stringify([
          { cartItemId: 'item-1', id: 'pangsit-gusti-spesial', name: 'Pangsit Gusti Spesial', level: 2, levelName: 'Level 2 (Pedas Manis)', price: 10500, qty: 2, notes: 'Pangsitnya dipisah ya' },
          { cartItemId: 'item-2', id: 'udang-rambutan', name: 'Udang Rambutan', level: null, levelName: null, price: 9500, qty: 1, notes: '' },
          { cartItemId: 'item-3', id: 'es-gobak-sodor', name: 'Es Gobak Sodor', level: null, levelName: null, price: 9500, qty: 2, notes: 'Es sedikit' }
        ]),
        40000,
        4000,
        0,
        44000,
        'QRIS',
        'PAID',
        'cooking'
      ],
      [
        'PG-849195',
        'pickup',
        '',
        'Siti Rahma',
        '085799881122',
        JSON.stringify([
          { cartItemId: 'item-4', id: 'mie-hompimpa', name: 'Mie Hompimpa', level: 1, levelName: 'Level 1 (Asin Gurih)', price: 10500, qty: 1, notes: '' },
          { cartItemId: 'item-5', id: 'siomay', name: 'Siomay Ayam Udang', level: null, levelName: null, price: 9500, qty: 2, notes: 'Saus sambal diperbanyak' },
          { cartItemId: 'item-6', id: 'lemon-tea', name: 'Lemon Tea Ice', level: null, levelName: null, price: 6000, qty: 1, notes: '' }
        ]),
        35500,
        3550,
        2000,
        41050,
        'GoPay',
        'PAID',
        'ready'
      ],
      [
        'PG-849180',
        'takeaway',
        '',
        'Dimas Wicaksono',
        '081388776655',
        JSON.stringify([
          { cartItemId: 'item-7', id: 'mie-suit', name: 'Mie Suit', level: null, levelName: 'Gurih Tidak Pedas', price: 10500, qty: 2, notes: 'Tidak pakai daun bawang' },
          { cartItemId: 'item-8', id: 'pangsit-goreng', name: 'Pangsit Goreng', level: null, levelName: null, price: 10000, qty: 1, notes: '' },
          { cartItemId: 'item-9', id: 'teh-tarik', name: 'Teh Tarik Ice', level: null, levelName: null, price: 6500, qty: 2, notes: '' }
        ]),
        44000,
        4400,
        2000,
        50400,
        'ShopeePay',
        'PAID',
        'completed'
      ]
    ];

    for (const ord of demoOrders) {
      await pool.query(
        `INSERT INTO orders
          (id, order_mode, table_number, customer_name, customer_phone, items, subtotal, tax, packaging_fee, total, payment_method, payment_status, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        ord
      );
    }
    console.log('[Migration] Seeded demo orders.');
  }

  console.log('[Migration] Database migration completed successfully.');
}

// Direct execution support
if (process.argv[1] && process.argv[1].endsWith('migrate.js')) {
  runMigrations()
    .then(() => {
      console.log('[Migration] Finished. Exiting.');
      process.exit(0);
    })
    .catch((err) => {
      console.error('[Migration Error]', err);
      process.exit(1);
    });
}
