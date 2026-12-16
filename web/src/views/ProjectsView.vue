<script setup lang="ts">
import { ArrowUpRight } from "lucide-vue-next";
import { onMounted, ref } from "vue";
import { api } from "../services/api";
import { projects as initialProjects } from "@shared/content";
import PageHeading from "../components/PageHeading.vue";
import SiteFooter from "../components/SiteFooter.vue";
import SiteHeader from "../components/SiteHeader.vue";

const projects = ref(initialProjects);
onMounted(async () => {
  projects.value = await api.getProjects();
});
</script>

<template>
  <div class="page-shell">
    <SiteHeader inner />
    <main id="main-content" class="page-main">
      <PageHeading
        title="项目"
        english="PROJECTS"
        description="独立完成设计到前端，以及页面逻辑到后端服务。"
      />

      <div class="project-grid">
        <a
          v-for="project in projects"
          :key="project.slug"
          class="project-card"
          :href="project.relatedRoute"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div class="project-card__image">
            <img
              :src="project.image"
              :alt="`${project.title}界面示意`"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="project-card__body">
            <div class="project-card__title">
              <h2>{{ project.title }}</h2>
            </div>
            <p class="project-card__description">{{ project.description }}</p>
          </div>
        </a>
      </div>
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped lang="scss">
.project-grid {
  margin-top: 3.5rem;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
}

.project-card {
  padding: 1rem;
  display: flex;
  align-items: center;
  gap: 1.25rem;
  overflow: hidden;
  border-left: 2px solid var(--my-text-color);
  background: var(--my-surface-color);
  transition: transform 180ms ease, box-shadow 180ms ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 30px var(--my-shadow-color);
  }
}

.project-card__image {
  width: 100px;
  height: 100px;
  flex: 0 0 100px;
  overflow: hidden;
  background: var(--my-secondary-color);

  img {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
    transition: transform 350ms ease;

    .project-card:hover & {
      transform: scale(1.025);
    }
  }
}

.project-card__body {
  min-width: 0;
  flex: 1;
}

.project-card__title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;

  h2 {
    margin: 0;
    font-family: var(--font-display);
    font-size: 1.25rem;
    font-weight: 500;
  }

  svg {
    flex: 0 0 auto;
    color: var(--my-main-text-color);
  }
}

.project-card__description {
  margin: 0.625rem 0 0;
  color: var(--my-muted-color);
  font-size: 0.875rem;
  line-height: 1.7;
  white-space: pre-line;
}

@media (max-width: 640px) {
  .project-grid {
    margin-top: 2rem;
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .project-card {
    padding: 0.875rem;
    gap: 1rem;
  }
}
</style>
