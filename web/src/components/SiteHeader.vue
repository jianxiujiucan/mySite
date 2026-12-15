<script setup lang="ts">
defineProps<{ inner?: boolean }>();

const navigation = [
  { to: "/about", label: "简介" },
  { to: "/projects", label: "项目" },
  { to: "/photography", label: "摄影" },
  { to: "/calligraphy", label: "书法" },
];
</script>

<template>
  <header class="site-header" :class="{ 'site-header--inner': inner }">
    <RouterLink class="brand" to="/" aria-label="静听风声首页">
      <span class="brand__seal" aria-hidden="true" />
      <span>静听风声</span>
    </RouterLink>
    <nav v-if="inner" class="site-nav" aria-label="栏目导航">
      <RouterLink v-for="item in navigation" :key="item.to" :to="item.to">
        {{ item.label }}
      </RouterLink>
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

.brand__seal {
  width: 0.875rem;
  height: 0.875rem;
  border-radius: 2px;
  background: var(--my-main-color);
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

    &::after {
      content: "";
      position: absolute;
      right: 0;
      bottom: 0.375rem;
      left: 0;
      height: 1px;
      background: var(--my-main-color);
      transform: scaleX(0);
      transition: transform 160ms ease;
    }

    &:hover,
    &.router-link-active {
      color: var(--my-main-text-color);
    }

    &.router-link-active::after {
      transform: scaleX(1);
    }
  }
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
