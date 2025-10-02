<template>
  <div class="container py-4">
    <!-- Header Row -->
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="text-primary mb-0">📑 Posts</h1>
      <RouterLink to="/posts/create" class="btn btn-success">
        <i class="bi bi-plus-circle"></i> Add Post
      </RouterLink>
    </div>

    <!-- Post List -->
    <div class="row">
      <div 
        class="col-md-4 mb-4" 
        v-for="post in posts" 
        :key="post.id"
      >
        <div class="card shadow-sm h-100">
          <div class="card-body">
            <h5 class="card-title">{{ post.title }}</h5>
            <p class="card-text text-muted">
              {{ post.excerpt }}
            </p>
            <RouterLink 
              :to="`/posts/${post.id}`" 
              class="btn btn-outline-primary btn-sm"
            >
              Read More
            </RouterLink>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="posts.length === 0" class="text-center text-muted mt-5">
      <i class="bi bi-inbox fs-1"></i>
      <p>No posts available yet.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { RouterLink } from "vue-router";

// Dummy posts for now
const posts = ref([]);

onMounted(() => {
  posts.value = [
    { id: 1, title: "First Post", excerpt: "This is a short summary of the first post." },
    { id: 2, title: "Second Post", excerpt: "Here’s some info about the second post." },
    { id: 3, title: "Third Post", excerpt: "Another interesting post summary goes here." },
  ];
});
</script>
