<template>
  <div class="filter-row card">
    <input
      class="input"
      v-model.trim="q"
      placeholder="Search by email / order id / account name"
      @keyup.enter="submit"
    />
    <select class="select" v-model="sortVal" @change="onSort">
      <option value="desc">Newest first</option>
      <option value="asc">Oldest first</option>
    </select>
    <button class="btn" @click="submit">Submit</button>
    <button class="btn ghost" @click="reset">Reset</button>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{
  initialSearch?: string
  initialSort?: 'asc' | 'desc'
}>()

const emit = defineEmits<{
  (e: 'submit-filter', val: string): void
  (e: 'reset'): void
  (e: 'change-sort', val: 'asc'|'desc'): void
}>()

const q = ref(props.initialSearch || '')
const sortVal = ref(props.initialSort || 'desc')

watch(() => props.initialSearch, v => q.value = v ?? '')
watch(() => props.initialSort, v => sortVal.value = (v as any) ?? 'desc')

function submit() {
  console.log('[FilterBox] submit ->', q.value)
  emit('submit-filter', q.value)
}
function reset() {
  q.value = ''
  sortVal.value = 'desc'
  emit('reset')
  emit('change-sort', sortVal.value)
}
function onSort() {
  emit('change-sort', sortVal.value)
}
</script>
