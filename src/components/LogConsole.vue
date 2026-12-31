<template>
  <div data-ui="logs" class="glass-panel log-console-card">
    <!-- Log Console Toolbar -->
    <div class="console-toolbar">
      <div class="toolbar-left">
        <span class="console-title">
          <Terminal :size="15" aria-hidden="true" />
          Console Log
        </span>
        <span class="log-count">({{ filteredLogs.length }} entri)</span>
        <button
          v-if="tableFilter"
          type="button"
          class="inline-flex items-center gap-1 rounded bg-[var(--primary-light)] px-2 py-0.5 text-[11px] font-medium text-[#c5cdff] ring-1 ring-[#7887ff]/40 hover:bg-[#7887ff]/25"
          title="Klik untuk hapus filter tabel"
          @click="$emit('clear-table-filter')"
        >
          <span class="font-mono">{{ tableFilter }}</span>
          <X :size="12" aria-hidden="true" />
        </button>
      </div>

      <!-- Filter Buttons & Search -->
      <div class="toolbar-right">
        <div class="filter-pills">
          <button
            v-for="lvl in ['all', 'info', 'success', 'warning', 'error']"
            :key="lvl"
            type="button"
            class="filter-pill"
            :class="{ active: currentFilter === lvl, [lvl]: true }"
            @click="currentFilter = lvl"
          >
            {{ lvl.toUpperCase() }}
          </button>
        </div>

        <input
          v-model="searchQuery"
          type="text"
          class="form-input search-input"
          aria-label="Cari log"
          placeholder="Cari log..."
        />

        <button type="button" class="btn btn-secondary btn-icon" aria-label="Salin log" title="Salin Log" @click="copyLogs">
          <Copy :size="14" aria-hidden="true" />
        </button>

        <button type="button" class="btn btn-danger btn-icon" aria-label="Bersihkan log" title="Bersihkan Log" @click="$emit('clear-logs')">
          <Trash2 :size="14" aria-hidden="true" />
        </button>
      </div>
    </div>

    <!-- Log Display Window -->
    <div ref="logContainer" class="log-window font-mono">
      <div v-if="filteredLogs.length === 0" class="empty-log">
        <span>Belum ada log aktivitas sinkronisasi. Tekan "Mulai Sinkronisasi Data" untuk melihat alur kerja.</span>
      </div>

      <div
        v-for="(log, idx) in filteredLogs"
        :key="idx"
        class="log-row"
        :class="`log-${log.type === 'warn' ? 'warning' : log.type}`"
      >
        <span class="log-time">[{{ log.timestamp }}]</span>
        <component
          :is="getLogIcon(log.type)"
          class="log-status-icon"
          :size="13"
          aria-hidden="true"
        />
        <span class="log-level-badge">{{ (log.type === 'warn' ? 'WARNING' : log.type).toUpperCase() }}</span>
        <span class="log-msg">{{ cleanLogMessage(log.message) }}</span>
      </div>

      <!-- Bottom spacer to prevent text clipping against bottom edge -->
      <div class="log-bottom-spacer h-2.5 min-h-[10px] shrink-0" aria-hidden="true"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue';
import { CircleCheck, CircleX, Copy, Info, Terminal, Trash2, TriangleAlert, X } from 'lucide-vue-next';

const props = defineProps({
  logs: { type: Array, default: () => [] },
  tableFilter: { type: String, default: '' },
});

defineEmits(['clear-logs', 'clear-table-filter']);

const logContainer = ref(null);
const currentFilter = ref('all');
const searchQuery = ref('');

const MAX_DISPLAY_LOGS = 500;
const LOG_ICONS = {
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
  error: CircleX,
};

const getLogIcon = (type) => LOG_ICONS[type === 'warn' ? 'warning' : type] || Info;
const cleanLogMessage = (message) =>
  message.replace(/[\p{Extended_Pictographic}\p{Emoji_Modifier}\p{Regional_Indicator}\uFE0E\uFE0F\u200D\u20E3]/gu, '');

const filteredLogs = computed(() => {
  if (!props.logs || props.logs.length === 0) return [];
  const query = searchQuery.value ? searchQuery.value.toLowerCase().trim() : '';
  const filter = currentFilter.value;

  // Build a trimmed list that always keeps warning/error logs
  let trimmed;
  if (props.logs.length <= MAX_DISPLAY_LOGS) {
    trimmed = props.logs.map((log, i) => ({ log, idx: i }));
  } else {
    // 1. Collect ALL warning/error logs (always preserved)
    const critical = [];
    const normal = [];
    for (let i = 0; i < props.logs.length; i++) {
      const t = props.logs[i].type;
      if (t === 'warning' || t === 'warn' || t === 'error') {
        critical.push({ log: props.logs[i], idx: i });
      } else {
        normal.push({ log: props.logs[i], idx: i });
      }
    }

    // 2. Fill remaining slots with the most recent normal logs
    const remainingSlots = Math.max(0, MAX_DISPLAY_LOGS - critical.length);
    const recentNormal = normal.slice(-remainingSlots);

    // 3. Merge and sort by original index to maintain chronological order
    trimmed = [...critical, ...recentNormal].sort((a, b) => a.idx - b.idx);
  }

  // Apply filter & search on top of the trimmed set
  const result = [];
  const tblFilter = props.tableFilter ? props.tableFilter.trim() : '';
  for (const { log } of trimmed) {
    const normalizedType = log.type === 'warn' ? 'warning' : log.type;
    if (filter !== 'all' && normalizedType !== filter) continue;
    if (tblFilter) {
      const matchesTable =
        log.tableName === tblFilter ||
        (log.message && log.message.includes(`'${tblFilter}'`));
      if (!matchesTable) continue;
    }
    if (query && !cleanLogMessage(log.message).toLowerCase().includes(query)) continue;
    result.push(log);
  }
  return result;
});

// Auto-scroll to bottom on new log entry (standard terminal behavior)
watch(
  () => props.logs.length,
  async () => {
    await nextTick();
    if (logContainer.value) {
      logContainer.value.scrollTop = logContainer.value.scrollHeight;
    }
  }
);

const copyLogs = () => {
  const text = props.logs.map((l) => `[${l.timestamp}] [${l.type.toUpperCase()}] ${cleanLogMessage(l.message)}`).join('\n');
  navigator.clipboard.writeText(text);
  alert('Seluruh log berhasil disalin ke clipboard!');
};
</script>
