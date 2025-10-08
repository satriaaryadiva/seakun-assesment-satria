<template>
  <div class="order-item" @click="$emit('click')">
    <div class="order-header">
      <div class="left">
        <span class="order-id">#{{ order.orderID }}</span>
      </div>
      <div class="right">
        <span class="created">Created: {{ order.provider?.expiredAt || '-' }}</span>
      </div>
    </div>

    <div class="order-body">
      <!-- Info Akun -->
      <div class="account-info">
        <p class="section-title">Account Info</p>
        <div class="info">
          <p class="name">{{ order.customer?.name }}</p>
          <p class="email">{{ order.customer?.email }}</p>
        </div>
      </div>

      <!-- Provider -->
      <div class="provider-info">
        <p class="section-title">Provider</p>
        <div class="info">
          <p><span>Service:</span> {{ order.provider?.name }}</p>
          <p><span>Exp:</span> {{ order.provider?.expiredAt }}</p>
        </div>
        <p class="price">Rp {{ formatPrice(order.provider?.price) }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ order: any }>()

function formatDate(dateStr: string) {
  if (!dateStr) return "-"
  const d = new Date(dateStr)
  return d.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })
}

function formatPrice(val: number | undefined) {
  if (!val) return "0"
  return val.toLocaleString("id-ID")
}
</script>

<style scoped>
.order-item {
  background: white;
  border-radius: 14px;
  padding: 18px 22px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.04);
  transition: all 0.25s ease;
  cursor: pointer;
  border: 1px solid #f1f5f9;
}

.order-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08);
  border-color: #dbeafe;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #f3f4f6;
  padding-bottom: 8px;
}

.order-id {
  font-weight: 600;
  font-size: 15px;
  color: #0f172a;
  background: #eff6ff;
  padding: 3px 8px;
  border-radius: 6px;
}

.created {
  font-size: 13px;
  color: #6b7280;
}

.order-body {
  display: flex;
  justify-content: space-between;
  gap: 20px;
}

.section-title {
  font-size: 13px;
  font-weight: 600;
  color: #2563eb;
  margin-bottom: 6px;
}

.info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 14px;
  color: #374151;
}

.name {
  font-weight: 600;
  color: #111827;
}

.email,
.phone {
  color: #475569;
}

.provider-info p span {
  color: #6b7280;
  font-size: 13px;
}

.price {
  font-weight: 700;
  font-size: 16px;
  color: #111827;
  margin-top: 10px;
  text-align: right;
  background: linear-gradient(90deg, #2563eb, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Responsive */
@media (max-width: 640px) {
  .order-body {
    flex-direction: column;
    gap: 12px;
  }
  .price {
    margin : auto ;
    text-align: center;
  }
}
</style>
