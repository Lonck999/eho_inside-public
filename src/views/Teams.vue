<script setup>
import { ref, computed, onMounted, onUnmounted, toRefs } from "vue";

const isPause = ref(false);
const focusPeople = ref(0);
const accumulator = ref(0);
const autoPlayTimer = ref(null);
let count = 0;

const props = defineProps({
  language: {
    type: Number,
    default: 0,
  },
});

const { language } = toRefs(props);

const setCarousel = () => {
  clearInterval(autoPlayTimer.value);

  autoPlayTimer.value = setInterval(() => {
    accumulator.value -= 0.5;
    count += 0.5;
    if (count === 60) {
      if (focusPeople.value === 5) {
        focusPeople.value = 0;
      } else {
        focusPeople.value += 1;
      }
      count = 0;
    }
  }, 50);
};
const clearTimer = () => {
  if (autoPlayTimer.value) {
    clearInterval(autoPlayTimer.value);
  }
};

// 團隊成員圖片
const teamsData = ref([
  {
    id: 0,
    name: "Quinton Tsai",
    jobLevel: "現任云說集團執行長",
    jobLevelEng: "CEO",
    imgUrl: new URL("@/assets/images/teams/people_01.png", import.meta.url)
      .href,
  },
  {
    id: 1,
    name: "Allen Zhan",
    jobLevel: "海外策略長兼財務長",
    jobLevelEng: "GM",
    imgUrl: new URL("@/assets/images/teams/people_02.jpg", import.meta.url)
      .href,
  },
  {
    id: 2,
    name: "Victor Jan",
    jobLevel: "總經理",
    jobLevelEng: "CSO、CFO",
    imgUrl: new URL("@/assets/images/teams/people_03.png", import.meta.url)
      .href,
  },
  {
    id: 3,
    name: "Quinton Tsai",
    jobLevel: "現任云說集團執行長",
    jobLevelEng: "CEO",
    imgUrl: new URL("@/assets/images/teams/people_01.png", import.meta.url)
      .href,
  },
  {
    id: 4,
    name: "Allen Zhan",
    jobLevel: "海外策略長兼財務長",
    jobLevelEng: "GM",
    imgUrl: new URL("@/assets/images/teams/people_02.jpg", import.meta.url)
      .href,
  },
  {
    id: 5,
    name: "Victor Jan",
    jobLevel: "總經理",
    jobLevelEng: "CSO、CFO",
    imgUrl: new URL("@/assets/images/teams/people_03.png", import.meta.url)
      .href,
  },
]);

const rotateToFace = (index) => {
  // console.log(`點擊了第${index}面`);

  // 已經累積轉了幾圈
  const quot = Math.floor(accumulator.value / -360);

  // 點擊每一面的邏輯(最陽春的寫法)
  switch (index) {
    case 0:
      // 第0面0度，若從第0面切換到第5面，則累積角度會加1圈
      if (focusPeople.value === 5) {
        accumulator.value = (quot + 1) * -360;
      } else {
        accumulator.value = quot * -360;
      }
      break;
    case 1:
      // 第1面-60度
        accumulator.value = quot * -360 - 60;
      break;
    case 2:
      // 第2面-120度
        accumulator.value = quot * -360 - 120;
      break;
    case 3:
      // 第3面-180度
        accumulator.value = quot * -360 - 180;
      break;
    case 4:
      // 第4面-240度
        accumulator.value = quot * -360 - 240;
      break;
    case 5:
      // 第5面-300度，若從第5面切換到第0面，則累積角度會減1圈
      if (focusPeople.value === 0) {
        accumulator.value = (quot - 1) * -360 - 300;
      } else {
        accumulator.value = quot * -360 - 300;
      }
      break;
  }
  focusPeople.value = index;
};

const handleAniState = (setState) => {
  if (setState === "play") {
    isPause.value = false;
    setCarousel();
  } else if (setState === "pause") {
    isPause.value = true;
    clearTimer();
  }
};

onMounted(() => {
  setCarousel();
});

onUnmounted(() => {
  clearTimer();
});
</script>

<template>
  <div class="teamsPage">
    <div class="carousel">
      <div
        class="octahedron"
        :style="{ transform: `rotateY(${accumulator}deg)` }"
        :class="{ tr05: isPause }"
        @mouseenter="handleAniState('pause')"
        @mouseleave="handleAniState('play')"
      >
        <div class="face capFace top">TOP</div>
        <div class="face capFace bottom">BOT</div>

        <template v-for="(data, index) in teamsData" :key="data.id">
          <div
            class="face sideFace"
            :class="`side${index + 1}`"
            @click="rotateToFace(index)"
          >
            <img :src="data.imgUrl" alt="" />
          </div>
        </template>
      </div>
      <div class="nameBox">
        <p>{{ teamsData[focusPeople].name }}</p>
        <p>
          {{
            teamsData[focusPeople][language === 0 ? "jobLevel" : "jobLevelEng"]
          }}
        </p>
      </div>
    </div>
    <div
      class="teamInfo"
      @mouseenter="handleAniState('pause')"
      @mouseleave="handleAniState('play')"
    >
      <div class="titleBox">
        <p class="title">
          <b class="symbol_sq_loading"></b>
          {{ teamsData[focusPeople].name }}
        </p>
        <p class="title">
          {{
            teamsData[focusPeople][language === 0 ? "jobLevel" : "jobLevelEng"]
          }}
        </p>

        <div class="subTitleBox" v-if="focusPeople === 0 || focusPeople === 3">
          <p class="subTitle">
            University of Toronto. Bachelor of Art in Anthropology.
          </p>
          <p class="subTitle">
            AECC University College Parkwood Campus. Master of Commerce.
          </p>
          <p class="subTitle">
            {{
              language === 0
                ? "瑞士商SoftwareOne 副總經理"
                : "Former Deputy General Manager at SoftwareOne, Switzerland."
            }}
          </p>
        </div>
        <div
          class="subTitleBox"
          v-else-if="focusPeople === 1 || focusPeople === 4"
        >
          <p class="subTitle">
            University of Toronto. Bachelor of Art in Economics
          </p>
          <p class="subTitle">
            {{
              language === 0
                ? "曾任全球500企業財務長"
                : "Former CFO of a Fortune 500 company"
            }}
          </p>
        </div>
        <div
          class="subTitleBox"
          v-else-if="focusPeople === 2 || focusPeople === 5"
        >
          <p class="subTitle">
            {{
              language === 0
                ? "現任惠家智醫、依德科技董事長"
                : "Current chairman of HJ.com  and Yide Technology"
            }}
          </p>
          <p class="subTitle">
            {{
              language === 0
                ? "國立中央大學企業管理研究所"
                : "Graduated from Institute of Business Administration at National Central University."
            }}
          </p>
          <p class="subTitle">
            {{
              language === 0
                ? "曾任研華科技 IVS及iSIoT Division 資深協理"
                : "Served as the Senior Assistant Manager of the IVS and iSIoT Division at Advantech Technology."
            }}
          </p>
        </div>
      </div>
      <div class="contentBox">
        <p class="content" v-if="focusPeople === 0 || focusPeople === 3">
          <template v-if="language === 0">
            曾於外商Software擔任三年副總經理，引領公司營業額成長70倍，蟬連兩年亞太區業績成長第一名，現擔任云說集團旗下八家公司經營管理人，五年來成功引導集團指數成長，領導集團公司跨足工程界、資訊界、教育界、醫療界，為一名跨領域精英，憑藉獨到商業眼光，迅速洞察市場變化，為各公司制定靈活且具有前瞻性的發展策略，使集團在競爭中保持領先地位，並透過不同領域的專業知識在集團內部跨公司相互交融，創造出獨特的商業模式，不僅促使旗下公司在各自領域中脫穎而出，並迅速擴張人脈，帶動更廣泛的產業變革，帶領依和開發國內、國外銷售通路，引領全球醫療市場的未來。
          </template>
          <template v-else>
            Served as Deputy General Manager at a foreign software company,
            leading the company to a 70-fold increase in turnover over three
            years, consistently achieving the highest growth in the Asia-Pacific
            region for two consecutive years. Currently, he manages the
            operations of eight companies under the cyber-Cloud Co.,Ltd. Over
            the past five years, he has successfully led the group's index
            growth, steering the company's ventures into the fields of
            engineering, information technology, education, and healthcare,
            establishing himself as a cross-disciplinary expert. With his unique
            business acumen and rapid insight into market changes, he has
            devised flexible and forward-looking development strategies for the
            companies, allowing the group to maintain a leading position in the
            competitive landscape. By blending expertise from different fields
            within the group, he has created unique business models that not
            only enable each company to stand out in their respective sectors
            but also rapidly expand their networks, driving broader industry
            transformation. Leading eHo in developing domestic and international
            sales channels, pioneering the future of the global medical market.
          </template>
        </p>
        <p class="content" v-if="focusPeople === 1 || focusPeople === 4">
          <template v-if="language === 0">
            擔任業務範圍遍及馬來西亞、新加坡、日本等醫療設備領域深耕多年，擁有豐富的實戰經驗，同時熟悉各國市場通路法規和現況，透過國際視野和開放的思維風格深入分析各國醫療設備市場的需求，並提出具有前瞻性的產品研發建議，提供更符合國際標準和需求的醫療設備解決方案，將台灣醫療設備拓展至海外市場。
          </template>
          <template v-else>
            As the chairman of Yide Technology, he has successfully led the
            company to gain recognition in the insurance industry for remote
            policy application, securing two leading industry patents in
            imaging. Yide shifted its focus from being an information product
            agent to pioneering in innovative application development. The
            integration of remote video medical consultation and referral
            management platforms with the HIS-Plus system has been adopted by
            numerous medical institutions nationwide. With many years of
            practical experience in imaging and IoT, and guiding eHo to elevate
            medical services and products to new heights in the AIoT era,
            creating boundless possibilities in healthcare. His leadership aims
            to enhance the quality of medical services through technology,
            making healthcare more humane.
          </template>
        </p>
        <p class="content" v-if="focusPeople === 2 || focusPeople === 5">
          <template v-if="language === 0">
            擔任依德科技董事長，成功引領公司獲得保險業遠距投保應用肯定，並具備2項領先業界影像專利，依德從資訊產品代理，轉向創新應用開發，遠距視訊診療及轉診管理平台結合HIS-Plus系統，獲得國內多家醫療院所導入，多年在影像及IoT實戰經驗，並帶領依和將醫療服務與產品推向Aiot世代的新巔峰，創造醫療的無限可能性，並透過科技提升醫療服務品質，讓醫療更人性化。
          </template>
          <template v-else>
            Allen Zhan has extensive experience in the medical equipment
            industry, with a deep focus on markets in Malaysia, Singapore,
            Japan, and beyond. With years of hands-on experience and a thorough
            understanding of regulatory frameworks and market conditions in
            various countries, he brings a global perspective and an open-minded
            approach to analyzing the needs of different medical equipment
            markets. Allen is skilled at providing forward-looking product
            development recommendations, ensuring that the solutions meet
            international standards and demands. His expertise plays a crucial
            role in expanding Taiwan's medical equipment reach into overseas
            markets.
          </template>
        </p>
      </div>
    </div>
  </div>
</template>

<style lang="scss" src="@/assets/scss/views/teams.scss" scoped></style>
