<script setup>
import { onMounted, ref, toRefs } from "vue";
import { onBeforeRouteLeave, useRouter, useRoute } from "vue-router";

import SideCard from "@/components/SideCard.vue";
import CarouselNavigation from "@/components/CarouselNavigation.vue";

import rotateJSON from "@/assets/animation/product/rotate.json";
import Model from "@/components/Model.vue";
import Loading from "@/components/Loading.vue";

import { Vue3Lottie } from "vue3-lottie";

const props = defineProps({
  name: {
    type: String,
  },
  id: {
    type: Number,
  },
  focusId: {
    type: Number,
  },
  language: {
    type: Number,
    default: 0,
  },
});

const router = useRouter();
const route = useRoute();

const productList = ref([
  {
    id: 0,
    name: "SE",
    officialURL: "https://api.example.com/Product/SpecialEdition",
  },
  {
    id: 1,
    name: "LiteSECP",
    officialURL: "https://api.example.com/Product/LiteEECP",
  },
  {
    id: 2,
    name: "SECP",
    officialURL: "https://api.example.com/Product/SECP",
  },
  {
    id: 3,
    name: "MagFlow",
    officialURL: "https://api.example.com/Product/MagFlow",
  },
  {
    id: 4,
    name: "Future",
    officialURL: "https://api.example.com/Product/DreamFlow",
  },
]);

const productFocus = ref(0);
const moveAnimation = ref(0);
const isStopAnimation = ref(false);
const isSmallPage = ref(false);
const isFirstLoading = ref(false);

const isLoading = ref(true);
const loadingEvent = (state) => {
  isLoading.value = state;
};
const loadingPercent = ref(0);
const loadingProgressEvent = (percentComplete) => {
  loadingPercent.value = percentComplete;
};
const isAreaLoading = ref(false);

const changeProduct = (id) => {
  isAreaLoading.value = true;
  loadingPercent.value = 0;
  isFirstLoading.value = true;
  productFocus.value = id;
  router.push({ name: "ProductDisplay", params: { id: id } });
};

onMounted(() => {
  if (window.innerWidth <= 1024) {
    isSmallPage.value = true;
  } else {
    isSmallPage.value = false;
  }

  if (route.params.id) {
    productFocus.value = parseInt(route.params.id);
  }
});
</script>

<template>
  <div class="productPage">
    <Loading
      :loadingPercent="loadingPercent"
      :isLoading="isLoading"
      :isAreaLoading="isAreaLoading"
      :class="{smallPageHide: isFirstLoading}"
    />

    <div class="modelArea">
      <Loading
        :loadingPercent="loadingPercent"
        :isLoading="isLoading"
        :isAreaLoading="isAreaLoading"
        class="smallPageShow"
      />

      <div class="box" :class="{ opa0: isLoading }">
        <p class="productName">{{ productList[productFocus]?.name }}</p>
        <Model
          :key="isFirstLoading ? productFocus : null"
          :modelName="productList[productFocus]?.name"
          :modelId="productFocus"
          :moveAnimation="moveAnimation"
          :requestAnimationFrameHandler="isStopAnimation"
          @loadingEvent="loadingEvent"
          @loadingProgress="loadingProgressEvent"
        />

        <div class="modelRotate">
          <Vue3Lottie
            :animationData="rotateJSON"
            :width="isSmallPage ? '40px' : 'clamp(26.66px, 2.60416vw, 50px)'"
            class="rotate l"
          />
          <Vue3Lottie
            :animationData="rotateJSON"
            :width="isSmallPage ? '40px' : 'clamp(26.66px, 2.60416vw, 50px)'"
            class="rotate r"
          />
        </div>
      </div>
    </div>

    <SideCard :twoBtn="true" :setBtn="true">
      <template #cardTitle v-if="!isSmallPage">{{
        language === 0 ? "全台唯一EECP" : "NO.1  EECP manufacturer in Taiwan"
      }}</template>
      <template #cardTitle v-else>
        <p class="hasLink">
          {{
            language === 0
              ? "全台唯一EECP"
              : "NO.1  EECP manufacturer in Taiwan"
          }}

          <a :href="productList[productFocus]?.officialURL" target="_blank">
            <img src="@/assets/images/product/link.svg" alt=""
          /></a>
        </p>
      </template>
      <template #cardContent>
        <ul class="checklist" v-if="!isSmallPage">
          <li>
            {{
              language === 0
                ? "有上臂加壓充氣裝置專利"
                : "Patented upper-arm compression inflation device"
            }}
          </li>
          <li>
            {{
              language === 0
                ? "有完整研發團隊"
                : "Full research and development team"
            }}
          </li>
          <li>
            {{
              language === 0
                ? "培養專屬維修人員隨時待命"
                : "Trained dedicated maintenance staff on standby"
            }}
          </li>
          <li>
            {{
              language === 0
                ? "維修時效最快、備機支援服務"
                : "Fastest maintenance response time, with backup machine support"
            }}
          </li>
          <li>
            {{
              language === 0
                ? "舊機換新機服務"
                : "Out with the old and in with the new"
            }}
          </li>
          <li>
            {{ language === 0 ? "系統升級服務" : "System upgrade services" }}
          </li>
        </ul>
        <ul class="checklist" v-else>
          <li>有上臂加壓充氣裝置專利、有完整研發團隊</li>
          <li>
            {{
              language === 0
                ? "培養專屬維修人員隨時待命"
                : "Trained dedicated maintenance staff on standby"
            }}
          </li>
          <li>維修時效最快、備機支援服務</li>
          <li>舊機換新機服務、系統升級服務</li>
        </ul>
      </template>
      <template #btnBox>
        <div class="btnBox" v-if="!isSmallPage">
          <router-link class="btn" to="/Showcase"> {{ language === 0 ? "EECP大解密" : "EECP Unveiled" }} </router-link>
          <a
            :href="productList[productFocus]?.officialURL"
            target="_blank"
            class="btn line"
            >{{ language === 0 ? "瞭解更多" : "Read more" }}</a
          >
        </div>
        <div class="btnBox" v-else>
          <router-link class="btn" to="/Showcase"
            >EECP大解密<img src="@/assets/images/icon/zoomin.svg" alt="zoom_in"
          /></router-link>
        </div>
      </template>
    </SideCard>

    <CarouselNavigation
      :productFocus="productFocus"
      @changeProduct="changeProduct"
    />
  </div>
</template>

<style lang="scss" src="@/assets/scss/views/product.scss" scoped></style>
<style
  lang="scss"
  src="@/assets/scss/views/components/sideCard.scss"
  scoped
></style>
