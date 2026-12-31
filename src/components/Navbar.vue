<template>
  <header data-ui="navbar" class="navbar">
    <div class="nav-brand">
      <div class="logo-icon" aria-hidden="true">
        <Database :size="20" />
      </div>
      <div class="brand-text">
        <h1 class="brand-title">DB-Sync <span class="badge-tag">v{{ displayVersion }}</span></h1>
        <p class="brand-subtitle">Remote PMA &rarr; Local MySQL</p>
      </div>
    </div>

    <p class="profile-route">
      {{ remoteDatabase || 'Remote not configured' }}
      <span aria-hidden="true">→</span>
      {{ localDatabase || 'Local not configured' }}
    </p>

    <div class="nav-profile">
        <label class="sr-only" for="main-connection-select">Select database connection</label>
      <BaseSelect
        id="main-connection-select"
        :model-value="selectedPreset"
        :options="presetSelectOptions"
        direction="down"
        placeholder="Select saved connection"
        aria-label="Select database connection"
        trigger-class="w-[180px] max-w-[180px]"
        @update:model-value="$emit('select-preset', $event)"
      />
    </div>

    <div class="profile-actions">
      <button class="btn btn-secondary btn-sm" type="button" @click="$emit('edit-config')">Edit Connection</button>
      <button class="btn btn-primary btn-sm" type="button" @click="$emit('create-profile')">New Profile</button>
      <button
        class="btn btn-secondary btn-sm w-[var(--control-height)] !px-0"
        type="button"
        :aria-label="themeAriaLabel"
        :title="themeAriaLabel"
        @click="cycleTheme"
      >
        <Moon v-if="themeMode === 'dark'" :size="16" aria-hidden="true" />
        <Sun v-else-if="themeMode === 'light'" :size="16" aria-hidden="true" />
        <Monitor v-else :size="16" aria-hidden="true" />
      </button>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue';
import { Database, Monitor, Moon, Sun } from 'lucide-vue-next';
import packageJson from '../../package.json';
import BaseSelect from './common/BaseSelect.vue';
import { useTheme } from '../composables/useTheme.js';

const props = defineProps({
  isSyncing: {
    type: Boolean,
    default: false,
  },
  appVersion: {
    type: String,
    default: '',
  },
  selectedPreset: { type: String, default: '' },
  presetOptions: { type: Object, default: () => ({}) },
  remoteDatabase: { type: String, default: '' },
  localDatabase: { type: String, default: '' },
});

const { themeMode, cycleTheme } = useTheme();
const themeLabel = computed(() => {
  if (themeMode.value === 'dark') return 'Dark';
  if (themeMode.value === 'light') return 'Light';
  return 'System';
});
const themeAriaLabel = computed(() => `Tema: ${themeLabel.value} (klik untuk ganti)`);

const displayVersion = computed(() => props.appVersion || packageJson.version);
const presetSelectOptions = computed(() =>
  Object.keys(props.presetOptions || {}).map((name) => ({ value: name, label: name }))
);

defineEmits(['trigger-sync', 'select-preset', 'edit-config', 'create-profile']);
</script>
