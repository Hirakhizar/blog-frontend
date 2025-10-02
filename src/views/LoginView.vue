<template>
  <div class="container d-flex justify-content-center align-items-center vh-100">
    <div class="card shadow p-4" style="width: 400px;">
      <h3 class="text-center mb-4">Login</h3>
      <form @submit.prevent="loginUser">
        <div class="mb-3">
          <input v-model="form.email" type="email" placeholder="Email" class="form-control" />
        </div>
        <div class="mb-3">
          <input v-model="form.password" type="password" placeholder="Password" class="form-control" />
        </div>
        <button class="btn btn-primary w-100">Login</button>
      </form>
      <p class="mt-3 text-center">
        Don't have an account? <RouterLink to="/register">Register</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { reactive } from "vue";
import { useAuthStore } from "../stores/auth";
import { useRouter } from "vue-router";

const auth = useAuthStore();
const router = useRouter();

const form = reactive({ email: "", password: "" });

const loginUser = async () => {
  try {
    await auth.login(form);
    router.push("/");
  } catch (e) {
    alert("Invalid credentials!");
  }
};
</script>
