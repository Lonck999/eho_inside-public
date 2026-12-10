<script setup>
import { ref, onMounted } from "vue";
import { RouterView, useRoute } from "vue-router";
import NavComponent from "@/components/NavComponent.vue";
import EhoCity from "@/components/EhoCity.vue";
import Loading from "@/components/Loading.vue";

const route = useRoute();
const language = ref(0); // 0: TW, 1: EN
const pageNow = ref(0);
const isShowMask = ref(false);
const switchDL = ref(false);
const isSmallPage = ref(window.innerWidth <= 1024);
const isCityAnimationEnd = ref(false);
const isZoomIn = ref(false);
const isRotationBack = ref(0)

// 開發用，暫時先把模型改成靜態圖
const isStaticModel = ref(false);

// 首頁卡片切換
const cardFocus = ref(1);
const currentCard = ref(0);
const cardAutoPlay = ref(true);

// 城市讀取條相關
const loadingPercent = ref(0);
const loadingProgressEvent = (percentComplete) => {
  loadingPercent.value = percentComplete;
};

const isLoading = ref(false);
const loadingEvent = (loadingState) => {
  isLoading.value = loadingState;
  if (!isLoading.value) {
    loadingPercent.value = 0;
  }
};

const currentCardChange = (e) => {
  if (e === 0) {
    currentCard.value = 0;
    cardFocus.value = 1;
  } else {
    currentCard.value = e;
  }
};

const enterEvent = (e) => {
  if (route.name === "Index") {
    isRotationBack.value ++
  }
};

const changeLanguage = (newLanguage) => {
  language.value = newLanguage;
  localStorage.setItem("language", newLanguage);
};

onMounted(() => {
  if (isSmallPage.value) {
    isStaticModel.value = true;
  }
  if (localStorage.getItem("language")) {
    language.value = parseInt(localStorage.getItem("language"));
  }
});
</script>

<template>
  <!-- Loading -->
  <Loading :loadingPercent="loadingPercent" :isLoading="isLoading" />
  <!-- 開發用靜態背景 & 手機版gif -->
  <template v-if="isStaticModel">
    <img
      v-if="!isSmallPage"
      src="@/assets/images/index/dev_bg.jpg"
      alt="background"
      class="modelBg"
      :class="{ opa0: route.name !== 'Index' }"
    />
    <div
      class="modelBgBox"
      :class="{ opa0: route?.name !== 'Index' || currentCard !== 0 }"
      v-else
    >
      <img
        src="@/assets/videos/index/phone_city.gif"
        alt="background"
        class="bg"
      />
      <template v-for="(data, id) in 6" :key="id">
        <a
          href="javascript:;"
          class="tag"
          :class="{ focus: cardFocus === data }"
        >
          <p>0{{ data }}</p>
          <img src="@/assets/images/index/link_bg.png" />
        </a>
      </template>
    </div>
  </template>

  <!-- 城市模型 -->
  <template v-else>
    <EhoCity
      @loadingProgress="loadingProgressEvent"
      @loadingEvent="loadingEvent"
      @changeCurrentCard="(e) => (currentCard = e)"
      @timeHandler="(e) => (cardAutoPlay = e)"
      @cardFocusChange="(e) => (cardFocus = e)"
      @cityAnimationEvent="(e) => (isCityAnimationEnd = e)"
      @zoomInEvent="(param) => (isZoomIn = param)"
      :isHide="route.name !== 'Index'"
      :isStopCreate="isSmallPage"
      :cardFocus="cardFocus"
      :currentCard="currentCard"
      :isCityAnimationEnd="isCityAnimationEnd"
      :isZoomIn="isZoomIn"
      :isRotationBack="isRotationBack"
      :language="language"
    />
  </template>

  <NavComponent
    @changeLan="changeLanguage"
    @changePage="(param) => (pageNow = param)"
    @maskSwitch="(param) => (isShowMask = param)"
    @openDL="(param) => (switchDL = param)"
    :language="language"
    :pageNow="pageNow"
    :switchDL="switchDL"
    :class="{
      opa0: isLoading || (!isCityAnimationEnd && route.name === 'Index'),
    }"
  ></NavComponent>

  <p class="mask" :class="{ focus: isShowMask }"></p>
  <RouterView
    :language="language"
    :switchDL="switchDL"
    :propsCurrentCard="currentCard"
    :propsCardFocus="cardFocus"
    :cardAutoPlay="cardAutoPlay"
    @closeDL="switchDL = false"
    @cardFocusChange="(e) => (cardFocus = e)"
    @currentCardChange="currentCardChange"
    @cardHover="enterEvent"
    :class="{
      opa0: isLoading || (!isCityAnimationEnd && route.name === 'Index'),
    }"
  />
</template>

<style lang="scss" src="@/assets/scss/_reset.scss"></style>
<style lang="scss" src="@/assets/scss/_all.scss"></style>
