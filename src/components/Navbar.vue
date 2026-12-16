<template>
  <header data-ui="navbar" class="navbar">
    <div class="nav-brand">
      <div class="logo-icon" aria-hidden="true">
        <Database :size="20" />
      </div>
      <div class="brand-text">
        <h1 class="brand-title">DB-Sync <span class="badge-tag">v{{ displayVersion }}</span></h1>
        <p class="brand-subtitle">PMA Remote &rarr; MySQL Lokal</p>
      </div>
    </div>

    <div class="nav-status">
      <!-- Remote PMA Badge -->
      <button class="status-pill" :class="pmaStatus.connected ? 'pill-success' : 'pill-muted'" type="button" :disabled="testingPma" title="Klik untuk mengetes koneksi PMA" @click="$emit('test-pma')">
        <span v-if="testingPma" class="spin-sm"></span>
        <span v-else class="dot" :class="{ pulse: pmaStatus.connected }"></span>
        <span class="label">PMA:</span>
        <span class="value">{{ pmaStatus.connected ? 'Terhubung' : 'Terputus' }}</span>
      </button>

      <!-- Local MySQL Badge -->
      <button class="status-pill" :class="localStatus.connected ? 'pill-success' : 'pill-muted'" type="button" :disabled="testingLocal" title="Klik untuk mengetes koneksi MySQL lokal" @click="$emit('test-local')">
        <span v-if="testingLocal" class="spin-sm"></span>
        <span v-else class="dot" :class="{ pulse: localStatus.connected }"></span>
        <span class="label">MySQL Lokal:</span>
        <span class="value">{{ localStatus.connected ? 'Terhubung' : 'Terputus' }}</span>
      </button>
    </div>

    <div class="nav-profile">
      <p class="profile-route">
        {{ remoteDatabase || 'Remote belum diatur' }}
        <span aria-hidden="true">→</span>
        {{ localDatabase || 'Lokal belum diatur' }}
      </p>
      <label class="sr-only" for="main-connection-select">Pilih koneksi database</label>
      <BaseSelect
        id="main-connection-select"
        :model-value="selectedPreset"
        :options="presetSelectOptions"
        direction="down"
        placeholder="Pilih koneksi tersimpan"
        aria-label="Pilih koneksi database"
        trigger-class="w-[180px] max-w-[180px]"
        @update:model-value="$emit('select-preset', $event)"
      />
    </div>

    <div class="profile-actions">
      <button class="btn btn-secondary btn-sm" type="button" @click="$emit('edit-config')">Edit Koneksi</button>
      <button class="btn btn-primary btn-sm" type="button" @click="$emit('create-profile')">Buat Profil</button>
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
  pmaStatus: {
    type: Object,
    default: () => ({ connected: false }),
  },
  localStatus: {
    type: Object,
    default: () => ({ connected: false }),
  },
  isSyncing: {
    type: Boolean,
    default: false,
  },
  appVersion: {
    type: String,
    default: '',
  },
  testingPma: { type: Boolean, default: false },
  testingLocal: { type: Boolean, default: false },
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

defineEmits(['trigger-sync', 'test-pma', 'test-local', 'select-preset', 'edit-config', 'create-profile']);
</script>
