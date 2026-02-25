import { createRouter, createWebHistory } from "vue-router";

import HomePage from "../pages/HomePage.vue";
import Actus from "../pages/Actus.vue";
import Equipes from "../pages/Equipes.vue";
import Calendrier from "../pages/Calendrier.vue";
import Classement from "../pages/Classement.vue";

const routes = [
  { path: "/", component: HomePage },
  { path: "/actus", component: Actus },
  { path: "/equipes", component: Equipes },
  { path: "/calendrier", component: Calendrier },
  { path: "/classement", component: Classement },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
