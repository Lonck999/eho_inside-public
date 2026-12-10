<template>
  <div
    class="lightBox"
    :class="{ focus: lightBoxSwitch }"
  >
    <p
      class="mask grand"
      :style="{ top: top }"
      :class="{ focus: lightBoxSwitch }"
    ></p>
    <slot name="content"></slot>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

defineProps({
  lightBoxSwitch: {
    type: Boolean,
    default: false,
  },
  top: {
    type: String,
    default: "0px",
  },
});
</script>

<style lang="scss" scoped>
.lightBox {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: none;
  z-index: 99;

  &.focus{
    display: block;
  }
}
</style>
