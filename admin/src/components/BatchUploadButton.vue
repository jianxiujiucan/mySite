<script setup lang="ts">
import { LoaderCircle, Upload } from "lucide-vue-next";
import { ref } from "vue";

withDefaults(
  defineProps<{
    busy?: boolean;
    disabled?: boolean;
    completed?: number;
    total?: number;
    label?: string;
  }>(),
  {
    busy: false,
    disabled: false,
    completed: 0,
    total: 0,
    label: "批量上传",
  },
);

const emit = defineEmits<{
  select: [files: File[]];
}>();

const fileInput = ref<HTMLInputElement | null>(null);

function selectFiles(event: Event) {
  const input = event.target as HTMLInputElement;
  const files = Array.from(input.files || []);
  input.value = "";
  if (files.length) emit("select", files);
}
</script>

<template>
  <input
    ref="fileInput"
    class="admin-file-input"
    type="file"
    multiple
    accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
    @change="selectFiles"
  />
  <button
    class="admin-button admin-button--secondary"
    type="button"
    :disabled="disabled || busy"
    :aria-busy="busy"
    @click="fileInput?.click()"
  >
    <LoaderCircle v-if="busy" class="spin" :size="16" aria-hidden="true" />
    <Upload v-else :size="16" aria-hidden="true" />
    {{ busy ? `正在上传 ${completed} / ${total}` : label }}
  </button>
</template>
