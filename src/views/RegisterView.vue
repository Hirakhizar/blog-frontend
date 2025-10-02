<template>
  <div class="container d-flex justify-content-center align-items-center vh-100">
    <div class="card shadow p-4" style="width: 400px;">
      <h3 class="text-center mb-4">Register</h3>
      <form @submit.prevent="registerUser">
        <div class="mb-3">
          <input v-model="form.name" type="text" placeholder="Name" class="form-control" />
        </div>
        <div class="mb-3">
          <input v-model="form.email" type="email" placeholder="Email" class="form-control" />
        </div>
        <div class="mb-3">
          <input v-model="form.password" type="password" placeholder="Password" class="form-control" />
        </div>
        <button class="btn btn-success w-100">Register</button>
      </form>
      <p class="mt-3 text-center">
        Already have an account? <RouterLink to="/login">Login</RouterLink>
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

const form = reactive({ name: "", email: "", password: "" });

const registerUser = async () => {
  try {
    await auth.register(form);
    router.push("/");
  } catch (e) {
    alert("Registration failed!");
  }
};
</script>
