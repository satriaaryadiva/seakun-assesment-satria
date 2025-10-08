<template>
  <div class="modal-backdrop" @click.self="$emit('close')">
    <div class="modal">
      <button class="close" @click="$emit('close')">✕</button>
      <div class="modal-header">
        <span>Order #{{ order.orderID }}</span>
        <small class="meta">Created: {{ order.provider?.expiredAt || '-' }}</small>
      </div>

      <div class="modal-content">
        <p><strong>Account:</strong> {{ order.customer?.name || '-' }}</p>
        <p><strong>Email:</strong> {{ order.customer?.email || '-' }}</p>
        <p><strong>Provider:</strong> {{ order.provider?.name || '-' }}</p>
        <p><strong>Package:</strong> {{ order.provider?.package || '-' }}</p>
        <p class="price"><strong>Price:</strong> Rp {{ order.provider?.price?.toLocaleString('id-ID') || '-' }}</p>
        <p><strong>Expired:</strong> {{ order.provider?.expiredAt || '-' }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ order: any }>()
</script>
