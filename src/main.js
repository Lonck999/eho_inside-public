import { createApp } from 'vue'
import App from './App.vue'
import router from "./router";
import Vue3Lottie from "vue3-lottie";
import axios from "axios";

const app = createApp(App);

app.use(router).use(Vue3Lottie);

app.mount('#app');

axios
  .get(
    `${import.meta.url.split("/")[0]}//${
      import.meta.url.split("/")[2]
    }/urlConfig.json`
  )
  .then((res) => {
    if(import.meta.url.split("/")[2] === "localhost:5173"){
      sessionStorage.setItem("baseUrl", `http://api.example.com${res.data.fileUrl}`);
    }else{
      sessionStorage.setItem("baseUrl", `${import.meta.url.split("/")[0]}//${import.meta.url.split("/")[2]}${res.data.fileUrl}`);
    }

    sessionStorage.setItem("apiUrl", res.data.apiUrl);
  });
