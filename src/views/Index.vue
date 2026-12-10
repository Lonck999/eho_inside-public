<script setup>
import { onMounted, ref, watch, computed, onUnmounted } from "vue";
import { onBeforeRouteLeave, useRoute, useRouter } from "vue-router";

import { Vue3Lottie } from "vue3-lottie";
import { gsap } from "gsap";
import { ScrollTrigger, ScrollToPlugin } from "gsap/all";
import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/css";

import SideCard from "@/components/SideCard.vue";
import IndexSideCardCarousel from "@/components/IndexSideCardCarousel.vue";
import ZoomInShowcase from "@/components/ZoomIn_Showcase.vue";
import LightBox from "@/components/LightBox.vue";

const emit = defineEmits(["cardFocusChange", "currentCardChange", "cardHover"]);
const route = useRoute();
const router = useRouter();
const viewType = ref(0);
// const lightBoxSwitch = ref(true);
const lightBoxSwitch = ref(false);

const props = defineProps({
  propsCurrentCard: {
    type: Number,
    default: 0,
  },
  propsCardFocus: {
    type: Number,
    default: 1,
  },
  cardAutoPlay: {
    type: Boolean,
    default: true,
  },
  language: {
    type: Number,
    default: 0,
  },
});

// 開發用，暫時先把模型改成靜態圖
const isStaticModel = ref(false);

// 卡片資料
const sideCardData = ref([
  {
    title_TW: "城市地圖",
    title_EN: "City Map",
    content_TW: "",
    content_EN: "",
    btnCount: 0,
    path: "/",
  },
  {
    title_TW: "01. 關於依和",
    title_EN: "01. About eHo",
    content_TW: "依和是台灣唯一提供抗衰老設備最優惠組合價之平台；集團同時擁有QMS醫療器材製造商及UI/UX設計公司，為客戶提供一站式購物和體驗。",
    content_EN: "Yiho is Taiwan’s only platform offering the most cost-effective packages for anti-aging equipment. The group also owns a QMS-certified medical device manufacturer and a UI/UX design company, providing customers with a seamless one-stop shopping and experience.",
    btnCount: 1,
    path: "/About",
  },
  {
    title_TW: "02. 團隊介紹",
    title_EN: "02. Team Introduction",
    content_TW: "依和匯集各領域的菁英，透過跨領域合作，將醫療設備不斷進化，並銷售至各通路，將台灣製造之醫療設備銷售至全球。",
    content_EN: "eHo brings together top talents from various fields, continuously evolving medical equipment through interdisciplinary collaboration. We dis  tribute Taiwan-made medical devices across multiple sales channels and export them worldwide.",
    btnCount: 1,
    path: "/Teams",
  },
  {
    title_TW: "03. 依和展示中心",
    title_EN: "03. eHo Experience Center",
    content_TW: "依和展示中心位於新北市新店區，以低調奢華的高級風格裝潢，全館採預約制，館內涵蓋市場上常見的EECP機種、高壓氧設備，供體驗者試用，誠摯歡迎對EECP有興趣的客戶預約體驗。",
    content_EN: "Located in Xindian District, New Taipei City, the eHo Experience Center features an understated yet luxurious design. The center operates on an appointment-only basis and houses commonly seen EECP models and hyperbaric oxygen equipment for trial use. We warmly welcome customers interested in EECP to book an experience session.",
    btnCount: 1,
    path: "/ProductDisplay/0",
  },
  {
    title_TW: "04. 經銷商",
    title_EN: "04. Distributors",
    content_TW: "親愛的潛在經銷商您好，我們誠摯地邀請您加入我們的經銷商團隊，共創佳績。",
    content_EN: "Dear potential distributors, we sincerely invite you to join our distributor team and achieve success together.",
    btnCount: 1,
    path: "/distributorLocations",
  },
  {
    title_TW: "05. EECP大解密",
    title_EN: "05. EECP Unveiled",
    content_TW: "你知道EECP不同機種會影響療效嗎？快來了解最適合你的EECP機種吧！！",
    content_EN: "Did you know that different EECP models can impact treatment effectiveness? Discover the EECP model that best suits your needs!",
    btnCount: 1,
    path: "/Showcase",
  },
  {
    title_TW: "06. 影音專區",
    title_EN: "06. Media Section",
    content_TW: "全台擁有上臂EECP的設備在哪裡？",
    content_EN: "Where can you find EECP devices with upper-arm cuffs in Taiwan?",
    btnCount: 1,
    path: "/AudioVideoSection",
  },
]);
// 卡片索引
const currentCard = computed(() => props?.propsCurrentCard);
// 城市地圖開關
const switchMap = ref(true);

// 前一張卡片索引(傳入城市輪播圖用)
const preCard = ref(1);

onMounted(() => {
  if (window.innerWidth > 1920) {
    viewType.value = 1;
  } else if (window.innerWidth <= 1024) {
    isStaticModel.value = true;
    viewType.value = 2;
  } else {
    viewType.value = 0;
  }
});

onUnmounted(() => {
  emit("currentCardChange", 0);
  document.querySelector("body").classList.remove("stopEvent");
});

watch(currentCard, () => {
  if (viewType.value === 2) {
    if (currentCard.value !== 0) {
      document.querySelector(".logo").classList.add("hide");
    } else {
      document.querySelector(".logo").classList.remove("hide");
    }
  }
});

// 將展示中心目前的輪播圖片索引更新到卡片資料中
// const slideChangeEvent = (path) => {
// 	if(currentCard.value === 3) {
// 		sideCardData.value[3].path = path;
// 	}
// };
const slideChangeEvent = (index) => {
  if (currentCard.value === 3) {
    sideCardData.value[3].path = `/ProductDisplay/${index}`;
  }
};

const slideChange = (e) => {
  emit("cardFocusChange", e.realIndex + 1);
};

const rwdCardEvent = (e) => {
  if (e === 6) {
    router.push("AudioVideoSection");
  } else {
    emit("currentCardChange", e);
  }
};
</script>

<template>
  <div class="indexPage">
    <div>
      <!-- 背景 -->
      <div
        class="bgBox"
        :class="{
          content: currentCard === 4 && viewType === 2,
          zoomInPage: currentCard !== 0 && viewType === 2,
          zoomInShowcase: currentCard === 3 && viewType !== 2,
        }"
      >
        <!-- 關於依和 -->
        <img
          v-if="currentCard === 1 && viewType === 2"
          src="@/assets/images/index/bg_01.jpg"
          alt="background"
        />

        <!-- 團隊介紹 -->
        <template v-if="currentCard === 2">
          <img
            src="@/assets/videos/index/02_M_gif.gif"
            alt=""
            v-if="viewType === 2"
          />
          <!-- <video v-if="viewType !== 2" autoplay muted loop>
            <source src="@/assets/videos/index/02.webm" type="video/webm" />
          </video> -->
        </template>

        <!-- 依和展示中心 -->
        <ZoomInShowcase
          @slideChangeEvent="slideChangeEvent"
          v-show="currentCard === 3"
        />
        <!-- <img v-else-if="currentCard === 3" src="@/assets/images/index/bg_03.jpg" alt="background"> -->
        <!-- 經銷商 -->
        <template v-if="currentCard === 4">
          <!-- <img
            src="@/assets/videos/index/04_M_gif.gif"
            alt=""
            v-if="viewType === 2"
          /> -->
          <!-- <video v-if="viewType !== 2" autoplay muted loop>
            <source src="@/assets/videos/index/04.webm" type="video/webm" />
          </video> -->
          <img
            src="@/assets/videos/index/dp.webp"
            alt=""
          />
        </template>

        <!-- 影音內容 -->
        <template v-if="currentCard === 5">
          <img
            src="@/assets/videos/index/05_M_gif.gif"
            alt=""
            v-if="viewType === 2"
          />
          <!-- <video v-if="viewType !== 2" autoplay muted loop>
            <source src="@/assets/videos/index/05.webm" type="video/webm" />
          </video> -->
        </template>

        <!-- 團隊介紹 -->
        <template v-if="currentCard === 6">
          <img
            src="@/assets/videos/index/06_M_gif.gif"
            alt=""
            v-if="viewType === 2"
          />
          <!-- <video v-if="viewType !== 2" autoplay muted loop>
            <source src="@/assets/videos/index/06.webm" type="video/webm" />
          </video> -->
        </template>
      </div>

      <lightBox :lightBoxSwitch="lightBoxSwitch">
        <template #content>
          <div class="popupBox">
            <p class="popupTitle">
              <img src="@/assets/images/all/post.svg" alt="" />
              快訊消息
            </p>
            <div class="popupContent">
              <p class="title">自2025年02月21日起，依和智慧科技股份有限公司之電話號碼及傳真號碼變更如下，謹此通知。</p>
              <p>
                新電話號碼: <a href="tel:+886-2-7724-8883"> 02-7724-8883 </a>
              </p>
              <p>
                新傳真號碼: <a href="tel:+886-2-2706-4999"> 02-2706-4999 </a>
              </p>
            </div>
            <div class="btnBox">
              <a class="btn medium" href="javascript:;" @click="lightBoxSwitch = false">
                關閉
              </a>
            </div>
          </div>
        </template>
      </lightBox>

      <!-- 城市左側輪播卡片 -->
      <IndexSideCardCarousel
        :sideCardData="sideCardData"
        :preCard="preCard"
        :cardAutoPlay="cardAutoPlay"
        :cardFocus="propsCardFocus"
        :language="language"
        @cardAutoPlayEvent="(e) => $emit('cardFocusChange', e)"
        @mouseenter="$emit('cardHover')"
        v-if="currentCard === 0 && viewType !== 2"
      />
      <div
        class="sideCardBox"
        v-if="viewType === 2"
        :class="{ hide: currentCard !== 0 }"
      >
        <swiper
          :slidesPerView="1.5"
          :spaceBetween="16"
          :centeredSlides="true"
          :loop="true"
          @realIndexChange="slideChange"
          class="mySwiper"
        >
          <template v-for="(data, id) in sideCardData.slice(1)" :key="id">
            <swiper-slide>
              <div class="sideCard">
                <div class="cardTitle">
                  {{ language === 0 ? data.title_TW : data.title_EN }}
                </div>
                <div class="cardContent">
                  {{ language === 0 ? data.content_TW : data.content_EN }}
                </div>
                <div class="btnBox">
                  <a
                    href="javascript:;"
                    class="btn"
                    @click="rwdCardEvent(id + 1)"
                  >
                    {{ language === 0 ? "進入內頁" : "Enter Page" }}
                    <img src="@/assets/images/icon/zoomin.svg" alt="zoom_in" />
                  </a>
                </div>
              </div>
            </swiper-slide>
          </template>
        </swiper>
      </div>

      <!-- ZoomIn 左側卡片 -->
      <SideCard
        :zoomInPage="sideCardData[currentCard].path"
        :setBtn="false"
        v-if="currentCard !== 0 && currentCard !== 4"
      >
        <template #cardTitle>{{ language === 0 ? sideCardData[currentCard].title_TW : sideCardData[currentCard].title_EN }}</template>
        <template #cardContent>{{
          language === 0 ? sideCardData[currentCard].content_TW : sideCardData[currentCard].content_EN
        }}</template>
        <template #btn_l>{{ language === 0 ? "進入內頁" : "Enter Page" }}</template>
      </SideCard>

      <!-- 城市地圖按鈕 -->
      <div class="navMap" v-show="switchMap && viewType !== 2">
        <a
          class="pulse-button"
          href="javascript:;"
          @click="switchMap = !switchMap"
        >
          <img src="@/assets/images/index/nav_map.svg" alt="map" />
          城市地圖
        </a>
      </div>

      <!-- 城市地圖按鈕展開列表 -->
      <div class="zoomList" v-show="!switchMap">
        <a class="closeBtn" href="javascript:;" @click="switchMap = !switchMap">
          <img src="@/assets/images/icon/cross_w.svg" alt="close" />
        </a>
        <ul>
          <li
            v-for="(data, index) in sideCardData.slice(1)"
            :key="data.title"
            :class="{ focus: currentCard === index + 1 }"
          >
            <a
              href="javascript:"
              @click="$emit('currentCardChange', index + 1)"
            >
              {{ language === 0 ? data.title_TW : data.title_EN }}
            </a>
          </li>
        </ul>
      </div>

      <!-- 返回按鈕 -->
      <div class="btnBox">
        <div
          class="btn round backBtn"
          @click="(preCard = 1), $emit('currentCardChange', 0)"
          v-if="currentCard !== 0"
        >
          {{ language === 0 ? "退出" : "Exit" }}
        </div>
      </div>

      <!-- 經銷商按鈕 -->
      <div class="dealerLinkBox" v-if="currentCard === 4 && viewType === 2">
        <router-link class="dealerLink contact" to="/Contact">
          <p>
            {{ language === 0 ? "聯絡" : "Contact" }} <br />
            {{ language === 0 ? "我們" : "Us" }}
          </p>
          <img src="@/assets/images/index/link_bg.png" alt="" />
        </router-link>
        <router-link class="dealerLink recruit" to="/DistributorRecruitment">
          <p>
            {{ language === 0 ? "經銷商" : "Distributor" }} <br />
            {{ language === 0 ? "招募" : "Recruitment" }}
          </p>
          <img src="@/assets/images/index/link_bg.png" alt="" />
        </router-link>
        <router-link class="dealerLink global" to="/DistributorLocations">
          <p>
            {{ language === 0 ? "經銷商" : "Global" }} <br />
            {{ language === 0 ? "據點" : "Locations" }}
          </p>
          <img src="@/assets/images/index/link_bg.png" alt="" />
        </router-link>
      </div>
    </div>
  </div>
</template>

<style lang="scss" src="@/assets/scss/views/index.scss" scoped></style>
<style
  lang="scss"
  src="@/assets/scss/views/components/sideCard.scss"
  scoped
></style>
