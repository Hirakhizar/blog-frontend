<template>
  <div class="d-flex">
    <!-- Sidebar -->
    <SideBar />

    <!-- Main Content -->
    <div class="flex-grow-1 p-4">
      <router-view />
    </div>
  </div>
</template>

<script setup>
import SideBar from "../components/SideBar.vue";
</script>
