<template>
  <div data-ui="connection" class="connection-settings">
    <aside class="connection-settings-nav" role="tablist" aria-label="Kategori konfigurasi database">
      <div class="connection-nav-group">
        <span class="eyebrow px-2.5 pb-1">Connections</span>
        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'remote'"
          data-tab="remote"
          class="connection-nav-item"
          :class="{ active: activeTab === 'remote' }"
          @click="activeTab = 'remote'"
        >
          <Globe :size="15" aria-hidden="true" />
          <span>Remote PMA</span>
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'local'"
          data-tab="local"
          class="connection-nav-item"
          :class="{ active: activeTab === 'local' }"
          @click="activeTab = 'local'"
        >
          <Server :size="15" aria-hidden="true" />
          <span>MySQL Lokal</span>
        </button>
      </div>

      <div class="connection-preset-meta">
        <span class="eyebrow">Active Profile</span>
        <strong class="truncate text-[12px] font-semibold text-ink">
          {{ selectedPresetName || 'Not selected' }}
        </strong>
      </div>
    </aside>

    <div class="connection-settings-body">
      <div class="connection-settings-content">
        <div class="connection-section-head">
          <h3>{{ activeTab === 'remote' ? 'Remote PMA Connection' : 'Local MySQL Connection' }}</h3>
          <p class="subtitle">
            {{
              activeTab === 'remote'
                ? 'Configure the phpMyAdmin URL, login credentials, and source database.'
                : 'Configure the host, port, credentials, and local target database.'
            }}
          </p>
        </div>

        <PmaConnectionTab
          v-show="activeTab === 'remote'"
          :config="pmaConfig"
          @update:config="$emit('update:pma-config', $event)"
        />

        <LocalConnectionTab
          v-show="activeTab === 'local'"
          :config="localConfig"
          @update:config="$emit('update:local-config', $event)"
        />
      </div>

      <footer class="connection-settings-footer">
        <button
          class="btn btn-danger btn-sm"
          type="button"
          :disabled="!selectedPresetName"
          @click="deletePreset"
        >
          <Trash2 :size="13" aria-hidden="true" />
          <span>Delete Profile</span>
        </button>

        <button
          type="button"
          class="btn btn-primary btn-sm"
          title="Simpan perubahan ke preset yang dipilih"
          :disabled="!selectedPresetName"
          @click="updatePreset"
        >
          <Save :size="13" aria-hidden="true" />
          <span>Simpan Perubahan</span>
        </button>
      </footer>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { Globe, Save, Server, Trash2 } from 'lucide-vue-next';
import { usePresets } from '../composables/usePresets.js';
import PmaConnectionTab from './connection/PmaConnectionTab.vue';
import LocalConnectionTab from './connection/LocalConnectionTab.vue';

const props = defineProps({
  pmaConfig: { type: Object, required: true },
  localConfig: { type: Object, required: true },
  selectedPreset: { type: String, default: '' },
  requestConfirmation: { type: Function, required: true },
  requestInput: { type: Function, required: true },
  notifyToast: { type: Function, required: true },
});

const emit = defineEmits([
  'update:pma-config',
  'update:local-config',
  'update:selected-preset',
  'test-pma',
  'test-local',
  'preset-changed',
]);

const activeTab = ref('remote');
const pmaConfig = ref({ ...props.pmaConfig });
const localConfig = ref({ ...props.localConfig });

watch(() => props.pmaConfig, (val) => { pmaConfig.value = { ...val }; }, { deep: true });
watch(() => props.localConfig, (val) => { localConfig.value = { ...val }; }, { deep: true });

const {
  presets,
  selectedPresetName,
  loadPresetList,
  createPreset,
  updatePreset,
  deletePreset,
  selectPreset,
} = usePresets({
  pmaConfig,
  localConfig,
  emit,
  notifyToast: props.notifyToast,
  requestInput: props.requestInput,
  requestConfirmation: props.requestConfirmation,
});

watch(() => props.selectedPreset, (val) => {
  if (val !== undefined && val !== selectedPresetName.value) {
    selectedPresetName.value = val;
  }
});

onMounted(() => {
  loadPresetList();
});

defineExpose({
  presets,
  selectedPresetName,
  createPreset,
  selectPreset,
  updatePreset,
  deletePreset,
});
</script>
