<template>
  <div class="pagination">
    <button class="page-btn" @click="prev" :disabled="current === 1">Prev</button>

    <button
      v-for="p in pages"
      :key="p"
      :class="['page-btn', { active: p === current }]"
      @click="goto(p)"
    >
      {{ p }}
    </button>

    <button class="page-btn" @click="next" :disabled="current === totalPages">Next</button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  total: number
  perPage: number
  current: number
}>()

const emit = defineEmits<{
  (e: 'change', val: number): void
}>()

const totalPages = computed(() => {
  // Tambahkan proteksi biar gak hasil NaN
  if (!props.perPage || props.perPage <= 0) return 1
  return Math.max(1, Math.ceil(props.total / props.perPage))
})

const pages = computed(() => {
  const arr: number[] = []
  for (let i = 1; i <= totalPages.value; i++) arr.push(i)
  return arr
})

function goto(p: number) {
  emit('change', p)
}
function prev() {
  if (props.current > 1) emit('change', props.current - 1)
}
function next() {
  if (props.current < totalPages.value) emit('change', props.current + 1)
}
</script>
