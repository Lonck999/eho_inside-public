<script setup>
import EhoRing from "@/components/EhoRing.vue";
import { onMounted, onBeforeUnmount, ref, nextTick, toRefs } from "vue";
import { onBeforeRouteLeave, useRoute, useRouter } from "vue-router";

import { Vue3Lottie } from "vue3-lottie";
import { gsap } from "gsap";
import { ScrollTrigger, ScrollToPlugin } from "gsap/all";

import { Swiper, SwiperSlide } from "swiper/vue";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import pageArrowJSON from "@/assets/animation/about/pageArrow.json";

const route = useRoute();
const router = useRouter();
const carouselImgs = ref([]);
const isSmallPage = ref(false);

const props = defineProps({
  language: {
    type: Number,
    default: 0,
  },
});

const { language } = toRefs(props);

onMounted(async () => {
  window.addEventListener("beforeunload", clearTimer);

  if (window.innerWidth <= 1024) {
    isSmallPage.value = true;
  }

  const teamLoading = await Promise.all([
    import("@/assets/images/about/carousel_01.png"),
    import("@/assets/images/about/carousel_02.png"),
    import("@/assets/images/about/carousel_03.png"),
    // import("@/assets/images/about/carousel_04.png"),
    // import("@/assets/images/about/carousel_05.png"),
    // import("@/assets/images/about/carousel_06.png"),
    // import("@/assets/images/about/carousel_07.png"),
    // import("@/assets/images/about/carousel_08.png"),
    // import("@/assets/images/about/carousel_09.png"),
  ]);

  teamLoading?.forEach((img, id) => {
    carouselImgs.value.push(img.default);
  });

  pageAnimationSet();
  introductionCarouselSet();
});

const currentPage = ref(0);

// carousel
const imgFocus = ref(0);
const imgAutoPlay = ref(null);
const clearTimer = () => {
  if (imgAutoPlay.value) {
    clearInterval(imgAutoPlay.value);
  }
};

// const evaluationImg = (order, cardIndex) => {

//   switch (order) {
//     case '2nd':
//       if (carouselImgs.value.length >= 2) {
//         if (imgFocus.value + 1 > carouselImgs.value.length - 1) {
//           return cardIndex === imgFocus.value + 1 - carouselImgs.value.length;
//         } else {
//           return cardIndex === imgFocus.value + 1;
//         }
//       } else {
//         return false;
//       }
//     case '3rd':
//       if (carouselImgs.value.length >= 3) {
//         if (imgFocus.value + 2 > carouselImgs.value.length - 1) {
//           return cardIndex === imgFocus.value + 2 - carouselImgs.value.length;
//         } else {
//           return cardIndex === imgFocus.value + 2;
//         }
//       } else {
//         return false;
//       }
//   }
// };

const evaluationImg = (cardIndex) => {
  const length = carouselImgs.value.length;
  if (length < 2) return false;

  const secondIndex = (imgFocus.value + 1) % length;
  const thirdIndex = (imgFocus.value + 2) % length;

  if (cardIndex === secondIndex) return "2nd";
  if (cardIndex === thirdIndex) return "3rd";
  return false;
};

const introductionCarouselSet = () => {
  clearInterval(imgAutoPlay.value);

  if (carouselImgs.value.length > 0) {
    imgAutoPlay.value = setInterval(() => {
      if (imgFocus.value === carouselImgs.value.length - 1) {
        imgFocus.value = 0;
      } else {
        imgFocus.value += 1;
      }
    }, 3000);
  }
};

const scrollToPageB = () => {
  gsap.to(window, {
    duration: 1,
    scrollTo: ".areaB",
  });
};

// 頁面動畫
const pageAnimationSet = () => {
  gsap.registerPlugin(ScrollTrigger);
  gsap.registerPlugin(ScrollToPlugin);

  const setAreaA = () => {
    gsap.from([".areaA .titleBox .title", ".areaA .titleBox .subtitle"], {
      duration: 1,
      opacity: 0,
      y: "5vw",
    });
    gsap.from(".areaA .titleBox .img_box", {
      duration: 1,
      opacity: 0,
      y: "5vw",
      delay: 0.5,
    });
  };

  const setAreaB = () => {
    const tl_areaB = gsap.timeline({
      scrollTrigger: {
        trigger: ".areaB", // 觸發區域
        start: "top center", // 開始位置
        // toggleActions: "play none none reverse", // 播放方式
        // scrub: true, // 將動畫與滾動條綁定
        // markers: true // 標記
      },
    });

    tl_areaB.from([".areaB .contentBox .titleBox", ".areaB .carousel"], {
      duration: 1,
      opacity: 0,
      y: "5vw",
    });
    tl_areaB.from(
      ".areaB .contentBox >p:first-of-type",
      {
        duration: 1,
        opacity: 0,
        y: "5vw",
      },
      "<+=0.5"
    );

    tl_areaB.from(
      ".areaB .contentBox >p:last-of-type",
      {
        duration: 1,
        opacity: 0,
        y: "5vw",
      },
      "<+=0.2"
    );
  };

  const setAreaC = () => {
    const tl_areaC = gsap.timeline({
      scrollTrigger: {
        trigger: ".areaC",
        start: "top center",
        // markers: true
      },
    });

    tl_areaC.from(".areaC .contentBox .titleBox", {
      duration: 1,
      opacity: 0,
      y: "5vw",
    });

    tl_areaC.from(
      [".areaC .contentBox >p:first-of-type", ".areaC .videoBox"],
      {
        duration: 1,
        opacity: 0,
        y: "5vw",
      },
      "<+=0.5"
    );

    tl_areaC.from(
      ".areaC .contentBox >p:last-of-type",
      {
        duration: 1,
        opacity: 0,
        y: "5vw",
      },
      "<+=0.2"
    );
  };

  const setAreaD = () => {
    const tl_areaD = gsap.timeline({
      scrollTrigger: {
        trigger: ".areaD",
        start: "top center",
        // markers: true
      },
    });

    tl_areaD.from(".areaD .titleBox", {
      duration: 1,
      opacity: 0,
      y: "5vw",
    });
    tl_areaD.from(
      ".areaD .bg",
      {
        duration: 1,
        opacity: 0,
        y: "5vw",
      },
      "<+=0.5"
    );
    tl_areaD.from(
      ".areaD .textBox",
      {
        duration: 1,
        opacity: 0,
        y: "5vw",
      },
      "<+=0.5"
    );
    tl_areaD.from(
      ".areaD .textBox.left li",
      {
        duration: 1,
        opacity: 0,
        stagger: 0.2,
        y: "5vw",
      },
      "<+=0.2"
    );
    tl_areaD.from(
      ".areaD .textBox.right li",
      {
        duration: 1,
        opacity: 0,
        stagger: 0.2,
        y: "5vw",
      },
      "<+=0"
    );
  };

  const setAreaE = () => {
    const tl_areaE = gsap.timeline({
      scrollTrigger: {
        trigger: ".areaE",
        start: "top+=100 center",
        // markers: true
      },
    });

    tl_areaE.from(".areaE .wrap", {
      duration: 1,
      opacity: 0,
    });

    tl_areaE.from(
      ".areaE .titleBox",
      {
        duration: 1,
        opacity: 0,
        y: "5vw",
      },
      "<+=0.5"
    );

    tl_areaE.from(
      [".areaE .textBox .content", ".areaE .videoBox"],
      {
        duration: 1,
        opacity: 0,
        y: "5vw",
      },
      "<+=0.3"
    );

    tl_areaE.from(
      ".areaE .textBox .subContent",
      {
        duration: 1,
        opacity: 0,
        y: "5vw",
      },
      "<+=0.2"
    );
  };

  const setAreaF = () => {
    const tl_areaF = gsap.timeline({
      scrollTrigger: {
        trigger: ".areaF",
        start: "top center",
        // markers: true
      },
    });

    tl_areaF.from(".areaF .titleBox", {
      duration: 1,
      opacity: 0,
      y: "5vw",
    });
    tl_areaF.from(
      ".areaF .content",
      {
        duration: 1,
        opacity: 0,
        y: "5vw",
      },
      "<+=0.5"
    );
  };

  const setPageArrow = () => {
    gsap.from(".pageArrow", {
      scrollTrigger: {
        trigger: ".areaF",
        start: "top+=30% center",
        toggleActions: "play none none reverse",
        // markers: true,
        onEnter: () => {
          document.querySelector(".pageArrow").classList.remove("none");
        },
        onLeaveBack: () => {
          document.querySelector(".pageArrow").classList.add("none");
        },
      },
      duration: 0.5,
      opacity: 0,
    });
  };

  setAreaA();
  setAreaB();
  setAreaC();
  setAreaD();
  setAreaE();
  setAreaF();
  setPageArrow();
};

const goToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

onBeforeRouteLeave((to, from, next) => {
  clearTimer();
  next();
});
onBeforeUnmount(() => {
  clearTimer();
  window.removeEventListener("beforeunload", clearTimer);
});
</script>

<template>
  <div class="aboutPage">
    <div class="background_model">
      <EhoRing :isAbout="true" />
    </div>
    <p class="pageArrow none">
      <Vue3Lottie
        :animationData="pageArrowJSON"
        :height="'clamp(65.6px, 6.41vw, 123px)'"
        :width="'clamp(21.33px, 2.08vw, 40px)'"
        @click="goToTop"
        :speed="1.5"
      />
    </p>
    <div class="page areaA">
      <div class="titleBox">
        <p class="title">About eHo</p>
        <p class="subtitle">
          依和智慧科技
        </p>
        <div class="img_box" @click="scrollToPageB">
          <img src="@/assets/images/about/double_down_arrow.svg" alt="" />
        </div>
      </div>
    </div>
    <div class="page areaB">
      <div class="contentBox">
        <div class="titleBox">
          <b class="symbol_sq_loading"></b>
          <p class="title">World</p>
        </div>
        <p class="content">
          {{
            language === 0
              ? "我們匯集各個領域的精英，將醫療器材不斷進化後，銷售至各通路，甚至全球。"
              : "By bringing together elites from various fields, we continuously evolve our medical devices and distribute them through various channels, even globally."
          }}
        </p>
        <p class="subContent">
          {{
            language === 0
              ? "依和智慧科技由一群擁有仁心—尊重、關懷、愛護，以及人文思維—友愛、互助、同情和豐富的人性思考—思想、感覺、同理心的專業團隊組成。"
              : "eHo is comprised of a professional team driven by compassion—respect, care, and protection—as well as humanistic thinking—friendship, mutual assistance, and empathy."
          }}
        </p>
      </div>
      <div class="carousel">
        <template v-for="(img, id) in carouselImgs" :key="id">
          <div
            class="imgBox"
            :class="{
              focus: id === imgFocus,
              _2nd: evaluationImg(id) === '2nd',
              _3rd: evaluationImg(id) === '3rd',
            }"
          >
            <img :src="img" alt="" />
          </div>
        </template>
      </div>
    </div>
    <div class="page areaC">
      <div class="contentBox">
        <div class="titleBox">
          <b class="symbol_sq_loading"></b>
          <p class="title">Market</p>
        </div>
        <p class="content">
          <template v-if="language === 0">
            作為醫療科技領域中的新星，成立僅三年，<br />
            我們已經確立了自己獨特的市場定位。
          </template>
          <template v-else>
            As a rising star in the medical technology field, we have already
            carved out our unique market position in just three years.
          </template>
        </p>
        <p class="subContent">
          {{
            language === 0
              ? "在台灣的醫療器材領域，大型外資企業或財團通常主導市場，這些企業專注於新產品的研發，特別是在治療功能的創新上。然而，這種發展模式往往忽視了對細節的人性需求和預防醫療的重要性。面對這種情況，依和智慧科技誕生了。"
              : "In Taiwan's medical device industry, the market is predominantly led by large foreign enterprises or conglomerates with substantial capital. These entities typically focus on the development of new products, particularly in therapeutic innovation. However, this approach often overlooks the importance of detailed human needs and preventive healthcare. In response to this situation, eHo Smart Technology was established."
          }}
        </p>
      </div>
      <div class="videoBox">
        <video autoplay loop muted>
          <source
            src="@/assets/videos/about/EECP_product_animation_audio_20240614.webm"
            type="video/webm"
          />
        </video>
      </div>
    </div>
    <div class="page areaD">
      <div class="titleBox">
        <p class="title">
          {{
            language === 0
              ? "依和與多個菁英團隊合作"
              : "eHo collaborates with multiple elite teams"
          }}
        </p>
        <p class="subtitle">
          <template v-if="language === 0">
            云英資訊的軟體研發部門專責系統的設計與開發；由前鴻海龍華廠的處長領軍的硬體部門負責硬體需求的整合與設計；<br />
            惠家智醫療器材廠則負責生產製造和外觀設計；最後，我們的產品在推向市場前，會經由桃園敏盛醫療集團的嚴格測試與評鑑，以確保品質。
          </template>
          <template v-else>
            Ascend Information‘s software development department specializes in
            system design and development; the hardware department, led by a
            former director from Foxconn Longhua, is responsible for integrating
            and designing hardware requirements; HJ Medical Device Factory
            handles production, manufacturing, and exterior design; and finally,
            our products undergo rigorous testing and evaluation by the
            Min-Sheng Medical Group in Taoyuan before being marketed, ensuring
            quality.
          </template>
        </p>
      </div>
      <div class="bg">
        <template v-if="language === 0">
          <img
            v-if="!isSmallPage"
            src="@/assets/images/about/copartnership.svg"
          />
          <img v-else src="@/assets/images/about/copartnership_c.svg" />
        </template>
        <template v-else>
          <img
            v-if="!isSmallPage"
            src="@/assets/images/about/copartnership_en.svg"
          />
          <img v-else src="@/assets/images/about/copartnership_en_c.svg" />
        </template>
      </div>
      <div class="textBox left">
        <img src="@/assets/images/about/copartnership_l.svg" alt="" />
        <div class="text">
          <p class="title">{{ language === 0 ? '爾升資訊科技' : 'Ascend Info Co., Ltd.' }}</p>
          <ul>
            <template v-if="language === 0">
              <li>行動APP設計開發</li>
              <li>響應式網站建置</li>
              <li>企業e化系統</li>
              <li>資訊軟體經銷</li>
            </template>
            <template v-else>
              <li>Mobile App Design and Development</li>
              <li>Responsive Website Development</li>
              <li>Enterprise Digitalization Systems</li>
              <li>Software Distribution</li>
            </template>
          </ul>
        </div>
      </div>
      <div class="textBox right">
        <img src="@/assets/images/about/copartnership_r.svg" alt="" />
        <div class="text">
          <p class="title">{{ language === 0 ? '惠家智醫' : 'HJ DigiHealth Co., Ltd.' }}</p>
          <ul>
            <template v-if="language === 0">
              <li>QMS醫療器材製造廠</li>
              <li>硬體開發</li>
              <li>軟體研發</li>
              <li>醫材維修</li>
            </template>
            <template v-else>
              <li>QMS-Certified Medical Device Manufacturer</li>
              <li>Hardware Development</li>
              <li>Software Research and Development</li>
              <li>Medical Equipment Maintenance</li>
            </template>
          </ul>
        </div>
      </div>
    </div>
    <div class="page areaE">
      <div class="wrap">
        <div class="titleBox">
          <div class="title">
            {{
              language === 0
                ? "高品質、高便利性且人性化的醫療照護"
                : "high-quality, highly convenient, and humanized medical care."
            }}
          </div>
          <div class="subtitle">
            {{
              language === 0
                ? "依和智慧科技的獨特之處在於，我們不僅追求產品功能的創新，更重視使用者的真實體驗和需求。"
                : "What sets eHo apart is that we do not solely pursue product functionality innovation; we also emphasize the real experiences and needs of users."
            }}
          </div>
        </div>
        <div class="contentBox">
          <div class="videoBox">
            <video autoplay loop muted>
              <source
                src="@/assets/videos/about/Bed_ani_240930.webm"
                type="video/webm"
              />
            </video>
          </div>
          <div class="textBox">
            <div class="content">
              <template v-if="language === 0">
                我們專注於市場調查，了解客戶需求，<br />
                改良醫療器材使其更人性化。
              </template>
              <template v-else>
                We focus on market research to understand customer needs and
                improve medical devices to make them more user-friendly.
              </template>
            </div>
            <div class="subContent">
              {{
                language === 0
                  ? "此外，我們努力降低成本，同時提高產品的舒適性和操作便捷性，並融入智能科技元素，讓使用者能夠輕鬆管理自己的健康資訊，提升對個人健康狀態的掌握度。"
                  : "Additionally, we aim to reduce costs while enhancing product comfort and ease of operation, incorporating smart technology elements that allow users to easily manage their health information, thereby improving their grasp of personal health status."
              }}
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="page areaF">
      <div class="contentBox">
        <div class="titleBox">
          <b class="symbol_sq_loading"></b>
          <p class="title">Future</p>
        </div>
        <p class="content">
          <template v-if="language === 0">
            我們致力於在醫療科技領域創造新的里程碑，<br />
            為社會帶來更多貢獻，並將台灣的醫療器材發展至全世界。
          </template>
          <template v-else>
            We are dedicated to creating new milestones in the medical
            technology field and contributing more to society, and expand
            Taiwan's medical equipment development to the global market.
          </template>
        </p>
      </div>
    </div>
  </div>
</template>

<style lang="scss" src="@/assets/scss/views/about.scss" scoped></style>
