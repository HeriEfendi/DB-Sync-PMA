<template>
  <div class="tab-content space-y-3">
    <div class="grid grid-cols-1 gap-3 sm:grid-cols-[1.8fr_1fr]">
      <div class="form-group">
        <label class="form-label" for="local-host">Host Server MySQL</label>
        <input
          id="local-host"
          v-model="config.host"
          type="text"
          class="form-input font-mono"
          placeholder="localhost / 127.0.0.1"
          @change="$emit('update:config', config)"
        />
      </div>
      <div class="form-group">
        <label class="form-label" for="local-port">Port TCP</label>
        <input
          id="local-port"
          v-model.number="config.port"
          type="number"
          class="form-input font-mono"
          placeholder="3306"
          @change="$emit('update:config', config)"
        />
      </div>
    </div>

    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div class="form-group">
        <label class="form-label" for="local-username">Username DB Lokal</label>
        <input
          id="local-username"
          v-model="config.username"
          type="text"
          class="form-input"
          placeholder="root"
          @change="$emit('update:config', config)"
        />
      </div>
      <div class="form-group">
        <label class="form-label" for="local-password">Password DB Lokal</label>
        <input
          id="local-password"
          v-model="config.password"
          type="password"
          class="form-input"
          placeholder="Kosongkan jika tanpa password"
          @change="$emit('update:config', config)"
        />
      </div>
    </div>

    <div class="form-group">
      <label class="form-label" for="local-database">Database Target Lokal</label>
      <input
        id="local-database"
        v-model="config.database"
        type="text"
        class="form-input font-mono"
        placeholder="my_local_db"
        @change="$emit('update:config', config)"
      />
    </div>

    <div class="docker-row space-y-2.5 pt-3 border-t border-line">
      <label class="docker-toggle-label" for="local-use-docker">
        <input
          id="local-use-docker"
          v-model="config.use_docker"
          type="checkbox"
          class="docker-toggle-input"
          @change="$emit('update:config', config)"
        />
        <span class="docker-toggle-title">Gunakan Docker Container (docker exec)</span>
      </label>
      <p class="docker-help">
        Aktifkan jika MySQL berjalan di Docker dan OS host tidak memiliki client CLI <code>mysql</code>.
      </p>
      <div v-if="config.use_docker" class="form-group pt-1">
        <label class="form-label" for="local-docker-container">Nama / ID Kontainer Docker</label>
        <input
          id="local-docker-container"
          v-model="config.docker_container"
          type="text"
          class="form-input font-mono"
          placeholder="misal: my-mysql atau mysql-server"
          @change="$emit('update:config', config)"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  config: {
    type: Object,
    required: true,
  },
});

defineEmits(['update:config']);
</script>
