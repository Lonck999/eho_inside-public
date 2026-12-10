<script setup>
import EhoRing from "@/components/EhoRing.vue";
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Loader } from "@googlemaps/js-api-loader";

defineProps({
  language: {
    type: Number,
    default: 0,
  }
})

const route = useRoute();
const router = useRouter();
const useModel = ref(true);
const mapRef = ref(null);

const copyText = (event) => {
  const text = event.currentTarget.querySelector("p").textContent;
  navigator.clipboard.writeText(text).then().catch();
};

const setGoogleMap = () => {
  let myKey;
  if (import.meta.url.split('/')[2].includes('www.ehosmartech.com')) {
    myKey = "AIzaREDACTED"; //prod key
  } else {
    myKey = "AIzaREDACTED"; //dev key
  }

  if (mapRef.value) {
    const loader = new Loader({
      apiKey: myKey
    });

    loader.load().then(async () => {
      let map;
      const position = { lat: 25.03066485269559, lng: 121.54928619388878 };

      // 初始化地圖
      const { Map } = await google.maps.importLibrary("maps");
      map = new Map(mapRef.value, {
        center: position,
        zoom: 15,
        mapId: "DEMO_MAP_ID",
      });

      // 初始化標記
      const { AdvancedMarkerElement } = await google.maps.importLibrary(
        "marker"
      );
      const marker = new AdvancedMarkerElement({
        map: map,
        position: position,
        title: "臺北市大安區敦化南路二段65號3樓",
      });
    });
  }
};

onMounted(async () => {
  setGoogleMap();
});
</script>

<template>
  <div class="contactPage">
    <div class="background_model" v-if="useModel">
      <EhoRing />
    </div>
    <!-- <div class="videoBg" v-if="!useModel">
      <video autoplay loop muted>
        <source src="@/assets/videos/TEST.mp4" type="video/mp4" />
      </video>
    </div> -->
    <div class="container">
      <div class="textArea">
        <div class="titleBox">
          <div class="title">Contact</div>
          <div class="subTitle">聯絡我們</div>
        </div>
        <div class="contactInfo">
          <div class="info" @click="copyText">
            <img src="@/assets/images/icon/ic_phone.svg" alt="phone" />
            <p>02-77248883</p>
          </div>
          <div class="info">
            <img src="@/assets/images/icon/ic_mail.svg" alt="mail" />
            <p>
              <a href="mailto:user@example.com"
                >user@example.com</a
              >
            </p>
            <!-- <p>user@example.com</p> -->
          </div>
          <div class="info" @click="copyText">
            <img src="@/assets/images/icon/ic_location2.svg" alt="address" />
            <p>{{ language === 0 ? "臺北市大安區敦化南路二段65號3樓" : "3F., No. 65, Sec. 2, Dunhua S. Rd., Da’an Dist., Taipei City 106, Taiwan" }}</p>
          </div>
        </div>
      </div>
      <div class="map">
        <div ref="mapRef" style="width: 100%; height: 100%"></div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" src="@/assets/scss/views/contact.scss"></style>
