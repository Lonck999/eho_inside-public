<template>
  <div class="wrap" :class="{ opa0: !isLoading, areaLoading: isAreaLoading }">
    <div class="bg">
      <div class="loading">
        <span class="title">Loading</span>
        <span class="percent" v-if="loadingPercent > 0"
          >{{ loadingPercent }}%</span
        >
        <span class="text">energetic Health origin</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

defineProps({
  loadingPercent: {
    type: Number,
    default: 0,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
  isAreaLoading: {
    type: Boolean,
    default: false,
  },
});
</script>

<style lang="scss" scoped>
@mixin keyframes($name) {
  @-webkit-keyframes #{$name} {
    @content;
  }
  @-moz-keyframes #{$name} {
    @content;
  }
}

@include keyframes(title) {
  0% {
    opacity: 0;
    right: 130px;
  }
  48% {
    opacity: 0;
    right: 130px;
  }
  52% {
    opacity: 1;
    right: 30px;
  }
  70% {
    opacity: 1;
    right: 30px;
  }
  100% {
    opacity: 0;
    right: 30px;
  }
}

@include keyframes(title2) {
  0% {
    opacity: 0;
    right: 130px;
  }
  48% {
    opacity: 0;
    right: 130px;
  }
  52% {
    opacity: 1;
    right: -40px;
  }
  70% {
    opacity: 1;
    right: -40px;
  }
  100% {
    opacity: 0;
    right: -40px;
  }
}

@include keyframes(fade) {
  0% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
}

@include keyframes(bg) {
  0% {
    background-color: #306f99;
  }
  50% {
    background-color: #19470f;
  }
  90% {
    background-color: #734a10;
  }
}

@include keyframes(flashing) {
  0% {
    opacity: 0.7;
  }
  15% {
    opacity: 1;
  }
  30% {
    opacity: 0.6;
  }
  45% {
    opacity: 0.9;
  }
  60% {
    opacity: 0.5;
  }
  75% {
    opacity: 1;
  }
  90% {
    opacity: 0.75;
  }
  100% {
    opacity: 1;
  }
}

@include keyframes(blink) {
  0% {
    opacity: 0;
  }
  5% {
    opacity: 1;
  }
  10% {
    opacity: 0;
  }
  15% {
    opacity: 1;
  }
  20% {
    opacity: 0;
  }
  25% {
    opacity: 1;
  }
  30% {
    opacity: 0;
  }
  35% {
    opacity: 1;
  }
  // 40%   { opacity:0; right:-21px; }
  // 45%   { opacity:1; right:80px; }
  // 50%   { opacity:0; right:-21px; }
  // 51%   { right:-21px; }
  40% {
    opacity: 0;
  }
  45% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
  51% {
    opacity: 1;
  }
  55% {
    opacity: 1;
  }
  60% {
    opacity: 0;
  }
  65% {
    opacity: 1;
  }
  70% {
    opacity: 0;
  }
  75% {
    opacity: 1;
  }
  80% {
    opacity: 0;
  }
  85% {
    opacity: 1;
  }
  // 90%   { opacity:0; right:-21px; }
  // 95%   { opacity:1; right:80px; }
  // 96%   { right:-21px; }
  // 100%  { opacity:0; right:-21px; }
  90% {
    opacity: 0;
  }
  95% {
    opacity: 1;
  }
  96% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}

$light: #eaf7ff;
$shadow: #bce4ff;

// body {
//   font-family: sans-serif, arial;
//   background:black;
//   color:$light;
// }
.wrap {
  background: linear-gradient(
      to bottom,
      rgba(200, 217, 250, 0.5) 0%,
      rgba(0, 117, 190, 0.25) 29%,
      rgba(0, 117, 190, 0.5) 100%
    ),
    url("@/assets/images/about/light-blue-background.jpg");
  background-size: cover;
  background-attachment: fixed;
  background-position: center 75%;

  max-width: 1920px;
  width: 100vw;
  height: 100vh;
  z-index: 1000;
  position: fixed;
  // top:50%; left:50%;
  // margin-left:-80px; margin-top:-40px;
  display: flex;
  justify-content: center;
  align-items: center;
  opacity: 1;
  transition: opacity 0.5s ease-in-out;

  &.smallPageShow {
    display: none;

    @include rwd1024 {
      display: flex;
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
    }
  }

  &.smallPageHide {
    @include rwd1024 {
      display: none;
    }
  }

  &.areaLoading {
    transition: none;
    background: rgba(#fff, 0);
    // backdrop-filter: blur(10px);
  }
}
.bg {
  padding: 30px 30px 30px 0;
  // background:#306f99;
  // animation: bg 1.5s linear infinite;
  // box-shadow: inset 0 0 45px 30px black;
}
.loading {
  position: relative;
  text-align: right;
  text-shadow: 0 0 6px $shadow;
  height: 20px;
  width: 150px;
  span {
    display: block;
    text-transform: uppercase;
    position: absolute;
    right: 30px;
    height: 20px;
    width: 250px;
    line-height: 20px;

    &:after {
      content: "";
      display: block;
      position: absolute;
      top: -2px;
      right: -21px;
      height: 20px;
      width: 16px;
      background: $light;
      box-shadow: 0 0 15px $shadow;
      animation: blink 3.4s infinite;
    }
    &.title {
      animation: title 3.4s linear infinite;
    }
    &.text {
      animation: title2 3.4s linear 1.7s infinite;
      opacity: 0;
    }
    &.percent {
      top: 30px;
      left: -35px;
      text-align: center;
      animation: flashing 3s linear infinite;
      &:after {
        display: none;
      }
    }
  }
}
</style>
