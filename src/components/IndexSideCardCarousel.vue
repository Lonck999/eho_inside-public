<script setup>
import { ref, onMounted, onUnmounted, toRefs } from "vue";

const emit = defineEmits(["cardAutoPlayEvent"]);

const props = defineProps({
  sideCardData: { type: Array, default: [] },
  preCard: { type: Number, default: 1 },
  cardAutoPlay: { type: Boolean, default: true },
  cardFocus: { type: Number, default: 1 },
  language: { type: Number, default: 0 },
});
const {
  sideCardData,
  preCard,
  cardAutoPlay: propCardAutoPlay,
  cardFocus,
  language,
} = toRefs(props);

// 卡片索引
const pageCardFocus = ref(1);
// 卡片自動播放器
const cardAutoPlay = ref(null);
const clearTimer = () => {
  if (cardAutoPlay.value) {
    clearInterval(cardAutoPlay.value);
  }
};

const cardCarouselSet = () => {
  clearInterval(cardAutoPlay.value);

  if (sideCardData.value.length > 0) {
    cardAutoPlay.value = setInterval(() => {
      if (!propCardAutoPlay.value) return;
      pageCardFocus.value = cardFocus.value;
      if (pageCardFocus.value === sideCardData.value.length - 1) {
        pageCardFocus.value = 1;
      } else {
        pageCardFocus.value += 1;
      }
      emit("cardAutoPlayEvent", pageCardFocus.value);
    }, 3000);
  }
};

onMounted(() => {
  // 把最後看到的卡片索引傳入
  pageCardFocus.value = preCard.value;
  cardCarouselSet();
});

onUnmounted(() => {
  clearTimer();
});
</script>

<template>
  <div class="sideCard" @mouseover="clearTimer" @mouseleave="cardCarouselSet">
    <div class="cardTitle">
      {{ language === 0 ? sideCardData[cardFocus].title_TW : sideCardData[cardFocus].title_EN }}
    </div>
    <div class="cardContent">
      {{ language === 0 ? sideCardData[cardFocus].content_TW : sideCardData[cardFocus].content_EN }}
    </div>
    <div class="btnBox">
      <router-link class="btn" :to="sideCardData[cardFocus].path">
        進入內頁
        <img src="@/assets/images/icon/zoomin.svg" alt="zoom_in" />
      </router-link>
    </div>
  </div>
</template>

<style
  lang="scss"
  src="@/assets/scss/views/components/sideCard.scss"
  scoped
></style>
