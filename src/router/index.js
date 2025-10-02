import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../stores/auth";

// Views
import LoginView from "../views/LoginView.vue";
import RegisterView from "../views/RegisterView.vue";
import DashboardLayout from "../layouts/DashboardLayout.vue";
import HomeView from "../views/HomeView.vue";
import AboutView from "../views/AboutView.vue";
import ServicesView from "../views/ServicesView.vue";
import ContactView from "../views/ContactView.vue";
import PostView from "../views/PostView.vue";
import CreatePostView from "../views/CreatePostView.vue";
const routes = [
  // Public Routes
  { path: "/login", name: "login", component: LoginView },
  { path: "/register", name: "register", component: RegisterView },
 



  // Protected Routes inside Dashboard Layout
  {
    path: "/",
    component: DashboardLayout,
    meta: { requiresAuth: true },
    children: [
      { path: "", name: "home", component: HomeView },
      { path: "about", name: "about", component: AboutView },
      { path: "services", name: "services", component: ServicesView },
      { path: "contact", name: "contact", component: ContactView },
      { path: "posts", name: "posts", component: PostView },
      { path: "posts/create", name: "posts/create", component: CreatePostView },
        
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Navigation Guard
router.beforeEach((to, from, next) => {
  const auth = useAuthStore();
  if (to.meta.requiresAuth && !auth.token) {
    next("/login");
  } else if ((to.name === "login" || to.name === "register") && auth.token) {
    next("/"); // Already logged in → go dashboard
  } else {
    next();
  }
});

export default router;
