import { ref, computed } from 'vue';

const STORAGE_KEY = 'db_sync_theme';
const VALID_MODES = ['dark', 'light', 'system'];

const themeMode = ref('system');
let mediaQuery = null;
let systemPrefersLight = ref(false);
let initialized = false;

function readSavedTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return VALID_MODES.includes(saved) ? saved : 'system';
  } catch {
    return 'system';
  }
}

function applyThemeToDocument(resolved) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.setAttribute('data-theme', resolved);
  root.style.colorScheme = resolved;
}

const resolvedTheme = computed(() => {
  if (themeMode.value === 'system') {
    return systemPrefersLight.value ? 'light' : 'dark';
  }
  return themeMode.value;
});

function syncTheme() {
  applyThemeToDocument(resolvedTheme.value);
}

export function initTheme() {
  if (initialized) {
    syncTheme();
    return;
  }
  initialized = true;

  if (typeof window !== 'undefined' && window.matchMedia) {
    mediaQuery = window.matchMedia('(prefers-color-scheme: light)');
    systemPrefersLight.value = mediaQuery.matches;
    const onChange = (e) => {
      systemPrefersLight.value = e.matches;
      if (themeMode.value === 'system') {
        syncTheme();
      }
    };
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', onChange);
    } else if (mediaQuery.addListener) {
      mediaQuery.addListener(onChange);
    }
  }

  themeMode.value = readSavedTheme();
  syncTheme();
}

export function useTheme() {
  if (!initialized) {
    initTheme();
  }

  function setTheme(mode) {
    const next = VALID_MODES.includes(mode) ? mode : 'system';
    themeMode.value = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Abaikan jika storage tidak tersedia
    }
    syncTheme();
  }

  function cycleTheme() {
    const order = ['dark', 'light', 'system'];
    const idx = order.indexOf(themeMode.value);
    const next = order[(idx + 1) % order.length];
    setTheme(next);
  }

  return {
    themeMode,
    resolvedTheme,
    setTheme,
    cycleTheme,
  };
}
