<template>
  <div class="toast-stack" role="status" aria-live="polite" aria-atomic="false">
    <TransitionGroup name="toast">
      <article
        v-for="toast in toasts"
        :key="toast.id"
        class="app-toast"
        :class="`app-toast-${toast.type}`"
      >
        <span class="toast-icon" aria-hidden="true">
          <Check v-if="toast.type === 'success'" :size="13" />
          <AlertCircle v-else-if="toast.type === 'error'" :size="13" />
          <Info v-else :size="13" />
        </span>
        <div class="toast-copy">
          <strong>{{ toast.title }}</strong>
          <p>{{ toast.message }}</p>
        </div>
        <button
          class="toast-close"
          type="button"
          :aria-label="`Tutup notifikasi: ${toast.title}`"
          @click="$emit('dismiss', toast.id)"
        >
          <X :size="14" aria-hidden="true" />
        </button>
      </article>
    </TransitionGroup>
  </div>
</template>

<script setup>
import { Check, AlertCircle, Info, X } from 'lucide-vue-next';

defineProps({
  toasts: {
    type: Array,
    required: true,
  },
});

defineEmits(['dismiss']);
</script>

