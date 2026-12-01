import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import Order from '../views/Order.vue';
import OrderStatus from '../views/OrderStatus.vue';
import Login from '../views/Login.vue';
import KasirDashboard from '../views/KasirDashboard.vue';
import AdminDashboard from '../views/AdminDashboard.vue';
import { useAuth } from '../composables/useAuth';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  {
    path: '/order',
    name: 'Order',
    component: Order,
    meta: { requiresAuth: true },
  },
  {
    path: '/order-status/:id?',
    name: 'OrderStatus',
    component: OrderStatus,
  },
  {
    path: '/status/:id?',
    redirect: (to) => {
      return to.params.id ? `/order-status/${to.params.id}` : '/order-status';
    },
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
  },
  {
    path: '/kasir',
    name: 'KasirDashboard',
    component: KasirDashboard,
    meta: { requiresAuth: true, role: 'cashier' },
  },
  {
    path: '/admin',
    name: 'AdminDashboard',
    component: AdminDashboard,
    meta: { requiresAuth: true, role: 'admin' },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

router.beforeEach((to, from, next) => {
  const { isAuthenticated, currentUser } = useAuth();

  if (to.meta.requiresAuth) {
    if (!isAuthenticated.value) {
      return next({ path: '/login', query: { redirect: to.fullPath } });
    }

    const userRole = currentUser.value?.role;
    const requiredRole = to.meta.role;

    if (requiredRole === 'admin' && userRole !== 'admin') {
      return next(userRole === 'cashier' ? '/kasir' : '/');
    }

    if (requiredRole === 'cashier' && userRole !== 'cashier' && userRole !== 'admin') {
      return next('/');
    }
  }

  next();
});

export default router;
