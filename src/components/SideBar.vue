<template>
  <div class="d-flex flex-column flex-shrink-0 p-3 bg-light shadow" style="width: 250px; min-height: 100vh;">
    <h2 class="fs-4 fw-bold text-primary mb-4">My Sidebar</h2>
    <ul class="nav nav-pills flex-column mb-auto">
      <li class="nav-item">
          <RouterLink to="/" class="nav-link" active-class="active" exact>
          <i class="bi bi-house"></i> Home
        </RouterLink>
      </li>
      <li>
       <RouterLink to="/about" class="nav-link" active-class="active">
          <i class="bi bi-info-circle"></i> About
        </RouterLink>
      </li>
      <li>
       <RouterLink to="/services" class="nav-link" active-class="active">
          <i class="bi bi-gear"></i> Services
        </RouterLink>
      </li>
       <li>
        <RouterLink to="/posts" class="nav-link" active-class="active">
          <i class="bi bi-file-earmark-text"></i> Posts
        </RouterLink>
      </li>
    </ul>
    <hr />
    <div>
      <a href="#" class="btn btn-outline-primary w-100">
        <i class="bi bi-box-arrow-right"></i> Logout
      </a>
    </div>
  </div>
</template>

<script setup>
// Simple sidebar, no logic yet
</script>

<style scoped>
/* Extra custom tweaks if needed */
</style>
