<template>
  <div class="app">
    <!-- 🔹 Header -->
    <div class="header">
      <div class="logo-group">
        <img :src="logoUrl" alt="Seakun Logo" class="site-logo" />
        <div class="title-block">
          <h1 class="title">Seakun.id</h1>
          <small class="meta">Frontend Assessment — Satria</small>
        </div>
      </div>
    </div>

    <!-- 🔸 Content -->
    <div class="card">
      <HomeView />
    </div>
  </div>
</template>

<script setup lang="ts">
import HomeView from './views/HomeView.vue'
import logoUrl from './assets/logo.svg'
</script>

<style lang="css">
@import './styles.css';

/* 🔹 Header custom styling */
.header {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--accent);
  border-radius: 12px;
  padding: 16px 20px;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.08);
  color: #fff;
  margin-bottom: 20px;
}

.logo-group {
  display: flex;
  align-items: center;
  gap: 14px;
}

.site-logo {
  width: 48px;
  height: 48px;
  object-fit: contain;
  filter: drop-shadow(0 2px 3px rgba(0,0,0,0.3));
}

.title-block {
  display: flex;
  flex-direction: column;
}

.title {
  font-size: 1.4rem;
  margin: 0;
  font-weight: 700;
  color: white;
}

.meta {
  font-size: 0.85rem;
  color: #e0e7ff;
}
</style>
