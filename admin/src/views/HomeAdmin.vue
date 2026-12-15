<script setup lang="ts">
import { LoaderCircle, Save } from "lucide-vue-next";
import { onMounted, ref } from "vue";
import type { HomeCard } from "@shared/types";
import ImageField from "../components/ImageField.vue";
import { adminApi, adminRequest, errorMessage } from "../api";

interface HomeForm {
  name: string;
  avatar: string;
  cards: HomeCard[];
}

const form = ref<HomeForm>({ name: "", avatar: "", cards: [] });
const loading = ref(true);
const saving = ref(false);
const message = ref("");
const error = ref("");

onMounted(async () => {
  try {
    const content = await adminApi.getContent();
    form.value = {
      name: content.profile.name,
      avatar: content.profile.avatar,
      cards: structuredClone(content.homeCards),
    };
  } catch (reason) {
    error.value = errorMessage(reason);
  } finally {
    loading.value = false;
  }
});

async function save() {
  saving.value = true;
  message.value = "";
  error.value = "";
  try {
    await adminRequest("/home", { method: "PUT", body: form.value });
    message.value = "首页内容已保存，前台会显示最新头像和栏目。";
  } catch (reason) {
    error.value = errorMessage(reason);
  } finally {
    saving.value = false;
  }
}
</script>

<template>
  <div class="admin-page">
    <header class="admin-page__header">
      <div>
        <p class="admin-kicker">HOMEPAGE</p>
        <h1>首页管理</h1>
      </div>
    </header>

    <p v-if="message" class="admin-message" role="status">{{ message }}</p>
    <p v-if="error" class="admin-message admin-message--error" role="alert">{{ error }}</p>
    <p v-if="loading" class="admin-loading">正在读取首页内容…</p>
    <form v-else class="admin-editor" @submit.prevent="save">
      <div class="admin-editor__header">
        <h2>首页头像</h2>
      </div>
      <div class="admin-form-grid">
        <div class="admin-field admin-field--full">
          <label for="home-name">首页名称</label>
          <input id="home-name" v-model="form.name" required />
        </div>
        <ImageField v-model="form.avatar" label="首页头像图片" />
      </div>

      <div class="admin-subheading">
        <h2>个人栏目</h2>
        <p class="admin-batch-note">固定四个栏目，可修改图片、文字、链接和背景色。</p>
      </div>
      <div class="home-admin-grid">
        <section
          v-for="(card, index) in form.cards"
          :key="index"
          class="admin-photo-editor home-admin-card"
        >
          <div class="admin-editor__header">
            <h3>栏目 {{ String(index + 1).padStart(2, "0") }}</h3>
          </div>
          <div class="admin-form-grid">
            <div class="admin-field">
              <label :for="`home-card-title-${index}`">栏目名称</label>
              <input :id="`home-card-title-${index}`" v-model="card.title" required />
            </div>
            <div class="admin-field">
              <label :for="`home-card-english-${index}`">英文名称</label>
              <input :id="`home-card-english-${index}`" v-model="card.english" required />
            </div>
            <div class="admin-field admin-field--full">
              <label :for="`home-card-route-${index}`">站内链接</label>
              <input
                :id="`home-card-route-${index}`"
                v-model="card.route"
                placeholder="/projects"
                required
              />
            </div>
            <div class="admin-field admin-field--full">
              <label :for="`home-card-ground-${index}`">栏目背景色</label>
              <input
                :id="`home-card-ground-${index}`"
                v-model="card.ground"
                class="home-admin-color"
                type="color"
                required
              />
            </div>
            <ImageField v-model="card.image" :label="`栏目 ${index + 1} 图片`" />
          </div>
        </section>
      </div>

      <div class="admin-form-actions">
        <button class="admin-button" type="submit" :disabled="saving">
          <LoaderCircle v-if="saving" class="spin" :size="16" aria-hidden="true" />
          <Save v-else :size="16" aria-hidden="true" />
          {{ saving ? "正在保存" : "保存首页" }}
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped lang="scss">
.home-admin-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
}

.home-admin-card {
  min-width: 0;

  .admin-editor__header {
    margin-bottom: 1rem;
  }

  h3 {
    margin: 0;
    font-size: 1rem;
    font-weight: 500;
  }
}

.home-admin-color {
  padding: 0.3rem !important;
  cursor: pointer;
}

@media (max-width: 1100px) {
  .home-admin-grid {
    grid-template-columns: 1fr;
  }
}
</style>
