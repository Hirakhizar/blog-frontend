<template>
  <div class="container py-4">
    <div class="row justify-content-center">
      <div class="col-md-8">
        <div class="card shadow">
          <div class="card-header bg-primary text-white">
            <h4 class="mb-0">➕ Add New Post</h4>
          </div>
          <div class="card-body">
            <form @submit.prevent="createPost">
              <!-- Title -->
              <div class="mb-3">
                <label for="title" class="form-label">Title</label>
                <input
                  v-model="form.title"
                  type="text"
                  class="form-control"
                  id="title"
                  placeholder="Enter post title"
                  required
                />
              </div>

              <!-- Content -->
              <div class="mb-3">
                <label for="content" class="form-label">Content</label>
                <textarea
                  v-model="form.content"
                  class="form-control"
                  id="content"
                  rows="5"
                  placeholder="Write your post here..."
                  required
                ></textarea>
              </div>

              <!-- Submit -->
              <button class="btn btn-success" :disabled="loading">
                <span v-if="loading">
                  <i class="bi bi-arrow-repeat spin"></i> Saving...
                </span>
                <span v-else>
                  <i class="bi bi-check2-circle"></i> Save Post
                </span>
              </button>
              <RouterLink to="/posts" class="btn btn-secondary ms-2">
                Cancel
              </RouterLink>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";

const router = useRouter();
const loading = ref(false);

const form = reactive({
  title: "",
  content: "",
});

const createPost = async () => {
  try {
    loading.value = true;

    // Laravel API call
    const response = await axios.post(
      "http://127.0.0.1:8000/posts",
      {
        title: form.title,
        content: form.content,
      },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`, // token from login
          Accept: "application/json",
        },
      }
    );

    console.log("✅ Post Created:", response.data);

    // Redirect to posts list
    router.push("/posts");
  } catch (error) {
    console.error("❌ Error creating post:", error.response?.data || error.message);
    alert("Failed to create post. Please check input or login again.");
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.spin {
  animation: spin 1s linear infinite;
}
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>
