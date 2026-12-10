<script setup>
import { onMounted, ref, computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";

import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/all";
import { ScrollTrigger } from "gsap/all";
import { Vue3Lottie } from "vue3-lottie";

import LightBox from "@/components/LightBox.vue";

// import rotateJSON from "@/assets/animation/index/rotateB.json";

const props = defineProps({
  language: {
    type: Number,
    default: 0,
  },
  pageNow: {
    type: Number,
  },
});
const emit = defineEmits(["changeLan", "changePage", "maskSwitch", "openDL"]);
const route = useRoute();
const router = useRouter();
const navData = ref([
  {
    title_TW: "關於依和",
    title_EN: "About eHo",
    path: "",
    children: [
      {
        title_TW: "依和簡介",
        title_EN: "About eHo",
        path: "About",
        children: [],
      },
      {
        title_TW: "團隊介紹",
        title_EN: "Our Team",
        path: "Teams",
        children: [],
      },
    ],
  },
  {
    title_TW: "產品介紹",
    title_EN: "Products",
    path: "",
    children: [
      {
        title_TW: "產品展示",
        title_EN: "eHo Showroom",
        path: "ProductDisplay",
        children: [],
      },
      {
        title_TW: "EECP大解密",
        title_EN: "EECP Introduce",
        path: "Showcase",
        children: [],
      },
    ],
  },
  {
    title_TW: "經銷商",
    title_EN: "Dealer",
    path: "",
    children: [
      {
        title_TW: "經銷商招募",
        title_EN: "Recruit Dealers",
        path: "DistributorRecruitment",
        children: [],
      },
      {
        title_TW: "經銷商據點",
        title_EN: "Global Locations",
        path: "DistributorLocations",
        children: [],
      },
    ],
  },
  {
    title_TW: "影音內容",
    title_EN: "Video",
    path: "AudioVideoSection",
    children: [],
  },
  {
    title_TW: "聯絡我們",
    title_EN: "Contact Us",
    path: "Contact",
    children: [],
  },
]);
const lanData = ref([{ text: "TW" }, { text: "EN" }]);
const language = computed(() => props.language);
const pageNow = computed(() => props.pageNow);
const lanFocus = ref(false);
const isHomepage = ref(false);
const rwdSwitch = ref(false);
const rwdNavFocus = ref(-1);
const lightBoxSwitch = ref(false);
const scrollHide = ref(0);
let isMobile = false;

router.beforeEach((to, from, next) => {
  if (to.name) {
    findNav(to.name);
  }
  next();
});

onMounted(async () => {
  gsap.registerPlugin(ScrollToPlugin);

  findNav(route.name);
  isMobile = window.innerWidth <= 1024;

  document.addEventListener("scroll", function () {
    scrollHide.value = window.scrollY;
  });
});

watch(rwdSwitch, () => {
  if (isMobile) {
    const target = document.querySelector(".backBtn");
    if (rwdSwitch.value) {
      document.querySelector("body").classList.add("stopScroll");

      if (target) {
        document.querySelector(".logo").classList.remove("hide");
        target.classList.add("hide");
      }
    } else {
      document.querySelector("body").classList.remove("stopScroll");
      if (target) {
        document.querySelector(".logo").classList.add("hide");
        target.classList.remove("hide");
      }
    }
  }
});

const navEvent = (navItem, navId, floor) => {
  if (navItem.children.length === 0) {
    if (navItem.path === "ProductDisplay") {
      router.push({
        name: navItem.path,
        params: { id: "0" },
      });
    } else {
      router.push({
        name: navItem.path,
      });
    }
  } else {
    return;
  }
};

// 傳出當前子頁面的母頁面索引，沒有則傳0
const findNav = (target) => {
  isHomepage.value = target === "Index";
  let res = 0;
  navData.value.forEach((item, id) => {
    if (item.children.length) {
      item.children.forEach((secItem, secId) => {
        if (secItem.path === target) {
          res = id;
          return emit("changePage", res);
        }
      });
    }

    emit("changePage", res);
  });
};

// 展開選單或是連結導向
const rwdNavEvent = (isFirst, data, id) => {
  // 處理第一層選單
  if (isFirst && data.children.length) {
    rwdNavFocus.value = rwdNavFocus.value === id ? -1 : id;
    return;
  }

  // 導航設定
  const routeConfig = {
    name: data.path,
    ...(data.path === "ProductDisplay" && { params: { id: "0" } }), // 處理需帶參數的特例path
  };

  // 執行導航並關閉選單
  router.push(routeConfig);
  rwdSwitch.value = false;
  emit("maskSwitch", false);
};
</script>

<template>
  <nav :class="{ focus: rwdSwitch, EN: language }">
    <router-link
      @click="
        rwdSwitch = false;
        $emit('maskSwitch', rwdSwitch);
      "
      to="/"
      class="logo"
      :class="{
        forProduct: route.name === 'ProductDisplay',
        opa0: scrollHide && !rwdSwitch && route.name !== 'Index',
      }"
    >
      <img src="@/assets/images/all/logo.png" alt="" v-if="!rwdSwitch" />
      <img src="@/assets/images/icon/pixelarticons_home.svg" alt="" v-else />
    </router-link>

    <LightBox
      :lightBoxSwitch="lightBoxSwitch"
      :top="'-24px'"
      v-if="route.name === 'Index'"
    >
      <template #content>
        <div class="teachBox" @click="lightBoxSwitch = false">
          <img src="@/assets/images/index/teach_01.svg" alt="" />
          <p>可縮放與旋轉視角</p>
        </div>
      </template>
    </LightBox>

    <div class="mainArea">
      <ul>
        <template v-for="(firstItem, firstId) in navData" :key="firstId">
          <li :class="{ focus: pageNow === firstId }">
            <a href="javascript:;" @click="navEvent(firstItem, firstId, 0)"
              >{{ firstItem[language ? "title_EN" : "title_TW"] }}
              <b v-if="firstItem.children.length" class="focus"></b>
            </a>
            <div>
              <ul v-if="firstItem.children.length">
                <template
                  v-for="(secItem, secId) in firstItem?.children"
                  :key="secId"
                >
                  <li>
                    <a href="javascript:;" @click="navEvent(secItem, secId, 1)">
                      <b class="focus"></b>
                      {{ secItem[language ? "title_EN" : "title_TW"] }}</a
                    >
                  </li>
                </template>
              </ul>
            </div>
          </li>
        </template>
        <li class="lanBox">
          <a href="javascript:;" class="lan">
            {{ lanData[language].text }}
          </a>
          <div>
            <ul>
              <template v-for="(item, id) in lanData">
                <li :class="{ focus: language === id }" class="lanSec">
                  <a
                    href="javascript:;"
                    @click="
                      $emit('changeLan', id);
                      lanFocus = false;
                    "
                    >{{ item.text }}</a
                  >
                </li>
              </template>
            </ul>
          </div>
        </li>
      </ul>
    </div>

    <div class="rwdNavBtn" :class="{ full: route.name === 'ProductDisplay' }">
      <!-- for經銷商據點 -->
      <a
        href="javascript:;"
        class="DL_statsBtn"
        @click="$emit('openDL', true)"
        v-if="route.name === 'DistributorLocations' && !rwdSwitch"
      >
        <img src="@/assets/images/icon/ic_globe-location.svg" alt="" />
      </a>

      <!-- for產品展示 -->
      <div class="btnBox" v-if="route.name === 'ProductDisplay' && !rwdSwitch">
        <router-link
          to="/"
          class="btn round backBtn"
          @click="(preCard = currentCard), (currentCard = 0)"
        >
        </router-link>
      </div>

      <a
        href="javascript:;"
        class="switch"
        @click="
          rwdSwitch = !rwdSwitch;
          $emit('maskSwitch', rwdSwitch);
        "
      >
        <img
          src="@/assets/images/icon/ic_round-menu.svg"
          alt=""
          v-if="!rwdSwitch"
        />
        <img src="@/assets/images/icon/cross_w.svg" alt="" v-else />
      </a>
    </div>

    <div class="rwdMainArea">
      <ul>
        <template v-for="(firstItem, firstId) in navData" :key="firstId">
          <li :class="{ focus: rwdNavFocus === firstId }">
            <a
              href="javascript:;"
              @click="rwdNavEvent(true, firstItem, firstId)"
            >
              <img src="@/assets/images/icon/down_arrow.svg" />
              {{ firstItem[language ? "title_EN" : "title_TW"] }}
            </a>
            <ul v-if="firstItem.children.length">
              <template
                v-for="(secItem, secId) in firstItem?.children"
                :key="secId"
              >
                <li>
                  <a
                    href="javascript:;"
                    @click="rwdNavEvent(false, secItem, secId)"
                  >
                    {{ secItem[language ? "title_EN" : "title_TW"] }}
                  </a>
                </li>
              </template>
            </ul>
          </li>
        </template>
      </ul>

      <div class="lanBox">
        <ul :class="{ focus: lanFocus }">
          <template v-for="(item, id) in lanData">
            <li :class="{ focus: language === id }">
              <a
                href="javascript:;"
                @click="
                  $emit('changeLan', id);
                  lanFocus = false;
                "
                ><img src="@/assets/images/icon/language.svg" alt="" />{{
                  item.text
                }}</a
              >
            </li>
          </template>
        </ul>

        <a href="javascript:;" class="lan" @click="lanFocus = !lanFocus">
          <img src="@/assets/images/icon/language.svg" alt="" />
          {{ lanData[language].text }}
        </a>
      </div>
    </div>
    <!-- <a
      href="javascript:;"
      class="rwdSwitch"
      :class="{ focus: rwdSwitch }"
      @click="rwdMenuEvent"
    ></a>
    <div class="rwdMainArea" :class="{ focus: rwdSwitch }">
      <ul>
        <template v-for="(firstItem, firstId) in navData" :key="firstId">
          <li :class="{ focus: pageNow === firstId }">
            <a href="javascript:;" @click="rwdClickEvent(firstItem)"
              ><b class="rotateBox">
                  </b>{{ firstItem[language ? "title_EN" : "title_TW"] }}</a
            >
          </li>
        </template>
      </ul>

      <div class="lanArea">
        <a
          href="javascript:;"
          :class="{ focus: language === 0 }"
          @click="$emit('changeLan', 0)"
          ><b class="rotateBox">
              </b>TW 中文版</a
        >
        <a
          href="javascript:;"
          :class="{ focus: language === 1 }"
          @click="$emit('changeLan', 1)"
          ><b class="rotateBox">
              </b>
              EN 英文版</a
        >
      </div>
    </div> -->
  </nav>
</template>

<style lang="scss" src="@/assets/scss/views/components/nav.scss" scoped></style>
