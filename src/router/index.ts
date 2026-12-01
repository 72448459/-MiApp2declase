import { createRouter, createWebHistory } from '@ionic/vue-router';
import type { RouteRecordRaw } from 'vue-router';

import HomePage from '../views/HomePage.vue';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/home',
  },
  {
    path: '/home',
    name: 'Home',
    component: HomePage,
  },
  {
    path: '/estudiantes',
    name: 'Estudiantes',
    component: () => import('../views/Registros/Estudiantes.vue'),
  },
  {
    path: '/cursos',
    name: 'Cursos',
    component: () => import('../views/Registros/cursos.vue'),
  },
  {
    path: '/libros',
    name: 'Libros',
    component: () => import('../views/Registros/libros.vue'),
  },
  {
    path: '/usuarios',
    name: 'Usuarios',
    component: () => import('../views/Registros/usuarios.vue'),
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

// Ionic oculta la página anterior durante la navegación. Quita el foco del
// control activado antes de que esa página quede oculta para evitar el aviso
// de aria-hidden cuando el foco sigue dentro de ella.
router.beforeEach(() => {
  const elementoEnfocado = document.activeElement;
  if (elementoEnfocado instanceof HTMLElement) elementoEnfocado.blur();
});

export default router;
