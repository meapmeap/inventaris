import { createRouter, createWebHistory } from "vue-router";
import routes from '../domains/routes';

const router = createRouter({
  history: createWebHistory(),
  routes: routes
})

export default router