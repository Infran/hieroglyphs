import { createRouter, createWebHistory } from "vue-router";

import Home from "./components/Home.vue";
import CnpjDecipher from "./components/CnpjDecipher.vue";
import CpfDecipher from "./components/CpfDecipher.vue";
import Settings from "./components/Settings.vue";

const routes = [
  { path: "/", name: "Home", component: Home },
  { path: "/cpf", name: "CPF", component: CpfDecipher },
  { path: "/cnpj", name: "CNPJ", component: CnpjDecipher },
  { path: "/settings", name: "Settings", component: Settings },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
