<template>
  <div>
    <!-- 🔍 Filter Box -->
    <filter-box
      :initial-search="search"
      :initial-sort="sort"
      @submit-filter="onFilter"
      @reset="onReset"
      @change-sort="onSortChange"
    />

    <!-- 📋 Order List -->
    <OrderList
      :orders="displayOrders"
      :loading="loading"
      :page="page"
      :perPage="perPage"
      :total="sorted.length"
      @openOrder="openOrder"
      @pageChange="page = $event"
    />

    <!-- 🪟 Modal Detail -->
    <order-modal
      v-if="selected"
      :order="selected"
      @close="selected = null"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import FilterBox from '../components/FilterBox.vue'
import OrderList from '../components/OrderList.vue'
import OrderModal from '../components/OrderModal.vue'
import { fetchOrders } from '../api/api'

// 🔹 Reactive State
const loading = ref(false)
const raw = ref<any[]>([])
const search = ref('')
const sort = ref<'asc' | 'desc'>('desc')
const page = ref(1)

// untuk membuat  5 point item
const perPage = 5
const selected = ref<any | null>(null)

// 🔸 Fetch Data
async function load() {
  loading.value = true
  try {
    const data = await fetchOrders()
    raw.value = data
    console.log('[HomeView] data loaded:', data.length)
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

onMounted(load)

// 🧭 Reset page saat filter/sort berubah
watch([() => sort.value, () => search.value], () => {
  page.value = 1
})

// 🔍 Filter
function onFilter(payload: string) {
  console.log('[HomeView] onFilter payload ->', payload)
  search.value = payload
}

// 🔁 Reset
function onReset() {
  search.value = ''
  sort.value = 'desc'
}

// 🔽 Sort Change
function onSortChange(payload: 'asc' | 'desc') {
  sort.value = payload
}

// 🧮 Filtered Orders
const filtered = computed(() => {
  if (!search.value) return raw.value
  const q = search.value.toLowerCase()

  return raw.value.filter(it => {
    return (
      it.orderID?.toLowerCase().includes(q) ||
      it.customer?.name?.toLowerCase().includes(q) ||
      it.customer?.email?.toLowerCase().includes(q) ||
      it.provider?.name?.toLowerCase().includes(q)
    )
  })
})

// 🔢 Sorting
const sorted = computed(() => {
  return filtered.value.slice().sort((a, b) => {
    const ta = new Date(formatDate(a.provider?.expiredAt)).getTime()
    const tb = new Date(formatDate(b.provider?.expiredAt)).getTime()
    return sort.value === 'asc' ? ta - tb : tb - ta
  })
})

// 📄 Pagination (5 per page)
const displayOrders = computed(() => {
  const start = (page.value - 1) * perPage
  return sorted.value.slice(start, start + perPage)
})

// 🔍 Modal
function openOrder(item: any) {
  selected.value = item
}

// 🔧 Utility: format tanggal "dd-mm-yyyy"
function formatDate(str: string) {
  if (!str) return ''
  const [d, m, y] = str.split('-')
  return `${y}-${m}-${d}` // convert ke format JS Date
}
</script>
