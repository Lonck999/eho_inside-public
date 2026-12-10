<script setup>
import { onMounted, ref } from "vue";

import { Vue3Lottie } from "vue3-lottie";
import axios from "axios";

import sendJSON from "@/assets/animation/video/send.json";

import LightBox from "@/components/LightBox.vue";
import MobileTerms from "@/components/MobileTerms.vue";

defineProps({
  language: {
    type: Number,
    default: 0,
  },
});

const isSmallPage = ref(false);
const lightBoxSwitch = ref(false);
const formCheck = ref([false, false, false]);
const submitSituation = ref(0); // 0: 表單; 1: 讀取中動畫; 2: 讀取完成動畫; 3: 條款頁面;
const apiData = ref({
  MemberName: "",
  MemberEmail: "",
  UrlFrom: "",
});
const termScrollData = ref({
  scrollHeight: 1,
  scrollNow: 0,
  scrollResult: null,
  isComplete: false,
});
const hasCookie = ref(false);

onMounted(async () => {
  if (document.cookie) {
    hasCookie.value = true;
  }

  if (window.innerWidth <= 1024) {
    isSmallPage.value = true;
  }
});

const submitEvent = async () => {
  const isEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  formCheck.value[1] = !isEmail(apiData.value.MemberEmail);

  if (formCheck.value[1]) return;

  const p1 = sessionStorage.getItem("apiUrl");
  const p2 = "/HjWebApi/api/Mails/Eho?";
  const p3 = `MemberName=${apiData.value.MemberName}`;
  const p4 = `&MemberEmail=${apiData.value.MemberEmail}`;
  const urlPath = p1 + p2 + p3 + p4;
  submitSituation.value = 1;

  try {
    const res = await axios.get(urlPath);
    submitSituation.value = 2;
  } catch (error) {
    console.log(error);
  }
};

const termScrollEvent = (e) => {
  if (termScrollData.value.isComplete) return;
  termScrollData.value.scrollHeight = e.target.scrollHeight;
  termScrollData.value.scrollNow = e.target.scrollTop + e.target.offsetHeight;
  termScrollData.value.scrollResult =
    e.target.scrollHeight - e.target.offsetHeight - e.target.scrollTop;

  if (termScrollData.value.scrollResult <= 0)
    termScrollData.value.isComplete = true;
};

const lottieComplete = () => {
  lightBoxSwitch.value = false;
  submitSituation.value = 2;

  document.cookie = "SighIn:true; max-age=259200";
  hasCookie.value = true;
  window.open(
    "https://www.youtube.com/playlist?list=PLa03ZDloQ6-fptieDmpviEJbhlqHk_cw5",
    "_blank"
  );
};

const mobileTermsClose = (e) => {
  if (e === 1) {
    formCheck.value[2] = true;
  }

  submitSituation.value = 0;
};
</script>

<template>
  <div class="videoPage">
    <img
      src="@/assets/videos/index/06_in_M_gif.gif"
      alt=""
      class="videoBg"
      v-if="isSmallPage"
    />
    <video autoplay loop muted class="videoBg" v-else>
      <source src="@/assets/videos/index/06_in.webm" type="video/webm" />
    </video>
    <LightBox :lightBoxSwitch="lightBoxSwitch">
      <template #content>
        <template v-if="submitSituation === 1 || submitSituation === 2">
          <div class="sendBox" v-if="submitSituation === 1">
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

            <p>Loading</p>
          </div>
          <div class="sendBox" v-if="submitSituation === 2">
            <div class="animationBox">
              <Vue3Lottie
                :animationData="sendJSON"
                :height="'100%'"
                :width="'100%'"
                :loop="false"
                @onComplete="lottieComplete"
              />
            </div>

            <p>{{ language === 0 ? "訂閱成功" : "Subscription Successful" }}</p>
          </div>
        </template>
        <template v-else-if="submitSituation === 3">
          <MobileTerms :title="language === 0 ? '個人權益條款' : 'Personal Terms and Conditions'" :language="language" @closeEvent="mobileTermsClose">
            <template #termContent>
              <p v-if="language === 1">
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
              </p>
              <p v-else>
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
              </p>
            </template>
          </MobileTerms>
        </template>
        <template v-else>
          <div class="signInBox">
            <div class="imgBox">
              <img src="@/assets/images/video/signIn_bg.jpg" alt="" />
            </div>
            <a href="javascript:;" class="close" @click="lightBoxSwitch = false"
              ><img src="@/assets/images/icon/cross_lb.svg" alt=""
            /></a>

            <div class="signInMain">
              <p class="signTitle">{{ language === 0 ? "訂閱我們免費觀看影片" : "Subscribe to us for free to watch videos" }}</p>

              <form class="signForm">
                <label class="textBox" :class="{ errorType: formCheck[0] }">
                  <div class="textMain">
                    <img src="@/assets/images/icon/account.svg" alt="" />
                    <input
                      type="text"
                      :placeholder="language === 0 ? '姓名' : 'Name'"
                      v-model="apiData.MemberName"
                    />
                  </div>
                  <p class="remind">{{ language === 0 ? "填寫內容錯誤，請重新填寫" : "The content entered is incorrect." }}</p>
                </label>
                <label class="textBox" :class="{ errorType: formCheck[1] }">
                  <div class="textMain">
                    <img src="@/assets/images/icon/ic_mail.svg" alt="" />
                    <input
                      type="text"
                      :placeholder="language === 0 ? '電子郵件' : 'Email'"
                      v-model="apiData.MemberEmail"
                    />
                  </div>
                  <p class="remind">{{ language === 0 ? "填寫內容錯誤，請重新填寫" : "The content entered is incorrect." }}</p>
                </label>
              </form>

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

              <form class="signForm">
                <label
                  class="checkBox"
                  :class="{
                    disabled: !termScrollData.isComplete && !isSmallPage,
                  }"
                  @click="isSmallPage ? (submitSituation = 3) : null"
                >
                  <input
                    type="checkbox"
                    v-model="formCheck[2]"
                    :disabled="isSmallPage"
                  />
                  <b></b>
                  {{ language === 0 ? "我同意上述個人權益條款" : "I agree to the above personal rights terms" }}
                </label>
              </form>

              <div class="btnBox">
                <a
                  href="javascript:;"
                  class="btn"
                  :class="{
                    disabled:
                      apiData.MemberName === '' ||
                      apiData.MemberEmail === '' ||
                      !formCheck[2],
                  }"
                  @click="submitEvent"
                  >{{ language === 0 ? "送出" : "Submit" }}</a
                >
              </div>
            </div>
          </div>
        </template>
      </template>
    </LightBox>

    <div class="moreBox">
      <p>VIDEO</p>
      <template v-if="language === 0">
        <span><img src="@/assets/images/icon/video.svg" alt="" />影音專區</span>
      </template>

      <div class="btnBox">
        <template v-if="hasCookie">
          <a
            class="btn large"
            href="https://www.youtube.com/playlist?list=PLa03ZDloQ6-fptieDmpviEJbhlqHk_cw5"
            target="_blank"
          >
          {{ language === 0 ? "觀看更多影片" : "Read more" }}
          </a>
        </template>
        <template v-else>
          <a
            class="btn large"
            href="javascript:;"
            @click="lightBoxSwitch = true"
          >
          {{ language === 0 ? "觀看更多影片" : "Read more" }}
          </a>
        </template>
      </div>
    </div>
  </div>
</template>

<style lang="scss" src="@/assets/scss/views/video.scss" scoped></style>
