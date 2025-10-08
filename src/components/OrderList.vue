<template>
  <div>
    <div v-if="loading" class="meta">Loading...</div>
    <div v-else>
      <div class="order-list">
        <OrderItem
          v-for="o in orders"
          :key="o.id"
          :order="o"
          @click="$emit('openOrder', o)"
        />
        <div v-if="orders.length === 0" class="meta">No orders found.</div>
      </div>

     <Pagination
  :total="total"
  :perPage="perPage"
  :current="page"
  @change="(p) => $emit('pageChange', p)"
/>

    </div>
  </div>
</template>

<script setup lang="ts">
import OrderItem from './OrderItem.vue'
import Pagination from './Pagination.vue'

const props = defineProps<{
  orders: any[]
  loading: boolean
  page: number
  perPage: number
  total: number
}>()

defineEmits(['openOrder', 'pageChange'])
</script>
