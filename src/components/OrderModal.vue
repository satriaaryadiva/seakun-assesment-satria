<template>
  <div class="modal-backdrop" @click.self="$emit('close')">
    <div class="modal">
      <button class="close" @click="$emit('close')">✕</button>

      <h2 class="modal-title">Order Detail</h2>

      <div v-if="order" class="modal-content">
        <!-- 🧾 Order Info -->
        <section class="section">
          <h3>🧩 Order Info</h3>
          <div class="grid">
            <p><span>Order ID:</span> {{ order.orderID }}</p>
            <p><span>Created At:</span> {{ order.createdAt }}</p>
          </div>
        </section>

        <!-- 👤 Customer Info -->
        <section class="section">
          <h3>👤 Customer</h3>
          <div class="grid">
            <p><span>Name:</span> {{ order.customer.name }}</p>
            <p><span>Email:</span> {{ order.customer.email }}</p>
            <p><span>Phone:</span> {{ order.customer.phoneNumber }}</p>
          </div>
        </section>

        <!-- 🎬 Provider Info -->
        <section class="section">
          <h3>🎬 Provider</h3>
          <div class="grid">
            <p><span>Name:</span> {{ order.provider.name }}</p>
            <p><span>Package:</span> {{ order.provider.package }}</p>
            <p><span>Expired At:</span> {{ order.provider.expiredAt }}</p>
            <p><span>Price:</span> Rp {{ formatPrice(order.provider.price) }}</p>
          </div>
        </section>

        <!-- 💳 Payment Info -->
        <section class="section">
          <h3>💳 Payment</h3>
          <div class="grid">
            <p><span>Status:</span> {{ order.payment.status }}</p>
            <p><span>Voucher:</span> {{ order.payment.voucher }}</p>
            <p><span>Bank:</span> {{ order.payment.bank }}</p>
            <p><span>Date:</span> {{ order.payment.date }}</p>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ order: any }>()

function formatPrice(val: number) {
  return val.toLocaleString('id-ID')
}
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.5);
  backdrop-filter: blur(5px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 100;
  animation: fadeIn 0.25s ease-in-out;
}

.modal {
  background: #ffffff;
  color: #0f172a;
  width: 90%;
  max-width: 640px;
  max-height: 90vh; /* batas tinggi */
  border-radius: 16px;
  padding: 24px 24px 28px;
  position: relative;
  box-shadow: 0 12px 40px rgba(15, 23, 42, 0.25);
  overflow-y: auto; /* biar scroll kalau konten panjang */
  animation: slideUp 0.3s ease;
}

.close {
  position: absolute;
  top: 14px;
  right: 14px;
  background: transparent;
  border: none;
  font-size: 22px;
  cursor: pointer;
  color: #64748b;
  transition: color 0.2s ease;
}
.close:hover {
  color: #0f62fe;
}

.modal-title {
  margin-bottom: 20px;
  font-size: 22px;
  font-weight: 600;
  color: #0f62fe;
  text-align: center;
}

.section {
  margin-bottom: 20px;
  background: #f8fafc;
  border-radius: 10px;
  padding: 16px 18px;
  border: 1px solid #e2e8f0;
  transition: all 0.2s ease;
}
.section:hover {
  border-color: #93c5fd;
  box-shadow: 0 2px 6px rgba(147, 197, 253, 0.2);
}

.section h3 {
  font-size: 15px;
  font-weight: 600;
  color: #0f62fe;
  margin-bottom: 8px;
}

.grid {
  display: grid;
  gap: 6px;
}
.grid p {
  font-size: 14px;
  margin: 0;
  color: #1e293b;
}
.grid p span {
  font-weight: 600;
  color: #475569;
  display: inline-block;
  min-width: 110px;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    transform: translateY(10px);
    opacity: 0.9;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
</style>
