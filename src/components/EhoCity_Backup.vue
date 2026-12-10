<script setup>
import * as THREE from "three";
import { onMounted, ref, onUnmounted } from "vue";
import { useRoute } from "vue-router";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { AnimationMixer } from "three";
import { EXRLoader } from "three/examples/jsm/loaders/EXRLoader.js";
import { PMREMGenerator } from "three";
import {
  CSS2DRenderer,
  CSS2DObject,
} from "three/addons/renderers/CSS2DRenderer.js";
import TWEEN from "tween.js";

onMounted(async () => {
  if (props?.isStopCreate) {
    return;
  }
  createScene();
  createCamera();
  createRenderer();
  initDragRotate(); // 初始化拖曳功能
  animate();

  window.addEventListener("resize", resizeEvent);
});

onUnmounted(() => {
  // 銷毀模型
  if (modelObject.groupModel) {
    modelObject.scene.remove(modelObject.groupModel);
    modelObject.groupModel.traverse((child) => {
      if (child.isMesh) {
        child.geometry.dispose();
        if (child.material.isMaterial) {
          cleanMaterial(child.material);
        } else {
          // 如果有多個材質
          for (const material of child.material) {
            cleanMaterial(material);
          }
        }
      }
    });
  }

  // 銷毀渲染器
  if (modelObject.renderer) {
    modelObject.renderer.dispose();
  }

  // 移除事件監聽器
  window.removeEventListener("resize", resizeEvent);
  window.removeEventListener("mousedown", onMouseDown);
  window.removeEventListener("mousemove", onMouseMove);
  window.removeEventListener("mouseup", onMouseUp);
});

const route = useRoute();

// 清理材質
function cleanMaterial(material) {
  material.dispose();
  // 如果有環境貼圖，清理它
  if (material.envMap) {
    material.envMap.dispose();
  }
}

const props = defineProps({
  isHide: {
    type: Boolean,
  },
  isStopCreate: {
    type: Boolean,
  },
  cardFocus: {
    type: Number,
    default: 1,
  },
  currentCard: {
    type: Number,
    default: 0,
  },
});

// ================== 公用參數 ==================
const modelObject = {}; // 為了方便整理Code，設置一個物件，直接將模型的相關設置都訂在裡面
const isDragging = ref(false); //滑鼠拖曳相關
const previousMousePosition = { x: 0, y: 0 }; ////滑鼠拖曳相關
const hideTags = ref({
  tag1: false,
  tag2: false,
  tag3: false,
  tag4: false,
  tag5: false,
  tag6: false,
});

const clock = new THREE.Clock();
let currentRotation = new THREE.Vector3(0, 0, 0);
const targetRotation = new THREE.Vector3(0, 0, 0);

const emit = defineEmits([
  "loadingEvent",
  "loadingProgress",
  "changeCurrentCard",
  "timeHandler",
  "cardFocusChange",
]);
const isLoading = ref(true);

const tagData = ref([
  {
    number: "01",
    text: "關於依和",
    path: "",
    position: [1.446, 0.5, -1.741],
  },
  {
    number: "02",
    text: "團隊介紹",
    path: "",
    position: [1.267, 1.3, 0.135],
  },
  {
    number: "03",
    text: "依和展示中心",
    path: "",
    position: [1.267, 0.7, 0.3],
  },
  {
    number: "04",
    text: "經銷商",
    path: "",
    position: [1.6, 0.3, 0.15],
  },
  {
    number: "05",
    text: "EECP大解密",
    path: "",
    position: [0.522, 0.7, 1.237],
  },
  {
    number: "06",
    text: "影音專區",
    path: "",
    position: [-1.851, 1.4, 0.064],
  },
]);

// ================== 載入外部資源相關事件 ==================
const loadingEXR = async () => {
  await modelObject.exrLoader.load(
    "/HDRs/hotel_rooftop_balcony_1k.exr",
    (texture) => {
      const pmremGenerator = new PMREMGenerator(modelObject.renderer);
      modelObject.envMap = pmremGenerator.fromEquirectangular(texture).texture;
      pmremGenerator.dispose();
      modelObject.scene.environment = modelObject.envMap;
    }
  );
};

const envMapIntensity = 1; // 調整環境貼圖強度的值

const loadingModel = (path, modelName) => {
  // ================== 讀取進度條 ==================
  // 若要關掉此功能，下面modelObject.loader的參數要刪掉
  const isFirstProgress = ref(true); // 新增狀態追蹤是否為第一次進度
  modelObject.manager.onStart = function (url, itemsLoaded, itemsTotal) {
    // console.log('開始載入');
    isLoading.value = true;
    emit("loadingEvent", isLoading.value);
  };
  modelObject.manager.onProgress = function (url, itemsLoaded, itemsTotal) {
    const percentComplete = (itemsLoaded / itemsTotal) * 100;
    const showPercent = parseFloat(percentComplete.toFixed(2));
    // console.log(`模型讀取進度: ${showPercent}%`);

    // 檢查是否為第一次且進度約為50%
    if (isFirstProgress.value && Math.abs(percentComplete - 50) < 1) {
      isFirstProgress.value = false;
      return; // 跳過第一次的50%進度
    }

    // 將進度百分比傳給父層
    emit("loadingProgress", showPercent);
  };

  modelObject.manager.onLoad = function () {
    // console.log('載入完成');
    isLoading.value = false;
    emit("loadingEvent", isLoading.value);
  };

  modelObject.manager.onError = function (url) {
    console.error("載入錯誤:", url);
  };

  // ================== 讀取模型 ==================
  modelObject.loader.load(path, (model) => {
    // 遍歷模型的子物件
    const video = document.createElement("video");
    video.src = "/models/EECP.webm";
    video.loop = true;
    video.muted = true;
    video.play();

    // 創建一個 VideoTexture
    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.flipY = false;

    model.scene.traverse((child) => {
      if (child.material) {
        child.material.needsUpdate = true;
        child.material.envMap = modelObject.envMap;
        child.material.envMapIntensity = envMapIntensity; // 設置被環境貼圖強度
        child.castShadow = true;
        child.receiveShadow = true;
        child.material.side = THREE.DoubleSide; // 设置材质为双面
      }

      if (child.name === "movie_sign003") {
        child.material = new THREE.MeshBasicMaterial({ map: videoTexture });
      }
    });

    // 創建 AnimationMixer
    const mixer = new AnimationMixer(model.scene);
    modelObject.mixer = mixer; // 保存 mixer 以便後續使用

    // 添加所有動畫到 mixer
    model.animations.forEach((clip) => {
      mixer.clipAction(clip).play();
    });

    // 調整模型的縮放
    if (props?.isStopCreate) {
      model.scene.scale.set(1.5, 1.5, 1.5); // 這裡的數值可以調整
    } else {
      model.scene.scale.set(2, 2, 2); // 這裡的數值可以調整
    }

    // 設定座標錨點
    tagData.value.forEach((data, id) => {
      if (data.position.length) {
        const tag = createTag(id + 1, data.position);
        if (!modelObject.css2DList) {
          modelObject.css2DList = [];
        }
        modelObject.css2DList.push(tag);
        model.scene.add(tag);
      }
    });

    modelObject.groupModel.add(model.scene);
    modelObject.renderer.render(modelObject.scene, modelObject.camera);
    modelObject.css2DRender.render(modelObject.scene, modelObject.camera);
  });
};

// ================== 建立初始設定相關事件 ==================
const createScene = async () => {
  modelObject.scene = new THREE.Scene();
  modelObject.scene.background = new THREE.Color(0xd7eff0);
  modelObject.scene.fog = new THREE.FogExp2(0xd7eff0, 0.01);
  modelObject.groupModel = new THREE.Group();
  // 定義載入器
  modelObject.exrLoader = new EXRLoader();
  modelObject.manager = new THREE.LoadingManager();

  modelObject.loader = new GLTFLoader(modelObject.manager);

  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath(
    "https://www.gstatic.com/draco/versioned/decoders/1.5.7/"
  );
  dracoLoader.setDecoderConfig({ type: "js" });
  modelObject.loader.setDRACOLoader(dracoLoader);

  // 先載入EXR貼圖，再來載入模型
  await loadingEXR();
  await Promise.all([
    loadingModel("/models/Website_Layout_Lite_draco.glb", "Earth"),
  ]);

  // 創建球體
  const sphereGeometry = new THREE.SphereGeometry(0.2, 32, 32); // 半徑、寬度細分、厚度細分
  const sphereMaterial = new THREE.MeshStandardMaterial({
    transparent: true,
    opacity: 0,
  });
  const sphereMesh = new THREE.Mesh(sphereGeometry, sphereMaterial);
  sphereMesh.position.set(0, 1, 0); // 根據需要調整位置
  // sphereMesh.castShadow = true; // 啟用投影
  // sphereMesh.receiveShadow = true; // 啟用接收陰影

  modelObject.scene.add(sphereMesh);
  modelObject.scene.add(modelObject.groupModel);
  modelObject.renderer.render(modelObject.scene, modelObject.camera);
  modelObject.camera.lookAt(sphereMesh.position);
};

// ================== 攝影機 ==================
const createCamera = () => {
  modelObject.canvasWidth = window.innerWidth;
  modelObject.canvasHeight = window.innerHeight;
  modelObject.camera = new THREE.PerspectiveCamera(
    27,
    modelObject.canvasWidth / modelObject.canvasHeight,
    1,
    300
  );

  modelObject.camera.position.set(12.7, 6.7, 12.7);
};

const createRenderer = () => {
  modelObject.renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
  });
  modelObject.renderer.setSize(
    modelObject.canvasWidth,
    modelObject.canvasHeight
  );

  modelObject.renderer.setPixelRatio(window.devicePixelRatio * 2);
  modelObject.renderer.gammaOutput = true;

  // css2D的Render設置
  modelObject.css2DRender = new CSS2DRenderer();
  modelObject.css2DRender.setSize(
    modelObject.canvasWidth,
    modelObject.canvasHeight
  );
  modelObject.css2DRender.domElement.className = "tagBox";

  document
    .querySelector(".city")
    .appendChild(modelObject.css2DRender.domElement);

  document
    .querySelector("#cityModel")
    .appendChild(modelObject.renderer.domElement);
};

// ================== 座標Tag ==================
const createTag = (id, position) => {
  const dom = document.querySelector(`#tag${id}`);
  if (dom) {
    const tagObject = new CSS2DObject(dom);
    tagObject.position.set(...position);
    return tagObject;
  }
};

// ================== 拖曳旋轉模型功能 ==================
const initDragRotate = () => {
  window.addEventListener("mousedown", onMouseDown);
  window.addEventListener("mousemove", onMouseMove);
  window.addEventListener("mouseup", onMouseUp);
};

const onMouseDown = (event) => {
  if (route?.name !== "Index") return;
  isDragging.value = true;
  previousMousePosition.x = event.clientX;
  previousMousePosition.y = event.clientY;
};

const onMouseMove = (event) => {
  if (route?.name !== "Index") return;

  if (isDragging.value) {
    const deltaMove = {
      x: event.clientX - previousMousePosition.x,
      y: event.clientY - previousMousePosition.y,
    };
    const rotationSpeed = 0.003;
    targetRotation.y += deltaMove.x * rotationSpeed;
    previousMousePosition.x = event.clientX;
    previousMousePosition.y = event.clientY;
  }
};

const onMouseUp = () => {
  if (route?.name !== "Index") return;

  isDragging.value = false;
};
// ================== 渲染循环 ==================
const animate = () => {
  requestAnimationFrame(animate);
  if (route?.name !== "Index") return;

  if (modelObject.groupModel) {
    if (props?.isStopCreate) {
      modelObject.groupModel.rotation.y =
        modelObject.groupModel.rotation.y + 0.003;
    } else {
      currentRotation.y += (targetRotation.y - currentRotation.y) * 0.05;
      modelObject.groupModel.rotation.y = currentRotation.y;
    }

    let deg = (currentRotation.y * 180) / Math.PI;

    if (modelObject.cacheDeg !== undefined) {
      if (deg.toFixed(2) !== modelObject.cacheDeg.toFixed(2)) {
        modelObject.cacheDeg = deg;
        if (Math.abs(deg) > 360) deg = deg % 360;

        const judgeHide = (num, arr) => {
          const newArr = arr;
          newArr.push(num);
          newArr.sort((a, b) => a - b);
          const res = newArr.indexOf(num);
          return res === 1;
        };

        const hideDeg = {
          tag1: [
            [
              [-220, -254],
              [107, 140],
            ],
            [
              [-257, -270],
              [89, 102],
            ],
            [
              [-273, -332],
              [29, 86],
            ],
          ],
          tag2: [
            [
              [-218, -236],
              [143, 121],
            ],
            [
              [-115, -154],
              [207, 246],
            ],
          ],
          tag3: [
            [
              [-8, -276],
              [84, 349],
            ],
          ],
          tag4: [
            [
              [-112, -343],
              [26, 246],
            ],
          ],
          tag5: [
            [
              [-72, -121],
              [238, 288],
            ],
            [
              [-135, -152],
              [207, 225],
            ],
            [
              [-177, -271],
              [89, 183],
            ],
          ],
          tag6: [
            [
              [-16, -70],
              [289, 344],
            ],
          ],
        };

        Object.keys(hideDeg).forEach((e) => {
          let breakSwitch = false;
          hideDeg[e].forEach((data) => {
            if (breakSwitch) return;
            data.forEach((arr) => {
              if (breakSwitch) return;
              const res = judgeHide(deg, arr);
              hideTags.value[e] = res;
              if (res) breakSwitch = true;
            });
          });
        });
      }
    } else {
      modelObject.cacheDeg = deg;
    }
  }

  const delta = clock.getDelta();
  if (modelObject.mixer) {
    modelObject.mixer.update(delta);
  }

  if (modelObject.renderer) {
    modelObject.renderer.render(modelObject.scene, modelObject.camera);
  }

  if (modelObject.css2DRender) {
    modelObject.css2DRender.render(modelObject.scene, modelObject.camera);
  }
};

// ================== addEventListener相關事件 ==================
const resizeEvent = () => {
  // 更新畫布 & 相機比例 & 渲染器大小
  modelObject.canvasWidth = window.innerWidth;
  modelObject.canvasHeight = window.innerHeight;

  modelObject.camera.aspect =
    modelObject.canvasWidth / modelObject.canvasHeight;
  modelObject.camera.updateProjectionMatrix();

  modelObject.renderer.setSize(
    modelObject.canvasWidth,
    modelObject.canvasHeight
  );

  modelObject.css2DRender.setSize(
    modelObject.canvasWidth,
    modelObject.canvasHeight
  );

  modelObject.renderer.render(modelObject.scene, modelObject.camera);
  modelObject.css2DRender.render(modelObject.scene, modelObject.camera);
};

const tagClickEvent = (id) => {
  emit("changeCurrentCard", id);
};
</script>

<template>
  <div class="city" :class="{ opa0: isHide }">
    <div id="cityModel"></div>
    <template v-for="(data, id) in tagData" :key="id">
      <a
        href="javascript:;"
        class="tag"
        :class="{ focus: cardFocus === id + 1, opa0: hideTags[`tag${id + 1}`] }"
        :id="`tag${id + 1}`"
        @click="tagClickEvent(id + 1)"
        @mouseenter="$emit('timeHandler', false); $emit('cardFocusChange', id + 1)"
        @mouseleave="$emit('timeHandler', true)"
      >
        <div class="normalBox">
          <p>{{ data.number }}</p>
          <img src="@/assets/images/index/link_bg.svg" alt="" />
        </div>

        <div class="focusBox">
          <span>
            <p class="imgBox">
              <img src="@/assets/images/index/people_t.svg" alt="" class="t" />
              <img src="@/assets/images/index/people_b.svg" alt="" class="b" />
            </p>
            <p class="text">{{ data.text }}</p>
          </span>
          <b></b>
        </div>
      </a>
    </template>
  </div>
</template>

<style lang="scss" src="@/assets/scss/views/components/ehoCity.scss"></style>
