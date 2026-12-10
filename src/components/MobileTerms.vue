<script setup>
defineProps({
  title: { type: String },
  language: { type: Number },
});
const emit = defineEmits(["closeEvent"]);
</script>

<template>
  <div class="mobileTermsBox">
    <a href="javascript:;" class="close" @click="$emit('closeEvent', 0)"
      ><img src="@/assets/images/icon/cross_lb.svg" alt=""
    /></a>

    <p class="mobileTermsTitle">
      {{ title }}
    </p>

    <div class="mobileTermsContent">
      <slot name="termContent"></slot>
    </div>

    <div class="btnBox">
      <a href="javascript:;" class="btn medium" @click="$emit('closeEvent', 1)"
        >{{ language === 0 ? "我已詳閱並同意條款" : "Agree to Terms" }}</a
      >
    </div>
  </div>
</template>

<style lang="scss">
.mobileTermsBox {
  position: absolute;
  z-index: 100;
  top: 50%;
  left: 16px;
  width: calc(100% - 32px);
  max-height: calc(100vh - 48px);
  transform: translate(0, -50%);
  padding: 40px 24px;
  border-radius: 24px;
  background: $white;
  display: flex;
  overflow-y: auto;
  overflow-x: hidden;
  flex-direction: column;

  &::-webkit-scrollbar {
    width: 4px;
    border-radius: 100px;
    background: $natural_100;
  }

  &::-webkit-scrollbar-thumb {
    width: 4px;
    border-radius: 100px;
    background: $natural_300;
  }

  .close {
  }

  .mobileTermsTitle {
    @include f_h5(false);
    color: $natural_900;
    text-align: center;
  }

  .mobileTermsContent {
    @include f_tiny(false);
    color: $natural_900;
    margin-top: 24px;
    overflow-y: auto;
    width: calc(100% + 14px);

    &::-webkit-scrollbar {
      width: 6px;
      background: none;
    }

    &::-webkit-scrollbar-thumb {
      width: 6px;
      border-radius: 100px;
      background: $natural_100;
    }

    > * {
      max-height: 400px;
      padding-right: 8px;
    }
  }

  .btnBox {
    margin-top: 20px;

    .btn {
      @include f_title(false);
      width: 100%;
      height: 48px;
      flex: none;
    }
  }
}
</style>
