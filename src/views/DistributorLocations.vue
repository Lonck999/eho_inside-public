<template>
  <div class="distributorLocationsPage">
    <div class="lightBox" v-show="props.switchDL">
      <div class="rwdCard">
        <a
          href="javascript:;"
          class="closeBtn"
          @click="$emit('closeDL', false)"
        >
          <img src="@/assets/images/icon/mobile_cross_w.svg" alt="" />
        </a>
        <p class="title">經銷商據點</p>
        <ul class="countBox">
          <li v-for="item in statsData" :key="item.id">
            <p class="digits">{{ item.maxCount }}</p>
            <p class="text">{{ item.title }}</p>
          </li>
        </ul>
      </div>
    </div>
    <div class="lightBox" v-show="switchCard">
      <div class="rwdCard">
        <a
          href="javascript:;"
          class="closeBtn"
          @click="switchCard = !switchCard"
        >
          <img src="@/assets/images/icon/mobile_cross_w.svg" alt="" />
        </a>
        <p class="title">{{ cardInfo[pinFocus].title }}</p>
        <p class="content" v-html="language === 0 ? cardInfo[pinFocus].content_TW : cardInfo[pinFocus].content_EN"></p>
        <div class="cardImg">
          <img :src="cardInfo[pinFocus].imgURL" />
        </div>
      </div>
    </div>
    <div class="leftArea">
      <div class="titleBox">
        <div class="title">Location</div>
        <div class="subTitle">經銷商據點</div>
      </div>
      <ul class="countBox">
        <li v-for="item in statsData" :key="item.id">
          <p class="digits" :ref="`el_${item.name}`">{{ item.count }}</p>
          <p class="text" :id="`${item.name}Text`">{{ language === 0 ? item.title_TW : item.title_EN }}</p>
        </li>
      </ul>
    </div>
    <div class="imgBox">
      <img
        src="@/assets/images/distributor/earth_static.png"
        alt="distributor_bg"
      />
      <template v-for="item in cardInfo" :key="item.id">
        <div
          class="pin"
          :class="item.pinClassName"
          v-show="viewType === 1 ? false : pinFocus !== item.id"
          v-on="
            viewType === 0
              ? { mouseenter: () => changeFocus(item.id, 'pin') }
              : { click: () => changeFocus(item.id, 'pin') }
          "
        ></div>

        <div
          class="bubble"
          :class="item.pinClassName"
          v-show="viewType === 1 ? true : pinFocus === item.id"
          v-on="
            viewType === 0
              ? { mouseenter: () => changeFocus(item.id, 'bubble') }
              : { click: () => changeFocus(item.id, 'bubble') }
          "
        >
          <b class="hover-shadow"></b>
        </div>
      </template>
    </div>
    <div class="rightArea" v-if="viewType === 0">
      <transition-group name="fade">
        <div
          class="card"
          v-for="item in cardInfo"
          :key="item.id"
          v-show="pinFocus === item.id"
        >
          <p class="title">{{ item.title }}</p>
          <p class="content" v-html="language === 0 ? item.content_TW : item.content_EN"></p>
          <div class="cardImg">
            <img :src="item.imgURL" />
          </div>
        </div>
      </transition-group>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, toRefs, computed } from "vue";
import { gsap } from "gsap";

const emit = defineEmits(["closeDL"]);
const props = defineProps({
  switchDL: {
    type: Boolean,
    default: false,
  },
  language: {
    type: Number,
    default: 0,
  },
});

const { language } = toRefs(props);
const lan = computed(() => {
  switch (language.value) {
    case 0:
      return "TW"
    case 1:
      return "EN"
  }
})

const pinFocus = ref(0); // 0:TW, 1:IN
const viewType = ref(0); // 0:PC, 1:Mobile
const cardInfo = ref([
  {
    id: 0,
    title: "Taiwan",
    content_TW: "依和是台灣唯一提供抗衰老設備最優惠組合價之平台；集團同時擁有QMS醫療器材製造商及UI/UX設計公司，為客戶提供一站式購物和體驗。",
    content_EN: "eHo is Taiwan’s only platform offering the most cost-effective packages for anti-aging equipment. The group also owns a QMS-certified medical device manufacturer and a UI/UX design company, providing customers with a seamless one-stop shopping and experience.",
    imgURL: new URL("@/assets/images/distributor/taiwan.jpg", import.meta.url)
      .href,
    pinClassName: "TW",
  },
  {
    id: 1,
    title: "Indonesia",
    content_TW: `這是我們惠家製醫的海外業務部門，專注於拓展國際市場並提供專業的服務與解決方案。若您有任何海外業務的洽談需求，歡迎與Kevin聯繫。您可以透過電子郵件與Kevin取得聯繫，郵件地址為<a href="mailto:user@example.com">user@example.com</a>。我們期待與您攜手合作，共同開創全球商機！`,
    content_EN: `This is the overseas business division of HJ DigiHealth, dedicated to expanding international markets and providing professional services and solutions. If you have any inquiries regarding overseas business cooperation, please feel free to contact Kevin. </br>
You can reach Kevin via email at <a href="mailto:user@example.com">user@example.com</a>. We look forward to collaborating with you and exploring global business opportunities together!`,
    imgURL: new URL("@/assets/images/distributor/venue.jpg", import.meta.url)
      .href,
    pinClassName: "IN",
  },
]);

// 地球上的pin點及泡泡，顯示方式=====
const changeFocus = (id, type) => {
  if (type === "pin") {
    if (viewType.value !== 1) {
      if (autoPlay.value) {
        clearTimer();
      }
      pinFocus.value = id;
    }
  }

  if (type === "bubble") {
    if (viewType.value === 1) {
      pinFocus.value = id;
      switchCard.value = !switchCard.value;
    }
  }
};
// RWD 開關卡片====================
const switchCard = ref(false);

// 數字跳動 =======================
const el_GBC = ref(null);
const el_CNH = ref(null);
const el_USD = ref(null);
const el_CND = ref(null);

const statsData = ref([
  // count是給gsap用來計算的，maxCount是原始數據
  {
    id: 0,
    name: "GBC",
    title_TW: "全球35個國家採用體外反駁療法",
    title_EN: "EECP therapy is used in 35 countries worldwide.",
    count: 0,
    maxCount: 35,
  },
  {
    id: 1,
    name: "CNH",
    title_TW: "全中國超過300間醫院有體外反駁療法",
    title_EN: "More than 300 hospitals in China offer EECP therapy.",
    count: 0,
    maxCount: 300,
  },
  {
    id: 2,
    name: "USD",
    title_TW: "美國超過2000台體外反駁儀器",
    title_EN: "Over 2,000 EECP devices are in use across the United States.",
    count: 0,
    maxCount: 2000,
  },
  {
    id: 3,
    name: "CND",
    title_TW: "中國超過3000台體外反駁儀器",
    title_EN: "More than 3,000 EECP devices are in use across China.",
    count: 0,
    maxCount: 3000,
  },
]);

const jumpDigits = () => {
  gsap.to(statsData.value[0], {
    count: statsData.value[0].maxCount,
    duration: 3,
    ease: "power1.out",
    roundProps: {
      count: 1,
    },
  });

  gsap.to(statsData.value[1], {
    count: statsData.value[1].maxCount,
    duration: 3,
    ease: "power1.out",
    roundProps: {
      count: 1,
    },
  });

  gsap.to(statsData.value[2], {
    count: statsData.value[2].maxCount,
    duration: 4,
    ease: "expo.out",
    roundProps: {
      count: 2,
    },
  });

  gsap.to(statsData.value[3], {
    count: statsData.value[3].maxCount,
    duration: 5,
    ease: "expo.out",
    roundProps: {
      count: 3,
    },
  });
};

// 打字機效果 =====================
const typewriter = () => {
  const el_GBCText = document.querySelector("#GBCText");
  const el_CNHText = document.querySelector("#CNHText");
  const el_USDText = document.querySelector("#USDText");
  const el_CNDText = document.querySelector("#CNDText");

  let currentText_GBC = "";
  let currentText_CNH = "";
  let currentText_USD = "";
  let currentText_CND = "";

  const tl = gsap.timeline();

  tl.to("#GBCText", {
    duration: 1.5,
    onUpdate: function () {
      const progress = this.progress();
      const length = Math.ceil(statsData.value[0][`title_${lan.value}`].length * progress);
      currentText_GBC = statsData.value[0][`title_${lan.value}`].slice(0, length);
      el_GBCText.textContent = currentText_GBC;
    },
  });
  tl.to(
    "#CNHText",
    {
      duration: 2,
      onUpdate: function () {
        const progress = this.progress();
        const length = Math.ceil(statsData.value[1][`title_${lan.value}`].length * progress);
        currentText_CNH = statsData.value[1][`title_${lan.value}`].slice(0, length);
        el_CNHText.textContent = currentText_CNH;
      },
    },
    "<+=0.1"
  );
  tl.to(
    "#USDText",
    {
      duration: 2.5,
      onUpdate: function () {
        const progress = this.progress();
        const length = Math.ceil(statsData.value[2][`title_${lan.value}`].length * progress);
        currentText_USD = statsData.value[2][`title_${lan.value}`].slice(0, length);
        el_USDText.textContent = currentText_USD;
      },
    },
    "<+=0.1"
  );
  tl.to(
    "#CNDText",
    {
      duration: 3,
      onUpdate: function () {
        const progress = this.progress();
        const length = Math.ceil(statsData.value[3][`title_${lan.value}`].length * progress);
        currentText_CND = statsData.value[3][`title_${lan.value}`].slice(0, length);
        el_CNDText.textContent = currentText_CND;
      },
    },
    "<+=0.1"
  );
};

// 頁面淡入動畫 ===================
const pageFadeIn = () => {
  const tl = gsap.timeline();

  tl.from([".leftArea", ".imgBox", ".rightArea"], {
    duration: 1,
    opacity: 0,
    y: "5vw",
    onComplete: () => {
      document.querySelector(".imgBox").classList.add("focus");
    },
  });
  tl.from(
    [".titleBox", ".countBox"],
    {
      duration: 1,
      opacity: 0,
      y: "5vw",
    },
    "<+=0.1"
  );
  tl.from(
    ".countBox li",
    {
      duration: 1,
      opacity: 0,
      y: "5vw",
      stagger: 0.2,
    },
    "<+=0.1"
  );
};

// 定時器(桌機版，卡片切換) ========
const autoPlay = ref(null);

const clearTimer = () => {
  if (autoPlay.value) {
    clearInterval(autoPlay.value);
  }
};

const setTimer = () => {
  clearTimer();

  if (cardInfo.value.length > 0 && viewType.value !== 1) {
    autoPlay.value = setInterval(() => {
      if (pinFocus.value === cardInfo.value.length - 1) {
        pinFocus.value = 0;
      } else {
        pinFocus.value += 1;
      }
    }, 5000);
  }
};

onMounted(() => {
  if (window.innerWidth > 1024) {
    viewType.value = 0;
  } else {
    viewType.value = 1;
  }

  pageFadeIn();
  jumpDigits();
  typewriter();
  setTimer();

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1024) {
      viewType.value = 0;
      setTimer();
    } else {
      viewType.value = 1;
      clearTimer();
    }
  });
});

onUnmounted(() => {
  clearTimer();
  window.removeEventListener("resize", () => {});
});
</script>

<style lang="scss" src="@/assets/scss/views/distributor.scss" scoped></style>
