<template>
  <div class="distributorRecruitmentPage">
    <LightBox :lightBoxSwitch="lightBoxSwitch" class="sign">
      <template #content>
        <template v-if="lightBoxType === 0">
          <div class="signInBox">
            <a href="javascript:;" class="close" @click="lightBoxSwitch = false"
              ><img src="@/assets/images/icon/cross_lb.svg" alt=""
            /></a>

            <div class="signInMain">
              <p class="signTitle">{{ language === 0 ? "成為經銷商" : "Become a Distributor" }}</p>
              <p class="signText">
                <template v-if="language === 1">
                  Fill out the dealer information form below, and our sales team will contact you as soon as possible to provide a detailed cooperation plan.
                </template>
                <template v-else>
                  填寫下面的經銷商資料表單，我們的業務團隊將儘快與您聯繫， <br />
                  並提供詳細的合作計劃。
                </template>
              </p>

              <form class="signForm">
                <label
                  class="textBox"
                  :class="{ errorType: formCheck[0] !== 0 }"
                >
                  <p class="labelTitle required">{{ language === 0 ? "姓名" : "Name" }}</p>

                  <div class="textMain">
                    <input
                      type="text"
                      :placeholder="language === 0 ? '輸入您的姓名' : 'Enter your name'"
                      v-model.trim="apiData.MemberName"
                    />
                  </div>
                  <p class="remind">{{ language === 0 ? "請輸入您的名字" : "Please enter your name" }}</p>
                </label>
                <label
                  class="textBox"
                  :class="{ errorType: formCheck[1] !== 0 }"
                >
                  <p class="labelTitle required">{{ language === 0 ? "電話號碼" : "Phone Number" }}</p>

                  <div class="textMain">
                    <input
                      type="text"
                      :placeholder="language === 0 ? '輸入您的電話號碼' : 'Enter your phone number'"
                      v-model.trim="apiData.MemberPhone"
                    />
                  </div>
                  <p class="remind">{{ language === 0 ? "電話號碼格式錯誤" : "Invalid phone number format" }}</p>
                </label>
                <label
                  class="textBox"
                  :class="{ errorType: formCheck[2] !== 0 }"
                >
                  <p class="labelTitle required">{{ language === 0 ? "Email" : "Email" }}</p>

                  <div class="textMain">
                    <input
                      type="mail"
                      :placeholder="language === 0 ? '輸入您的電子信箱' : 'Enter your email'"
                      v-model.trim="apiData.MemberEmail"
                    />
                  </div>
                  <p class="remind">{{ language === 0 ? "電子信箱格式錯誤" : "Invalid email format" }}</p>
                </label>
                <label class="textBox">
                  <p class="labelTitle">{{ language === 0 ? "公司名稱" : "Company Name" }}</p>

                  <div class="textMain">
                    <input
                      type="text"
                      :placeholder="language === 0 ? '輸入公司名稱' : 'Enter your company name'"
                      v-model.trim="apiData.MemberCompany"
                    />
                  </div>
                </label>
                <label class="textBox">
                  <p class="labelTitle">{{ language === 0 ? "統一編號" : "Unified Number" }}</p>

                  <div class="textMain">
                    <input
                      type="text"
                      :placeholder="language === 0 ? '輸入公司統一編號' : 'Enter your company unified number'"
                      v-model.trim="apiData.MemberCompanyIdentity"
                    />
                  </div>
                </label>
              </form>

              <div class="termsArea">
                <div class="termBox" v-if="!isSmallPage">
                  <p class="termContent" @scroll="termScrollEvent">
                    <template v-if="language === 1">
                      Notification of Personal Data Collection and Consent Form
                      <br />
                      <br />
                      In compliance with the Personal Data Protection Act and our company’s personal data management regulations, we hereby inform you of the following matters before collecting your personal data. By selecting "I Agree", you confirm that you have read, understood, and accepted all the terms of this consent form.
                      <br />
                      <br />
                      1. Purpose and Categories of Data Collection
                      <br />
                      To provide event notifications, send information related to our company or industry events, and manage internal operations, we need to collect the following categories of personal data: your name, phone number, email address, or other information that can directly or indirectly identify you.
                      <br />
                      <br />
                      2. Duration, Region, Recipients, and Methods of Data Usage
                      <br />
                      Your personal data will be used only within the Republic of China (Taiwan), unless related to international business or events. The data will be processed within the necessary and reasonable scope for the stated purposes and will cease to be used once these purposes are no longer applicable.
                      <br />
                      <br />
                      3. Your Rights Regarding Personal Data
                      <br />
                      According to Article 3 of the Personal Data Protection Act, you have the right to inquire, review, obtain copies, request corrections, stop collection/processing/usage, or request deletion of your personal data.
                      <br />
                      <br />
                      4. Consequences of Not Providing Personal Data
                      <br />
                      If you choose not to provide or provide incorrect personal data, or request to stop collection/processing/usage/deletion of your personal data or unsubscribe from service notifications, our company may not be able to offer you the related services.
                      <br />
                      <br />
                      5. Unsubscribing from Notifications and Related Information
                      <br />
                      You may stop receiving notifications by clicking the unsubscribe link provided in the messages. You can also contact our company during business hours at (+886) 2-77032556.
                      <br />
                      <br />
                      <br />
                      Consent to Provide Personal Data
                      <br />
                      <br />
                      1.I have read and understood the above notification and hereby grant my consent by selecting "I Agree", authorizing the company to collect, process, and use my personal data within the necessary and reasonable scope for the stated purposes.
                      <br />
                      <br />
                      2.I understand that this consent form complies with the Personal Data Protection Act and related regulations, and I provide it for the company’s retention and future verification.
                    </template>
                    <template v-else>
                      蒐集個人資料告知事項暨個人資料提供同意書 :
                      <br />
                      因應個人資料保護法及本公司個人資料管理規定，本公司在向您蒐集個人資料之前，依法向您告知下列事項，當您勾選「我同意」，表示您已閱讀、瞭解並同意接受本同意書之所有內容：
                      <br />
                      <br />
                      一、蒐集目的及類別
                      <br />
                      為提供活動各項通知服務、寄送本公司或產業相關活動訊息及本公司管理使用之蒐集目的，而須獲取您下列個人資料類別：姓名、電話、E-mail
                      或其他得以直接或間接識別您個人之資料。
                      <br />
                      <br />
                      二、個人資料利用之期間、地區、對象及方式 <br />
                      您的個人資料，除涉及國際業務或活動外，僅供本公司於中華民國領域，於上述蒐集目的之必要合理範圍內加以利用至前述蒐集目的消失時為止。
                      <br />
                      <br />
                      三、當事人權利行使
                      <br />
                      依據個人資料保護法第3條規定，您可向本公司請求查詢或閱覽、製給複製本、補充或更正、停止蒐集/處理/利用或刪除您的個人資料。
                      <br />
                      <br />
                      四、不提供個人資料之權益影響
                      <br />
                      如您不提供或未提供正確之個人資料，或要求停止蒐集/處理/利用/刪除個人資料、服務訊息的取消訂閱，本公司將無法為您提供蒐集目的之相關服務。
                      <br />
                      <br />
                      五、各項通知服務、相關訊息之停止寄送，可透過訊息內容提供之取消訂閱連結通知。您可於上班時間聯繫本公司（電話02-77032556）。
                      <br />
                      個人資料同意提供：
                      <br />
                      一、本人確已閱讀並瞭解上述告知事項，並勾選「我同意」授權貴公司於所列目的之必要合理範圍內，蒐集、處理及利用本人之個人資料。
                      <br />
                      二、本人瞭解此同意書符合個人資料保護法及相關法規之要求，並提供予貴公司留存及日後查證使用。
                    </template>
                  </p>
                </div>

                <label
                  class="checkBox"
                  :class="{
                    disabled: !termScrollData.isComplete && !isSmallPage,
                  }"
                  @click="isSmallPage ? (lightBoxType = 3) : null"
                >
                  <input
                    type="checkbox"
                    v-model="termScrollData.check"
                    :disabled="isSmallPage"
                  />
                  <b></b>
                  {{ language === 0 ? "我同意上述個人權益條款" : "Agree to Terms" }}
                </label>
              </div>

              <div class="btnBox">
                <a
                  href="javascript:;"
                  class="btn medium"
                  :class="{
                    disabled: formJudge(false) || !termScrollData.check,
                  }"
                  @click="submitEvent()"
                  >{{ language === 0 ? "送出" : "Submit" }}</a
                >
              </div>
            </div>
          </div>
        </template>

        <template v-if="lightBoxType === 1">
          <div class="sendBox">
            <div class="animationBox loading">
              <svg
                version="1.1"
                id="loader-1"
                xmlns="http://www.w3.org/2000/svg"
                xmlns:xlink="http://www.w3.org/1999/xlink"
                x="0px"
                y="0px"
                width="40px"
                height="40px"
                viewBox="0 0 50 50"
                style="enable-background: new 0 0 50 50"
                xml:space="preserve"
              >
                <path
                  fill="#000"
                  d="M43.935,25.145c0-10.318-8.364-18.683-18.683-18.683c-10.318,0-18.683,8.365-18.683,18.683h4.068c0-8.071,6.543-14.615,14.615-14.615c8.072,0,14.615,6.543,14.615,14.615H43.935z"
                >
                  <animateTransform
                    attributeType="xml"
                    attributeName="transform"
                    type="rotate"
                    from="0 25 25"
                    to="360 25 25"
                    dur="0.6s"
                    repeatCount="indefinite"
                  />
                </path>
              </svg>
            </div>
          </div>
        </template>

        <template v-if="lightBoxType === 2">
          <div class="sendBox">
            <div class="animationBox">
              <Vue3Lottie
                :animationData="sendJSON"
                :height="'100%'"
                :width="'100%'"
                :loop="false"
                @onComplete="lottieComplete"
              />
            </div>

            <p>{{ language === 0 ? "表單已送出" : "Form submitted" }}</p>
          </div>
        </template>

        <template v-if="lightBoxType === 3">
          <MobileTerms title="個人權益條款" @closeEvent="mobileTermsClose">
            <template #termContent>
              <p>
                <template v-if="language === 1">
                  Notification of Personal Data Collection and Consent Form
                  <br />
                  <br />
                  In compliance with the Personal Data Protection Act and our company’s personal data management regulations, we hereby inform you of the following matters before collecting your personal data. By selecting "I Agree", you confirm that you have read, understood, and accepted all the terms of this consent form.
                  <br />
                  <br />
                  1. Purpose and Categories of Data Collection
                  <br />
                  To provide event notifications, send information related to our company or industry events, and manage internal operations, we need to collect the following categories of personal data: your name, phone number, email address, or other information that can directly or indirectly identify you.
                  <br />
                  <br />
                  2. Duration, Region, Recipients, and Methods of Data Usage
                  <br />
                  Your personal data will be used only within the Republic of China (Taiwan), unless related to international business or events. The data will be processed within the necessary and reasonable scope for the stated purposes and will cease to be used once these purposes are no longer applicable.
                  <br />
                  <br />
                  3. Your Rights Regarding Personal Data
                  <br />
                  According to Article 3 of the Personal Data Protection Act, you have the right to inquire, review, obtain copies, request corrections, stop collection/processing/usage, or request deletion of your personal data.
                  <br />
                  <br />
                  4. Consequences of Not Providing Personal Data
                  <br />
                  If you choose not to provide or provide incorrect personal data, or request to stop collection/processing/usage/deletion of your personal data or unsubscribe from service notifications, our company may not be able to offer you the related services.
                  <br />
                  <br />
                  5. Unsubscribing from Notifications and Related Information
                  <br />
                  You may stop receiving notifications by clicking the unsubscribe link provided in the messages. You can also contact our company during business hours at (+886) 2-77032556.
                  <br />
                  <br />
                  <br />
                  Consent to Provide Personal Data
                  <br />
                  <br />
                  1.I have read and understood the above notification and hereby grant my consent by selecting "I Agree", authorizing the company to collect, process, and use my personal data within the necessary and reasonable scope for the stated purposes.
                  <br />
                  <br />
                  2.I understand that this consent form complies with the Personal Data Protection Act and related regulations, and I provide it for the company’s retention and future verification.
                </template>
                <template v-else>
                  蒐集個人資料告知事項暨個人資料提供同意書 :
                  <br />
                  因應個人資料保護法及本公司個人資料管理規定，本公司在向您蒐集個人資料之前，依法向您告知下列事項，當您勾選「我同意」，表示您已閱讀、瞭解並同意接受本同意書之所有內容：
                  <br />
                  <br />
                  一、蒐集目的及類別
                  <br />
                  為提供活動各項通知服務、寄送本公司或產業相關活動訊息及本公司管理使用之蒐集目的，而須獲取您下列個人資料類別：姓名、電話、E-mail
                  或其他得以直接或間接識別您個人之資料。
                  <br />
                  <br />
                  二、個人資料利用之期間、地區、對象及方式 <br />
                  您的個人資料，除涉及國際業務或活動外，僅供本公司於中華民國領域，於上述蒐集目的之必要合理範圍內加以利用至前述蒐集目的消失時為止。
                  <br />
                  <br />
                  三、當事人權利行使
                  <br />
                  依據個人資料保護法第3條規定，您可向本公司請求查詢或閱覽、製給複製本、補充或更正、停止蒐集/處理/利用或刪除您的個人資料。
                  <br />
                  <br />
                  四、不提供個人資料之權益影響
                  <br />
                  如您不提供或未提供正確之個人資料，或要求停止蒐集/處理/利用/刪除個人資料、服務訊息的取消訂閱，本公司將無法為您提供蒐集目的之相關服務。
                  <br />
                  <br />
                  五、各項通知服務、相關訊息之停止寄送，可透過訊息內容提供之取消訂閱連結通知。您可於上班時間聯繫本公司（電話02-77032556）。
                  <br />
                  個人資料同意提供：
                  <br />
                  一、本人確已閱讀並瞭解上述告知事項，並勾選「我同意」授權貴公司於所列目的之必要合理範圍內，蒐集、處理及利用本人之個人資料。
                  <br />
                  二、本人瞭解此同意書符合個人資料保護法及相關法規之要求，並提供予貴公司留存及日後查證使用。
                </template>
              </p>
            </template>
          </MobileTerms>
        </template>
      </template>
    </LightBox>

    <div class="videoBg">
      <div class="background_model" v-if="useModel">
        <EhoRing />
      </div>
      <!-- <video autoplay loop muted v-else>
        <source src="@/assets/videos/TEST.mp4" type="video/mp4" />
      </video> -->
    </div>

    <div class="container">
      <div class="titleBox">
        <p class="title">Join Us</p>
        <p class="subtitle">{{ language === 0 ? "經銷商招募" : "Distributor Recruitment" }}</p>
        <p class="text">
          {{ language === 0 ? "親愛的潛在經銷商您好，我們誠摯地邀請您加入我們的經銷商團隊，成為我們成功的一部分。" : "Dear Potential Distributors,We sincerely invite you to join our distributor team and become a part of our success." }}
        </p>
        <p class="text">{{ language === 0 ? "作為我們的經銷商，您將享受到以下諸多優勢：" : "Benefits of Becoming Our Distributor:" }}</p>
      </div>

      <ul class="accordionBox">
        <li :class="{ focus: liToggle[0] }">
          <div class="trigger" @click="liToggle[0] = !liToggle[0]">
            {{ language === 0 ? "公平公開的經銷商管理系統" : "Fair and Transparent Distributor Management System" }}
          </div>
          <div class="content">
            <p>
              <template v-if="language === 1">
                We have a transparent and fair management system to ensure that every distributor competes and grows under equal conditions. Our goal is to create a mutually beneficial and trustworthy partnership, allowing you to focus on sales and business growth.
                (Distributor Management System：<a
                  href="https://api.example.com/CRM/#/CyberCloud/5/Login"
                  target="_blank"
                  >https://api.example.com/CRM/#/CyberCloud/5/Login</a
                >)
              </template>
              <template v-else>
                我們擁有一套透明且公正的管理系統，確保每位經銷商都能在平等的條件下競爭與發展。我們致力於打造一個互信互利的合作環境，讓您專注於銷售與成長。
                (經銷商管理系統：<a
                  href="https://api.example.com/CRM/#/CyberCloud/5/Login"
                  target="_blank"
                  >https://api.example.com/CRM/#/CyberCloud/5/Login</a
                >)
              </template>
            </p>
          </div>
        </li>
        <li :class="{ focus: liToggle[1] }">
          <div class="trigger" @click="liToggle[1] = !liToggle[1]">
            {{ language === 0 ? "完整的教育訓練" : "Comprehensive Training Programs" }}
          </div>
          <div class="content">
            <p>
              <template v-if="language === 1">
                We offer extensive training programs covering product knowledge, marketing strategies, and customer service skills. Whether you are new to the business or an experienced distributor, our training will help you quickly enhance your capabilities and performance.
              </template>
              <template v-else>
                我們提供全面的培訓計劃，包括產品知識、市場營銷技巧及客戶服務等各個方面。無論您是新手還是有經驗的經銷商，都能通過我們的培訓快速提升自己的能力與業績。
              </template>
            </p>
          </div>
        </li>
        <li :class="{ focus: liToggle[2] }">
          <div class="trigger" @click="liToggle[2] = !liToggle[2]">
            {{ language === 0 ? "豐富的文宣製品" : "Diverse Promotional Materials" }}
          </div>
          <div class="content">
            <p>
              <template v-if="language === 1">
                We provide a wide range of marketing materials to help you effectively showcase our products and services to customers. These materials include detailed product introductions, sales strategies, market analysis, and 4D product animation videos to give you a competitive edge in promotions.
              </template>
              <template v-else>
                我們為經銷商準備了多樣的宣傳材料，幫助您更有效地向客戶展示產品和服務。我們的文宣製品包含了詳細的產品介紹、銷售策略及市場分析，並製作
                4D 產品介紹動畫，確保您在推廣過程中如虎添翼。
              </template>
            </p>
          </div>
        </li>
        <li :class="{ focus: liToggle[3] }">
          <div class="trigger" @click="liToggle[3] = !liToggle[3]">
            {{ language === 0 ? "公司不直售，全部由經銷商銷售" : "Company Does Not Engage in Direct Sales – 100% Distributor-Based Sales Model" }}
          </div>
          <div class="content">
            <p>
              <template v-if="language === 1">
                Our sales model is entirely distributor-driven, ensuring that your sales channels are free from direct competition with the company. We value our distributors as our most important partners and are committed to supporting your success in the market.
              </template>
              <template v-else>
                我們的銷售模式完全依賴經銷商，保障您的銷售渠道不受公司直售的競爭干擾。我們相信經銷商是我們最重要的合作夥伴，並致力於支持您在市場中的成功。
              </template>
            </p>
          </div>
        </li>
      </ul>

      <div class="caseBox">
        <div class="case">
          <div class="imgHolder">
            <img class="c01" src="@/assets/images/distributor/case01.png" />
          </div>
          <p>{{ language === 0 ? "完整名單功能" : "Complete Distributor List" }}</p>
        </div>
        <div class="case">
          <div class="imgHolder">
            <img class="c02" src="@/assets/images/distributor/case02.png" />
          </div>
          <p>{{ language === 0 ? "目標百分比" : "Target Percentage Tracking" }}</p>
        </div>
        <div class="case">
          <div class="imgHolder">
            <img class="c03" src="@/assets/images/distributor/case03.png" />
          </div>
          <p>{{ language === 0 ? "資料下載" : "Data Download" }}</p>
        </div>
      </div>

      <div class="btnBox">
        <a
          href="javascript:;"
          class="btn large people_edit icon-after fn"
          @click="lightBoxSwitch = true"
          >{{ language === 0 ? "我要成為經銷商" : "I Want to Become a Distributor" }}</a
        >
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

import { Vue3Lottie } from "vue3-lottie";
import axios from "axios";

import EhoRing from "@/components/EhoRing.vue";
import LightBox from "@/components/LightBox.vue";
import MobileTerms from "@/components/MobileTerms.vue";

import sendJSON from "@/assets/animation/distributorRecruitment/send.json";

defineProps({
  language: {
    type: Number,
    default: 0,
  }
})

const liToggle = ref([false, false, false, false]);
const useModel = ref(true);
const lightBoxSwitch = ref(false);
const lightBoxType = ref(0);
const apiData = ref({
  MemberName: "",
  MemberPhone: "",
  MemberEmail: "",
  MemberCompany: "",
  FromType: "EHOCRM",
  MemberCompanyIdentity: "",
  UrlFrom: "",
});
const formCheck = ref([0, 0, 0]);
const termScrollData = ref({
  scrollHeight: 1,
  scrollNow: 0,
  scrollResult: null,
  isComplete: false,
  check: false,
});
const isSmallPage = ref(false);

const formJudge = (judgeMail) => {
  const filterItem = [
    "UrlFrom",
    "MemberCompany",
    "MemberCompanyIdentity",
    "FromType",
  ];
  const judgeItem = Object.keys(apiData.value).filter(
    (item) => !filterItem.includes(item)
  );

  const res = judgeItem.filter((item, id) => {
    if (judgeMail) {
      formCheck.value[id] = apiData.value[item] === "" ? 1 : 0;

      if (item === "MemberEmail") {
        const isEmail = (email) => {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          return emailRegex.test(email);
        };

        formCheck.value[id] = isEmail(apiData.value[item]) ? 0 : 1;
      }

      if (item === "MemberPhone") {
        const isPhone = (phone) => {
          const phoneRegex =
            /(\d{2,3}-?|\(\d{2,3}\))\d{3,4}-?\d{4}|09\d{2}(\d{6}|-\d{3}-\d{3})/;
          return phoneRegex.test(phone);
        };

        formCheck.value[id] = isPhone(apiData.value[item]) ? 0 : 1;
      }

      return formCheck.value[id] === 1;
    } else {
      return apiData.value[item] === "";
    }
  });

  return res.length >= 1;
};

const submitEvent = async () => {
  const res = formJudge(true);
  if (!res) {
    lightBoxType.value = 1;

    const p1 = sessionStorage.getItem("apiUrl");
    const p2 = "/HjWebApi/api/Mails/SendMailChatEho?";
    const p3 = `MemberName=${apiData.value.MemberName}`;
    const p4 = `&MemberPhone=${apiData.value.MemberPhone}`;
    const p5 = `&MemberEmail=${apiData.value.MemberEmail}`;
    const p6 = `&MemberCompany=${apiData.value.MemberCompany}`;
    const p7 = `&FromType=${apiData.value.FromType}`;
    const p8 = `&MemberCompanyIdentity=${apiData.value.MemberCompanyIdentity}`;
    const p9 = `&UrlFrom=${apiData.value.UrlFrom}`;
    const urlPath = p1 + p2 + p3 + p4 + p5 + p6 + p7 + p8 + p9;

    try {
      const res = await axios.get(urlPath);
      lightBoxType.value = 2;
    } catch (error) {
      console.log(error);
    }
  }
};

const lottieComplete = () => {
  lightBoxSwitch.value = false;
  lightBoxType.value = 0;
  apiData.value = {
    MemberName: "",
    MemberPhone: "",
    MemberEmail: "",
    MemberCompany: "",
    FromType: "EHOCRM",
    MemberCompanyIdentity: "",
    UrlFrom: "",
  };
};

const termScrollEvent = (e) => {
  if (termScrollData.value.isComplete) return;
  termScrollData.value.scrollHeight = e.target.scrollHeight;
  termScrollData.value.scrollNow = e.target.scrollTop + e.target.offsetHeight;
  termScrollData.value.scrollResult =
    e.target.scrollHeight - e.target.offsetHeight - e.target.scrollTop;

  if (termScrollData.value.scrollResult <= 5)
    termScrollData.value.isComplete = true;
};

const mobileTermsClose = (e) => {
  if (e === 1) {
    termScrollData.value.check = true;
  }

  lightBoxType.value = 0;
};

onMounted(() => {
  if (window.innerWidth <= 1024) {
    isSmallPage.value = true;
  } else {
    isSmallPage.value = false;
  }
});
</script>

<style lang="scss" src="@/assets/scss/views/distributor.scss" scoped></style>
