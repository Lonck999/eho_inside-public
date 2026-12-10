<script setup>
import { onMounted, ref, nextTick, toRefs } from "vue";
import { onBeforeRouteLeave, useRoute, useRouter } from "vue-router";

import { Vue3Lottie } from "vue3-lottie";
import { gsap } from "gsap";
import { ScrollTrigger, ScrollToPlugin } from "gsap/all";

import lineJSON from "@/assets/animation/showcase/line.json";
import pageArrowJSON from "@/assets/animation/about/pageArrow.json";

const route = useRoute();
const router = useRouter();
const viewType = ref(0);
const isSmallPage = ref(false);
const switchBtn = ref(false);
const lineAnimationRef = ref(null);
const switchBtn2 = ref(false);

const props = defineProps({
  language: {
    type: Number,
    default: 0,
  },
});

const { language } = toRefs(props);

onMounted(async () => {
  if (window.innerWidth <= 1024) {
    isSmallPage.value = true;
  }
  pageAnimationSet();
});

const pageAnimationSet = () => {
  gsap.registerPlugin(ScrollTrigger);
  gsap.registerPlugin(ScrollToPlugin);

  const setBgVideo = () => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".showcasePage", // 使用整個頁面作為觸發器
        start: "top top",
        end: "bottom bottom", // 確保動畫持續到頁面底部
        scrub: 1, // 添加一些平滑效果
        toggleActions: "play none none reverse",
        // markers: true,
      },
    });

    tl.to(".bgVideo", {
      top: "-3vw",
      left: "22vw",
      width: "85vw",
      opacity: 1,
    }).to(".bgVideo", {
      top: "-3vw",
      left: "0",
      width: "100vw",
      opacity: 0.5,
    });
  };

  const setPageArrow = () => {
    gsap.from(".pageArrow", {
      scrollTrigger: {
        trigger: ".areaD",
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
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".areaB", // 觸發區域
        start: "top center", // 開始位置
        // markers: true
      },
    });

    tl.from(".areaB .titleBox", {
      duration: 1,
      opacity: 0,
      y: "5vw",
    })
      .from(
        ".areaB ul li",
        {
          duration: 1,
          opacity: 0,
          y: "3vw",
          stagger: 0.2,
        },
        "<+=0.5"
      )
      .from(
        ".areaB .line_animation",
        {
          duration: 1,
          opacity: 0,
          onStart: () => {
            lineAnimationRef.value?.play();
          },
        },
        "<+=0.8"
      );
  };

  const setAreaC = () => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".areaC", // 觸發區域
        start: "top center", // 開始位置
        // markers: true
      },
    });

    tl.from(".areaC .videoBox", {
      duration: 1,
      opacity: 0,
      y: "5vw",
    })
      .from(
        ".areaC .titleBox",
        {
          duration: 1,
          opacity: 0,
          y: "3vw",
        },
        "<"
      )
      .from(
        ".areaC .content",
        {
          duration: 0.5,
          opacity: 0,
          y: "3vw",
        },
        "<+=0.3"
      )
      .from(
        ".areaC .subContent",
        {
          duration: 0.5,
          opacity: 0,
          y: "3vw",
        },
        "<+=0.3"
      )
      .from(
        ".areaC .btnBox",
        {
          duration: 0.5,
          opacity: 0,
          y: "3vw",
        },
        "<+=0.3"
      );
  };

  if (!isSmallPage.value) {
    setBgVideo();
  }
  // setPageArrow();
  setAreaA();
  setAreaB();
  setAreaC();
};

const scrollToPageB = () => {
  gsap.to(window, {
    duration: 1,
    scrollTo: ".areaB",
  });
};

const goToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

const downloadMagazine = () => {
  const baseUrl = sessionStorage.getItem("baseUrl");
  if (!baseUrl) {
    return;
  }
  const pdfUrl = `${baseUrl}/pdf/magazine.pdf`;
  window.open(pdfUrl, "_blank", "noopener,noreferrer");
};
</script>

<template>
  <div class="showcasePage">
    <div class="bgVideo">
      <video autoplay loop muted>
        <source
          src="@/assets/videos/showcase/Page_Show_241017_2min.webm"
          type="video/webm"
        />
      </video>
      <img src="@/assets/videos/showcase/Page_Show_phone.png" alt="" />
    </div>
    <!-- <p class="pageArrow none">
      <Vue3Lottie
        :animationData="pageArrowJSON"
        :height="'clamp(65.6px, 6.41vw, 123px)'"
        :width="'clamp(21.33px, 2.08vw, 40px)'"
        @click="goToTop"
        :speed="1.5"
      />
    </p> -->
    <div class="page areaA">
      <div class="titleBox">
        <p class="title">Product</p>
        <p class="subtitle">產品展示間</p>
        <div class="img_box" @click="scrollToPageB">
          <img src="@/assets/images/about/double_down_arrow.svg" alt="" />
        </div>
      </div>
    </div>
    <div class="page areaB">
      <div class="contentBox">
        <div class="titleBox">
          <b class="symbol_sq_loading"></b>
          <p class="title">
            {{
              language === 0
                ? "全台唯一EECP"
                : "NO.1  EECP manufacturer in Taiwan"
            }}
          </p>
        </div>
        <div class="content">
          <div class="line_animation">
            <Vue3Lottie
              ref="lineAnimationRef"
              :animationData="lineJSON"
              :speed="1"
              :width="'clamp(6.4px, 0.625vw, 12px)'"
              :height="'clamp(179.2px, 17.5vw, 336px)'"
              :loop="1"
              :autoPlay="false"
            />
          </div>
          <ul>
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
        </div>
      </div>
    </div>
    <div class="page areaC">
      <div class="contentBox">
        <div class="titleBox">
          <b class="symbol_sq_loading"></b>
          <p class="title">Experience</p>
        </div>
        <div class="videoBox">
          <video autoplay loop muted>
            <source
              src="@/assets/videos/about/Bed_ani_240930.webm"
              type="video/webm"
            />
          </video>
        </div>
        <div class="wrap">
          <div class="content">
            <template v-if="language === 0">
              我們對自家設備充滿絕對信心，<br />
              誠摯歡迎對EECP有興趣的客戶預約體驗。
            </template>
            <template v-else>
              We have absolute confidence in our equipment and warmly welcome
              customers interested in learning more about EECP to schedule an
              appointment for a hands-on experience.
            </template>
          </div>
          <div class="subContent">
            <template v-if="language === 0">
              依和展示中心位於新北市新店區，以低調奢華的高級會館風格裝潢，
              全館採預約制，只展示不營利。展示中心內涵蓋市場上常見的各種EECP機種，
              我們是全台唯一敢於將自己的EECP設備與其他廠牌並列展示、供體驗者試用的廠商。
            </template>
            <template v-else>
              eHo showroom is located in Xindian District, New Taipei City, and
              features a luxurious yet understated decor reminiscent of an
              upscale club. The entire center operates on an appointment-only
              basis and is purely for exhibition purposes, with no commercial
              activities. Our center showcases a wide range of common EECP
              models available on the market. We are the only company in Taiwan
              confident enough to display our EECP equipment alongside other
              brands for customers to experience.
            </template>
          </div>
        </div>
        <div class="btnBox">
          <a
            class="btn large ic_open icon-after fn"
            href="https://api.example.com/"
            target="_blank"
          >
            {{ language === 0 ? "前往惠家官方網站" : "DigiHealth official website" }}
          </a>
        </div>
      </div>
    </div>
    <div class="page areaD">
      <div class="contentBox">
        <div class="titleBox">
          <b class="symbol_sq_loading"></b>
          <p class="title">{{ language === 0 ? "EECP 大解密" : "EECP Unveiled" }}</p>
        </div>
        <p class="content">
          {{
            language === 0
              ? "要符合以下重點才可稱之為EECP："
              : "To be classified as an EECP, the equipment must meet the following criteria:"
          }}
        </p>
        <ul>
          <li class="content">
            {{
              language === 0
                ? "需有心電圖監測，並隨心臟節奏充放氣。"
                : "It must have ECG monitoring and inflate/deflate in sync with the cardiac rhythm."
            }}
          </li>
          <li class="content">
            {{
              language === 0
                ? "實際充氣壓力需可到達300mmHg。"
                : "The actual inflation pressure must reach up to 300 mmHg."
            }}
          </li>
          <li class="content">
            {{
              language === 0
                ? "選擇有上臂充氣的EECP，心、腦血流更豐富。"
                : "Choosing an EECP with upper arm inflation ensures richer blood flow to the heart and brain."
            }}
          </li>
        </ul>
        <div class="btnBox">
          <a
            class="btn large ic_book icon-after fn"
            href="javascript:;"
            @click="downloadMagazine"
          >
            {{ language === 0 ? "下載依和雜誌電子檔" : "Download eHo Magazine" }}
          </a>
        </div>
      </div>
      <div class="switchArea">
        <div class="switchBox" :class="{ focus: switchBtn, biggerSize: language === 1 }">
          <a
            class="switch_btn"
            href="javascript:;"
            :class="{ focus: switchBtn }"
            @click="switchBtn = !switchBtn"
          >
            <img src="@/assets/images/icon/cross_lb.svg" />
          </a>
          <div class="question">
            <p>Q&A</p>
            <p>
              {{ language === 0 ? "坊間常見EECP名" : "Common names for EECP:" }}
            </p>
          </div>
          <div class="answer">
            <ul>
              <li>
                {{
                  language === 0
                    ? "體外反搏治療"
                    : "External Counterpulsation Therapy"
                }}
              </li>
              <li>
                {{
                  language === 0
                    ? "體外搏衝治療"
                    : "Enhanced External Counterpulsation (EECP)"
                }}
              </li>
              <li>
                {{ language === 0 ? "增強型體外搏衝治療EECP" : "EECP" }}
              </li>
            </ul>
          </div>
        </div>
        <div class="switchBox" :class="{ focus: switchBtn2, biggerSize: language === 1 }">
          <a
            class="switch_btn"
            href="javascript:;"
            :class="{ focus: switchBtn2 }"
            @click="switchBtn2 = !switchBtn2"
          >
            <img src="@/assets/images/icon/cross_lb.svg" />
          </a>
          <div class="question">
            <p>Q&A</p>
            <p>
              {{
                language === 0
                  ? "以下名稱不是EECP"
                  : "The following names do not qualify as EECP:"
              }}
            </p>
          </div>
          <div class="answer">
            <ul>
              <li>
                {{
                  language === 0
                    ? "舒心儀(EECP仿冒品；無心電圖、壓力不足，無醫療級認證)"
                    : "Counterfeit EECP (lacks ECG, low pressure, no medical-grade certification)"
                }}
              </li>
              <li>
                {{ language === 0 ? "氣壓按摩機" : "Air Pressure Massager" }}
              </li>
              <li>
                {{
                  language === 0
                    ? "淋巴循環機"
                    : "Lymphatic Circulation Machine"
                }}
              </li>
              <li>{{ language === 0 ? "知心儀" : "Heart Instrument" }}</li>
              <li>
                {{
                  language === 0 ? "氣血循環機" : "Blood Circulation Machine"
                }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" src="@/assets/scss/views/showcase.scss" scoped></style>
