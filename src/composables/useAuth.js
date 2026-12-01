import { ref, computed } from 'vue';

const AUTH_STORAGE_KEY = 'miegacoan_auth_user';
const CUSTOMERS_STORAGE_KEY = 'miegacoan_customer_database';

const STAFF_ACCOUNTS = [
  {
    email: 'kasir@pangsitgusti.id',
    phone: '081399887766',
    password: 'kasir123',
    name: 'Rian Prasetya',
    role: 'cashier',
    avatar: 'KS',
  },
  {
    email: 'admin@pangsitgusti.id',
    phone: '081122334455',
    password: 'admin123',
    name: 'Budi Santoso',
    role: 'admin',
    avatar: 'AD',
  },
  {
    email: 'kasir@gacoan.id',
    phone: '081399887766',
    password: 'kasir123',
    name: 'Rian Prasetya',
    role: 'cashier',
    avatar: 'KS',
  },
  {
    email: 'admin@gacoan.id',
    phone: '081122334455',
    password: 'admin123',
    name: 'Budi Santoso',
    role: 'admin',
    avatar: 'AD',
  },
];

function loadAuthUser() {
  const cached = localStorage.getItem(AUTH_STORAGE_KEY);
  if (cached) {
    try {
      return JSON.parse(cached);
    } catch (e) {
      console.warn('Failed to parse cached auth', e);
    }
  }
  return null;
}

const INITIAL_CUSTOMERS = [
  {
    id: 'CUST-1001',
    name: 'Bima Satria',
    phone: '081234567890',
    email: 'bima.satria@gmail.com',
    password: 'pelanggan123',
    role: 'customer',
    avatar: 'BS',
    createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
  },
  {
    id: 'CUST-1002',
    name: 'Siti Rahma',
    phone: '085799881122',
    email: 'siti.rahma@yahoo.com',
    password: 'pelanggan123',
    role: 'customer',
    avatar: 'SR',
    createdAt: new Date(Date.now() - 21 * 86400000).toISOString(),
  },
  {
    id: 'CUST-1003',
    name: 'Dimas Anggara',
    phone: '081987654321',
    email: 'dimas.anggara@gmail.com',
    password: 'pelanggan123',
    role: 'customer',
    avatar: 'DA',
    createdAt: new Date(Date.now() - 14 * 86400000).toISOString(),
  },
  {
    id: 'CUST-1004',
    name: 'Dewi Lestari',
    phone: '082155443322',
    email: 'dewi.lestari@outlook.com',
    password: 'pelanggan123',
    role: 'customer',
    avatar: 'DL',
    createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
  },
  {
    id: 'CUST-1005',
    name: 'Bayu Pratama',
    phone: '087811223344',
    email: 'bayu.pratama@gmail.com',
    password: 'pelanggan123',
    role: 'customer',
    avatar: 'BP',
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
];

function loadRegisteredCustomers() {
  const cached = localStorage.getItem(CUSTOMERS_STORAGE_KEY);
  if (cached) {
    try {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch (e) {
      console.warn('Failed to parse cached customer database', e);
    }
  }
  localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(INITIAL_CUSTOMERS));
  return INITIAL_CUSTOMERS;
}

const registeredCustomers = ref(loadRegisteredCustomers());
const currentUser = ref(loadAuthUser());
const isAuthLoading = ref(false);

function saveCustomers() {
  localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(registeredCustomers.value));
}

function saveAuthUser(user) {
  if (user) {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }
}

// Fetch live customers from MySQL
export async function fetchCustomersFromApi() {
  try {
    isAuthLoading.value = true;
    const res = await fetch('/api/customers');
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        registeredCustomers.value = json.data;
        saveCustomers();
      }
    }
  } catch (err) {
    console.warn('[useAuth] Backend MySQL not reachable, using cached customers.');
  } finally {
    isAuthLoading.value = false;
  }
}

// Module auto-fetch
if (typeof window !== 'undefined') {
  fetchCustomersFromApi();
}

export function useAuth() {
  const isAuthenticated = computed(() => currentUser.value !== null);
  const user = computed(() => currentUser.value);
  const userRole = computed(() => (currentUser.value ? currentUser.value.role : 'guest'));

  const isCustomer = computed(() => currentUser.value?.role === 'customer');
  const isCashier = computed(() => currentUser.value?.role === 'cashier');
  const isAdmin = computed(() => currentUser.value?.role === 'admin');

  // Customer Registration
  const registerCustomer = async (payload) => {
    const { name, phone, password, email = '' } = payload;
    const cleanName = (name || '').trim();
    const cleanPhone = (phone || '').trim();
    const cleanPassword = (password || '').trim();
    const cleanEmail = (email || '').trim().toLowerCase();

    if (!cleanName) {
      return { success: false, message: 'Nama lengkap wajib diisi.' };
    }
    if (!cleanPhone || cleanPhone.length < 8) {
      return { success: false, message: 'Nomor WhatsApp / HP tidak valid.' };
    }
    if (!cleanPassword || cleanPassword.length < 4) {
      return { success: false, message: 'Password minimal 4 karakter.' };
    }

    const finalEmail = cleanEmail || `${cleanPhone}@pelanggan.pangsitgusti.id`;

    // 1. Try server registration (MySQL)
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          phone: cleanPhone,
          email: finalEmail,
          password: cleanPassword,
        }),
      });

      const json = await res.json().catch(() => null);

      if (res.ok && json?.success && json?.user) {
        currentUser.value = json.user;
        saveAuthUser(json.user);
        registeredCustomers.value.unshift(json.user);
        saveCustomers();
        return { success: true, user: json.user };
      }

      if (res.status === 409 || (json && !json.success)) {
        return {
          success: false,
          message: json?.message || 'Nomor WhatsApp atau Email ini sudah terdaftar. Silakan pilih tab Masuk.',
        };
      }
    } catch (err) {
      console.warn('[useAuth] Backend registration unreachable, fallback to local:', err);
    }

    // 2. Local fallback registration
    const duplicate = registeredCustomers.value.find(
      (c) => c.phone === cleanPhone || (finalEmail && c.email.toLowerCase() === finalEmail)
    );

    if (duplicate) {
      return {
        success: false,
        message: 'Nomor WhatsApp atau Email ini sudah terdaftar. Silakan pilih tab Masuk.',
      };
    }

    const newCustomer = {
      id: `CUST-${Date.now()}`,
      name: cleanName,
      phone: cleanPhone,
      email: finalEmail,
      password: cleanPassword,
      role: 'customer',
      avatar: cleanName.substring(0, 2).toUpperCase(),
      createdAt: new Date().toISOString(),
    };

    registeredCustomers.value.unshift(newCustomer);
    saveCustomers();

    const sessionUser = {
      id: newCustomer.id,
      name: newCustomer.name,
      phone: newCustomer.phone,
      email: newCustomer.email,
      role: 'customer',
      avatar: newCustomer.avatar,
      token: `jwt_cust_${Date.now()}_${Math.random().toString(36).substring(2)}`,
      loginAt: new Date().toISOString(),
    };

    currentUser.value = sessionUser;
    saveAuthUser(sessionUser);

    return { success: true, user: sessionUser };
  };

  // Customer Login
  const loginCustomer = async (identifier, password) => {
    const cleanId = (identifier || '').trim();
    const cleanPass = (password || '').trim();

    if (!cleanId || !cleanPass) {
      return { success: false, message: 'Nomor WhatsApp / Email dan password wajib diisi.' };
    }

    // 1. Try server authentication (MySQL)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: cleanId, password: cleanPass }),
      });

      const json = await res.json().catch(() => null);

      if (res.ok && json?.success && json?.user) {
        currentUser.value = json.user;
        saveAuthUser(json.user);

        // Ensure registeredCustomers contains this user
        const existingIdx = registeredCustomers.value.findIndex(
          (c) => c.id === json.user.id || (c.email && c.email.toLowerCase() === json.user.email?.toLowerCase())
        );
        if (existingIdx !== -1) {
          registeredCustomers.value[existingIdx] = {
            ...registeredCustomers.value[existingIdx],
            ...json.user,
          };
        } else {
          registeredCustomers.value.unshift(json.user);
        }
        saveCustomers();

        return { success: true, user: json.user };
      }

      if (res.status === 401) {
        return {
          success: false,
          message: json?.message || 'Nomor WhatsApp / Email atau password salah. Jika belum punya akun, silakan daftar.',
        };
      }
    } catch (err) {
      console.warn('[useAuth] Backend MySQL login unreachable, trying local fallback:', err);
    }

    // 2. Local fallback if server unreachable
    const cleanLower = cleanId.toLowerCase();
    const found = registeredCustomers.value.find(
      (c) =>
        (c.phone === cleanId || (c.email && c.email.toLowerCase() === cleanLower)) &&
        c.password &&
        c.password === cleanPass
    );

    if (found) {
      const sessionUser = {
        id: found.id,
        name: found.name,
        phone: found.phone,
        email: found.email,
        role: 'customer',
        avatar: found.avatar,
        token: `jwt_cust_${Date.now()}_${Math.random().toString(36).substring(2)}`,
        loginAt: new Date().toISOString(),
      };

      currentUser.value = sessionUser;
      saveAuthUser(sessionUser);

      return { success: true, user: sessionUser };
    }

    return {
      success: false,
      message: 'Nomor WhatsApp / Email atau password salah. Jika belum punya akun, silakan daftar.',
    };
  };

  // Staff Login
  const loginStaff = async (email, password) => {
    const cleanId = (email || '').trim();
    const cleanPass = (password || '').trim();

    if (!cleanId || !cleanPass) {
      return { success: false, message: 'Email dan password wajib diisi.' };
    }

    // 1. Try server authentication (MySQL)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: cleanId, password: cleanPass }),
      });

      const json = await res.json().catch(() => null);

      if (res.ok && json?.success && json?.user && (json.user.role === 'admin' || json.user.role === 'cashier')) {
        currentUser.value = json.user;
        saveAuthUser(json.user);
        return { success: true, user: json.user };
      }
    } catch (err) {
      console.warn('[useAuth] Server login failed for staff, falling back to local STAFF_ACCOUNTS:', err);
    }

    // 2. Local fallback for staff
    const cleanLower = cleanId.toLowerCase();
    const found = STAFF_ACCOUNTS.find(
      (acc) =>
        (acc.email.toLowerCase() === cleanLower || acc.phone === cleanId) &&
        acc.password === cleanPass
    );

    if (found) {
      const sessionUser = {
        id: `USR-${found.role.toUpperCase()}-1`,
        name: found.name,
        email: found.email,
        phone: found.phone,
        role: found.role,
        avatar: found.avatar,
        token: `jwt_staff_${Date.now()}_${Math.random().toString(36).substring(2)}`,
        loginAt: new Date().toISOString(),
      };
      currentUser.value = sessionUser;
      saveAuthUser(sessionUser);

      return { success: true, user: sessionUser };
    }

    return {
      success: false,
      message: 'Email atau password staf salah. Akses ditolak.',
    };
  };

  // 1-Click Login for Staff only
  const quickLoginStaff = (role) => {
    const target = STAFF_ACCOUNTS.find((acc) => acc.role === role);
    if (target) {
      const sessionUser = {
        id: `USR-${target.role.toUpperCase()}-1`,
        name: target.name,
        email: target.email,
        phone: target.phone,
        role: target.role,
        avatar: target.avatar,
        token: `jwt_staff_${Date.now()}_${Math.random().toString(36).substring(2)}`,
        loginAt: new Date().toISOString(),
      };
      currentUser.value = sessionUser;
      saveAuthUser(sessionUser);

      // Async sync with MySQL in background
      fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: target.email, password: target.password }),
      }).catch(() => {});

      return { success: true, user: sessionUser };
    }
    return { success: false, message: 'Role staf tidak ditemukan.' };
  };

  // General login
  const login = async (identifier, password) => {
    const staffRes = await loginStaff(identifier, password);
    if (staffRes.success) return staffRes;
    return await loginCustomer(identifier, password);
  };

  const logout = () => {
    currentUser.value = null;
    saveAuthUser(null);
  };

  const hasRole = (role) => {
    return currentUser.value && currentUser.value.role === role;
  };

  // Admin Customer Database Management
  const addCustomerAdmin = ({ name, phone, email, password = 'pelanggan123' }) => {
    const cleanName = (name || '').trim();
    const cleanPhone = (phone || '').trim();
    const cleanEmail = (email || '').trim().toLowerCase();

    if (!cleanName) return { success: false, message: 'Nama pelanggan wajib diisi.' };
    if (!cleanPhone || cleanPhone.length < 8) return { success: false, message: 'Nomor WhatsApp tidak valid.' };

    const duplicate = registeredCustomers.value.find(
      (c) => c.phone === cleanPhone || (cleanEmail && c.email.toLowerCase() === cleanEmail)
    );
    if (duplicate) return { success: false, message: 'Nomor WhatsApp atau Email sudah terdaftar.' };

    const newCustomer = {
      id: `CUST-${Date.now()}`,
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail || `${cleanPhone}@pelanggan.pangsitgusti.id`,
      password: password || 'pelanggan123',
      role: 'customer',
      avatar: cleanName.substring(0, 2).toUpperCase(),
      createdAt: new Date().toISOString(),
    };

    registeredCustomers.value.unshift(newCustomer);
    saveCustomers();

    // Sync to MySQL in background
    fetch('/api/customers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: cleanName,
        phone: cleanPhone,
        email: newCustomer.email,
        password: newCustomer.password,
      }),
    }).catch(err => console.warn('[useAuth] Failed to sync addCustomerAdmin to MySQL:', err));

    return { success: true, customer: newCustomer };
  };

  const updateCustomer = (id, fields) => {
    const idx = registeredCustomers.value.findIndex((c) => c.id === id);
    if (idx !== -1) {
      registeredCustomers.value[idx] = {
        ...registeredCustomers.value[idx],
        ...fields,
      };
      saveCustomers();
      return { success: true };
    }
    return { success: false, message: 'Pelanggan tidak ditemukan.' };
  };

  const deleteCustomer = (id) => {
    registeredCustomers.value = registeredCustomers.value.filter((c) => c.id !== id);
    saveCustomers();

    // Sync to MySQL in background
    fetch(`/api/customers/${id}`, {
      method: 'DELETE',
    }).catch(err => console.warn('[useAuth] Failed to sync deleteCustomer to MySQL:', err));

    return { success: true };
  };

  const customers = computed(() => registeredCustomers.value);

  const exportCustomersCsv = () => {
    const headers = ['ID Pelanggan', 'Nama Lengkap', 'Nomor WhatsApp', 'Email', 'Tanggal Terdaftar'];
    const rows = registeredCustomers.value.map((c) => [
      c.id,
      `"${c.name}"`,
      c.phone,
      c.email,
      new Date(c.createdAt).toLocaleDateString('id-ID'),
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `pelanggan_pangsit_gusti_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return {
    currentUser,
    registeredCustomers,
    customers,
    isAuthenticated,
    isAuthLoading,
    fetchCustomers: fetchCustomersFromApi,
    user,
    userRole,
    isCustomer,
    isCashier,
    isAdmin,
    registerCustomer,
    loginCustomer,
    loginStaff,
    quickLoginStaff,
    login,
    logout,
    hasRole,
    addCustomerAdmin,
    updateCustomer,
    deleteCustomer,
    exportCustomersCsv,
  };
}
