<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import SiteLogo from "./SiteLogo.vue";
import { indicatorReady, indicatorStyle } from "./siteNavState";

defineProps<{ inner?: boolean }>();

const navigation = [
  { to: "/about", label: "简介" },
  { to: "/projects", label: "项目" },
  { to: "/photography", label: "摄影" },
  { to: "/calligraphy", label: "书法" },
];

const route = useRoute();
const navElement = ref<HTMLElement | null>(null);
let resizeObserver: ResizeObserver | null = null;

function activeLink() {
  const activeIndex = navigation.findIndex(
    (item) => route.path === item.to || route.path.startsWith(`${item.to}/`),
  );
  if (activeIndex < 0) return null;
  return navElement.value?.querySelectorAll("a")[activeIndex] || null;
}

function updateIndicator(target?: HTMLElement) {
  const nav = navElement.value;
  if (!nav) return;
  const link = target || activeLink();
  if (!link) {
    indicatorStyle.value = { width: "0px", transform: "translateX(0px)" };
    return;
  }
  const navRect = nav.getBoundingClientRect();
  const linkRect = link.getBoundingClientRect();
  indicatorStyle.value = {
    width: `${linkRect.width}px`,
    transform: `translateX(${linkRect.left - navRect.left}px)`,
  };
}

function moveIndicator(event: MouseEvent | FocusEvent) {
  updateIndicator(event.currentTarget as HTMLElement);
}

function resetIndicator() {
  updateIndicator();
}

watch(() => route.fullPath, () => nextTick(resetIndicator));

onMounted(() => {
  nextTick(() => {
    resetIndicator();
    if (navElement.value) {
      resizeObserver = new ResizeObserver(resetIndicator);
      resizeObserver.observe(navElement.value);
    }
    requestAnimationFrame(() => {
      indicatorReady.value = true;
    });
  });
  document.fonts?.ready.then(resetIndicator);
});

onUnmounted(() => resizeObserver?.disconnect());
</script>

<template>
  <header class="site-header" :class="{ 'site-header--inner': inner }">
    <RouterLink class="brand" to="/" aria-label="静听风声首页">
      <SiteLogo :size="28" />
      <span>静听风声</span>
    </RouterLink>
    <nav
      v-if="inner"
      ref="navElement"
      class="site-nav"
      :class="{ 'site-nav--ready': indicatorReady }"
      aria-label="栏目导航"
      @mouseleave="resetIndicator"
    >
      <RouterLink
        v-for="item in navigation"
        :key="item.to"
        :to="item.to"
        @mouseenter="moveIndicator"
        @focus="moveIndicator"
        @blur="resetIndicator"
      >
        {{ item.label }}
      </RouterLink>
      <span class="site-nav__indicator" :style="indicatorStyle" aria-hidden="true" />
    </nav>
    <span v-else class="site-header__edition">PERSONAL COLLECTION / 2026</span>
  </header>
</template>

<style scoped lang="scss">
.site-header {
  width: var(--content-wide);
  min-height: 5rem;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--my-line-color);
  font-family: var(--font-english);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.875rem;
  min-height: 2.75rem;
  color: var(--my-text-color);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  font-family: "Noto Serif SC", serif;
}

.site-header__edition {
  color: var(--my-muted-color);
  font-size: 0.625rem;
  font-weight: 500;
  letter-spacing: 0.15em;
}

.site-header--inner {
  gap: 2rem;
}

.site-nav {
  position: relative;
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 1.75rem;

  a {
    position: relative;
    min-height: 2.75rem;
    display: inline-flex;
    align-items: center;
    color: var(--my-muted-color);
    font-family: var(--font-body);
    font-size: 0.8125rem;
    white-space: nowrap;
    transition: color 160ms ease;

    &:hover,
    &.router-link-active {
      color: var(--my-main-text-color);
    }
  }
}

.site-nav__indicator {
  position: absolute;
  bottom: 0.375rem;
  left: 0;
  height: 1px;
  background: var(--my-main-color);
  pointer-events: none;
}

.site-nav--ready .site-nav__indicator {
  transition: transform 180ms ease, width 180ms ease;
}

@media (max-width: 640px) {
  .site-header {
    width: calc(100% - 12.3077vw);
    min-height: 4rem;
  }

  .brand {
    font-size: 0.625rem;
    gap: 0.625rem;
  }

  .site-header--inner {
    padding-top: 0.625rem;
    flex-wrap: wrap;
    gap: 0;
  }

  .site-nav {
    width: 100%;
    margin-left: 0;
    justify-content: space-between;
    gap: 0.75rem;

    a {
      min-height: 3rem;
      font-size: 0.75rem;
    }
  }

  .site-header__edition {
    font-size: 0.5rem;
    letter-spacing: 0.08em;
  }
}
</style>
