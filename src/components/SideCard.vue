<script setup>
defineProps({
  twoBtn: { type: Boolean, default: false },
  zoomInPage: { type: String, default: "/" },
  setBtn: { type: Boolean, default: "false" },
});
</script>

<template>
  <div class="sideCard">
    <div class="cardTitle">
      <slot name="cardTitle"></slot>
    </div>
    <div class="cardContent">
      <slot name="cardContent"></slot>
    </div>
    <template v-if="setBtn">
      <slot name="btnBox"></slot>
    </template>
    <template v-else>
      <div class="btnBox">
        <router-link class="btn" :to="zoomInPage">
          <slot name="btn_l"></slot>
          <img src="@/assets/images/icon/zoomin.svg" alt="zoom_in" />
        </router-link>
        <router-link class="btn line" to="/" v-if="twoBtn">
          <slot name="btn_r"></slot>
        </router-link>
      </div>
    </template>
  </div>
</template>

<style
  lang="scss"
  src="@/assets/scss/views/components/sideCard.scss"
  scoped
></style>
