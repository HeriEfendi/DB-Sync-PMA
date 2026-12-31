<template>
  <div class="tab-content space-y-3">
    <div class="form-group">
      <label class="form-label" for="pma-url">URL PhpMyAdmin Remote</label>
      <input
        id="pma-url"
        v-model="config.url"
        type="url"
        class="form-input"
        placeholder="https://server.domain.com/phpmyadmin"
        @change="$emit('update:config', config)"
      />
    </div>

    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div class="form-group">
        <label class="form-label" for="pma-username">PMA Username</label>
        <input
          id="pma-username"
          v-model="config.username"
          type="text"
          class="form-input"
          placeholder="root / admin"
          @change="$emit('update:config', config)"
        />
      </div>
      <div class="form-group">
        <label class="form-label" for="pma-password">PMA Password</label>
        <input
          id="pma-password"
          v-model="config.password"
          type="password"
          class="form-input"
          placeholder="••••••••"
          @change="$emit('update:config', config)"
        />
      </div>
    </div>

    <div class="grid grid-cols-1 gap-3 sm:grid-cols-[1.6fr_1fr]">
      <div class="form-group">
        <label class="form-label" for="pma-database">Database Remote</label>
        <input
          id="pma-database"
          v-model="config.database"
          type="text"
          class="form-input font-mono"
          placeholder="my_remote_db"
          @change="$emit('update:config', config)"
        />
      </div>
      <div class="form-group">
        <label class="form-label" for="pma-primary-key">Default Primary Key</label>
        <input
          id="pma-primary-key"
          v-model="config.primaryKey"
          type="text"
          class="form-input font-mono"
          placeholder="id"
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
