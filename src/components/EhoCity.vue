<script setup>
import * as THREE from "three";
import { onMounted, ref, onUnmounted, computed, watch } from "vue";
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
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import TWEEN from "tween.js";

onMounted(async () => {
  if (props?.isStopCreate) {
    // emit("loadingEvent", isLoading.value);
    emit("cityAnimationEvent", true);
    return;
  }
  emit("cityAnimationEvent", true);
  createScene();
  createCamera();
  createRenderer();
  createControls();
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
  isCityAnimationEnd: {
    type: Boolean,
    default: false,
  },
  isZoomIn: {
    type: Boolean,
    default: false,
  },
  isRotationBack: {
    type: Number,
    default: 0,
  },
  language: {
    type: Number,
    default: 0,
  },
});

// ================== 公用參數 ==================
const modelObject = {}; // 為了方便整理Code，設置一個物件，直接將模型的相關設置都訂在裡面
const hideTags = ref({
  tag1: false,
  tag2: false,
  tag3: false,
  tag4: false,
  tag5: false,
  tag6: false,
});
let cameraMove = false;

const clock = new THREE.Clock();

const emit = defineEmits([
  "loadingEvent",
  "loadingProgress",
  "changeCurrentCard",
  "timeHandler",
  "cardFocusChange",
  "cityAnimationEvent",
  "zoomInEvent",
]);
const isLoading = ref(true);

const tagData = ref([
  {
    number: "01",
    text: "關於依和",
    path: "",
    position: [0.25, 1.1, 0],
    modelPosition: [
      {
        cameraPosition: {
          x: 6.782303,
          y: 3.00420761,
          z: 5.6468215,
        },
        targetPosition: {
          x: 1.26919591,
          y: 0.7482131,
          z: 0.133743063,
        },
      },
    ],
  },
  {
    number: "02",
    text: "團隊介紹",
    path: "",
    position: [1.267, 1.3, 0.135],
    modelPosition: [
      {
        cameraPosition: {
          x: 1.52387524,
          y: 1.05007982,
          z: 0.814834654,
        },
        targetPosition: {
          x: 1.16412055,
          y: 0.9062108,
          z: 0.157731116,
        },
      },
    ],
  },
  {
    number: "03",
    text: "依和展示中心",
    path: "",
    position: [1.267, 0.7, 0.3],
    modelPosition: [
      {
        cameraPosition: {
          x: 1.26689935,
          y: 0.6997293,
          z: 0.574953955,
        },
        targetPosition: {
          x: 1.26689935,
          y: 0.679729342,
          z: 0.134687081,
        },
      },
    ],
  },
  {
    number: "04",
    text: "經銷商",
    path: "",
    position: [1.6, 0.3, 0.15],
    modelPosition: [
      {
        cameraPosition: {
          x: 1.77,
          y: 0.272226125,
          z: 0.02500857,
        },
        targetPosition: {
          x: 1.343374,
          y: 0.2940588,
          z: 0.125797063,
        },
      },
    ],
  },
  {
    number: "05",
    text: "EECP大解密",
    path: "",
    position: [0.522, 0.7, 1.237],
    modelPosition: [
      {
        cameraPosition: {
          x: 0.791047,
          y: 1.1518237,
          z: 1.26555872,
        },
        targetPosition: {
          x: 0.5769359,
          y: 0.393166,
          z: 1.01039112,
        },
      },
    ],
  },
  {
    number: "06",
    text: "影音專區",
    path: "",
    position: [-1.851, 1.4, 0.064],
    modelPosition: [
      {
        cameraPosition: {
          x: -3.21216059,
          y: 1.00220859,
          z: 1.11887,
        },
        targetPosition: {
          x: -2.150565,
          y: 0.5629067,
          z: 0.0166603345,
        },
      },
      {
        cameraPosition: {
          x: -3.02797985,
          y: 0.62355417,
          z: -1.4855547,
        },
        targetPosition: {
          x: -1.696504,
          y: 0.61788255,
          z: -0.2217868,
        },
      },
    ],
  },
]);

const dealerLink = ref([
  {
    name: "Contact",
    position: [0.96, 0.29, 0.458],
  },
  {
    name: "Recruit",
    position: [0.6165, 0.339, 0.458],
  },
  {
    name: "Global",
    position: [-20, 2, -0.55],
  },
]);

const current = computed(() => props?.currentCard);
const isRotationBack = computed(() => props?.isRotationBack);
const isShowDealerLink = ref(false);

watch(current, (after, before) => {
  // 一切換視角，就強制停止晃動動畫
  modelObject?.cameraMoveAnimationA?.stop();
  modelObject?.cameraMoveAnimationB?.stop();
  cameraMove = false;

  switch (current.value) {
    case 0:
      zoomEvent(0);
      break;
    case 1:
      zoomEvent(1, before === 0 ? true : false);
      break;
    case 2:
      zoomEvent(2, before === 0 ? true : false);
      break;
    case 3:
      zoomEvent(3, before === 0 ? true : false);
      break;
    case 4:
      zoomEvent(4, before === 0 ? true : false);
      break;
    case 5:
      zoomEvent(5, before === 0 ? true : false);
      break;
    case 6:
      zoomEvent(6, before === 0 ? true : false);
      break;
    default:
      break;
  }
});

watch(isRotationBack, (after, before) => {
  if (current.value === 0) {
    zoomEvent(-1, false);
  }
});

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
    // console.log("載入完成");
    isLoading.value = false;
    emit("loadingEvent", isLoading.value);

    // modelObject.cameraAnimation.forEach((clip) => {
    //   modelObject.cameraMixer.clipAction(clip).play();
    //   modelObject.cameraMixer.clipAction(clip).setLoop(THREE.LoopOnce);
    //   modelObject.cameraMixer.clipAction(clip).clampWhenFinished = true;

    //   modelObject.cameraMixer.addEventListener("finished", () => {
    //     emit("loadingEvent", isLoading.value);
    //     emit("cityAnimationEvent", true);
    //   });
    // });
  };

  modelObject.manager.onError = function (url) {
    console.error("載入錯誤:", url);
  };

  // ================== 讀取模型 ==================
  if (modelName === "City") {
    modelObject.loader.load(path, (model) => {
      // 建立影片的貼圖
      const video = document.createElement("video");
      video.src = "/models/EECP.webm";
      video.loop = true;
      video.muted = true;
      video.play();

      const videoTexture = new THREE.VideoTexture(video);
      videoTexture.flipY = false;

      // 模型材質相關設定
      model.scene.traverse((child) => {
        if (child.material) {
          child.material.needsUpdate = true;
          child.material.envMap = modelObject.envMap;
          child.material.envMapIntensity = envMapIntensity; // 設置被環境貼圖強度
          child.castShadow = true;
          child.receiveShadow = true;
          child.material.side = THREE.DoubleSide; // 設置材質為雙面
        }

        if (child.name === "movie_sign003" || child.name === "movie_sign02") {
          child.material = new THREE.MeshBasicMaterial({ map: videoTexture });
        }

        if (child.name.includes("cloud")) {
          child.visible = false;
        }

        if (child.name === "build001") {
          if (!modelObject.zoomInList) {
            modelObject.zoomInList = [];
          }

          modelObject.zoomInList.push(child);
        }
      });

      // 創建 AnimationMixer
      const mixer = new AnimationMixer(model.scene);
      modelObject.mixer = mixer; // 保存 mixer 以便後續使用

      // 添加所有動畫到 mixer
      model.animations.forEach((clip) => {
        mixer.clipAction(clip).play();
      });

      model.scene.scale.set(1, 1, 1);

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

      // 經銷商標籤特殊處理
      dealerLink.value.forEach((data) => {
        if (data.position.length) {
          const tag = createTag(data.name, data.position);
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
  } else if (modelName === "People") {
    modelObject.loader.load(path, (model) => {
      // 創建 AnimationMixer
      const peopleMixer = new AnimationMixer(model.scene);
      modelObject.peopleMixer = peopleMixer; // 保存 mixer 以便後續使用

      // 添加所有動畫到 mixer
      model.animations.forEach((clip) => {
        peopleMixer.clipAction(clip).play();
      });

      modelObject.groupModel.add(model.scene);
    });
  } else if (modelName === "Movie") {
    modelObject.loader.load(path, (model) => {
      modelObject.groupModel.add(model.scene);
    });
  } else {
    // 載入攝影機路徑的模型
    modelObject.loader.load(path, (model) => {
      modelObject.groupModel.add(model.scene);
      model.scene.visible = false;
      modelObject.cameraMixer = new AnimationMixer(model.scene);
      modelObject.cameraAnimation = model.animations;
      modelObject.cameraModel = model.scene;
    });
  }
};

// ================== 建立初始設定相關事件 ==================
const createScene = async () => {
  modelObject.scene = new THREE.Scene();
  modelObject.scene.background = new THREE.Color(0x9fedf0);
  modelObject.scene.fog = new THREE.FogExp2(0xd7eff0, 0.00281);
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
    loadingModel("/models/Website_Layout_Lite_draco.glb", "City"),
    loadingModel("/models/cam_data.glb", "Camera"),
    loadingModel("/models/char.glb", "People"),
  ]);

  // 創建球體
  const sphereGeometry = new THREE.SphereGeometry(0.2, 32, 32); // 半徑、寬度細分、厚度細分
  const sphereMaterial = new THREE.MeshStandardMaterial({
    transparent: true,
    opacity: 0,
  });
  const sphereMesh = new THREE.Mesh(sphereGeometry, sphereMaterial);
  sphereMesh.position.set(0, 0.75, 0); // 根據需要調整位置
  // sphereMesh.castShadow = true; // 啟用投影
  // sphereMesh.receiveShadow = true; // 啟用接收陰影

  modelObject.camera.position.set(
    6.388647849308445,
    2.942240751516937,
    6.387865819034381
  );

  modelObject.controls.target.copy(sphereMesh.position);

  modelObject.scene.add(sphereMesh);
  modelObject.scene.add(modelObject.groupModel);
  modelObject.renderer.render(modelObject.scene, modelObject.camera);
};

// ================== 攝影機 ==================
const createCamera = () => {
  modelObject.canvasWidth = window.innerWidth;
  modelObject.canvasHeight = window.innerHeight;
  modelObject.camera = new THREE.PerspectiveCamera(
    27,
    modelObject.canvasWidth / modelObject.canvasHeight,
    0.1,
    2000
  );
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
const createControls = () => {
  modelObject.controls = new OrbitControls(
    modelObject.camera,
    modelObject.renderer.domElement
  );

  modelObject.controls.maxPolarAngle = 1.3327415992178118;
  modelObject.controls.minPolarAngle = 1.3327415992178118;
  modelObject.controls.rotateSpeed = 0.5;
  // modelObject.controls.enableDamping = true;
  modelObject.controls.enableZoom = false;
  modelObject.controls.enablePan = false;
};

// ================== 渲染循环 ==================
const animate = (time) => {
  requestAnimationFrame(animate);
  if (route?.name !== "Index") return;

  // 錨點顯示與否的判定
  if (modelObject.groupModel) {
    // 控制器給的是弧度，要先轉成角度(-180 ~ 180)
    let deg = modelObject.controls.getAzimuthalAngle() * (180 / Math.PI);

    if (modelObject.cacheDeg !== undefined) {
      if (deg.toFixed(2) !== modelObject.cacheDeg.toFixed(2)) {
        // 確認暫存資料裡面有保存好角度 & 偵測角度有變換後才執行判定
        modelObject.cacheDeg = deg;

        const judgeHide = (num, arr) => {
          // 當前角度推到範圍的兩個數字內排序，如果當前角度是第1筆就代表在範圍內
          let newNum = Math.floor(num);
          const newArr = arr;
          newArr.push(newNum);
          newArr.sort((a, b) => a - b);
          const res = newArr.indexOf(newNum);
          return res === 1;
        };

        // 每個錨點消失的角度範圍
        const hideDeg = {
          tag1: [
            [57, 103],
            [116, 146],
            [170, 181],
            [-181, -157],
            [-97, -60],
          ],
          tag2: [
            [154, 181],
            [-181, -161],
            [-97, -77],
          ],
          tag3: [
            [47, 181],
            [-181, -36],
          ],
          tag4: [
            [-181, 17],
            [160, 181],
          ],
          tag5: [
            [-181, -162],
            [-137, -42],
            [120, 166],
          ],
          tag6: [[58, 117]],
        };

        // 判斷所有的錨點是否應該消失，達成一次條件後就跳過該迴圈
        Object.keys(hideDeg).forEach((e) => {
          let breakSwitch = false;
          hideDeg[e].forEach((data) => {
            if (breakSwitch) return;
            const res = judgeHide(deg, data);
            hideTags.value[e] = res;
            if (res) breakSwitch = true;
          });
        });
      }
    } else {
      modelObject.cacheDeg = deg;
    }
  }

  const delta = clock.getDelta();

  // 城市動畫(車子)
  if (modelObject.mixer) {
    modelObject.mixer.update(delta);
  }

  // 人物動畫
  if (modelObject.peopleMixer) {
    modelObject.peopleMixer.update(delta);
  }

  // 進場動畫，讓相機跟控制器全程跟著攝影機模型
  if (modelObject.cameraMixer && !props.isCityAnimationEnd) {
    modelObject.cameraMixer.update(delta);

    modelObject.camera.position.copy(
      modelObject.cameraModel.children[0].position
    );

    // modelObject.camera.lookAt(modelObject.scene.children[0].position);
    modelObject.controls.target.copy(modelObject.scene.children[0].position);
  }

  // 模型
  if (modelObject.renderer) {
    modelObject.renderer.render(modelObject.scene, modelObject.camera);
  }

  // 錨點
  if (modelObject.css2DRender) {
    modelObject.css2DRender.render(modelObject.scene, modelObject.camera);
  }

  // 補間動畫
  TWEEN.update(time);

  // 控制器
  if (modelObject.controls) {
    modelObject.controls.update();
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

const zoomEvent = (id, isRecord) => {
  const zoomAnimation = (camera, controls, isZoomOut, time = 1000) => {
    // 執行動畫時，禁止使用者控制網站
    if (route.name === "Index") {
      document.querySelector("body").classList.add("stopEvent");
    }

    // 設定tween動畫，控制相機位置 & 控制器的目標位置
    const zoomInCamera = new TWEEN.Tween(modelObject.camera.position)
      .to(
        {
          x: camera.x,
          y: camera.y,
          z: camera.z,
        },
        time
      )
      .easing(isZoomOut ? TWEEN.Easing.Cubic.In : TWEEN.Easing.Cubic.Out);

    const zoomInControls = new TWEEN.Tween(modelObject.controls.target)
      .to(
        {
          x: controls.x,
          y: controls.y,
          z: controls.z,
        },
        time
      )
      .easing(isZoomOut ? TWEEN.Easing.Cubic.In : TWEEN.Easing.Cubic.Out);

    // 執行動畫與zoomIn後，禁止控制模型
    modelObject.controls.enableRotate = false;
    emit("zoomInEvent", true);
    zoomInCamera.start();
    zoomInControls.start();

    // 解開垂直角度限制，因應部分鏡頭
    modelObject.controls.maxPolarAngle = Infinity;
    modelObject.controls.minPolarAngle = 0;

    // 一律先關掉經銷商的標籤
    isShowDealerLink.value = false;

    // 一律先隱藏展示中心的輪播
    document.querySelector(".zoomInShowcase")?.classList?.remove("focus");

    zoomInCamera.onComplete(() => {
      // 縮小時重新顯示錨點
      if (isZoomOut) {
        // zoomOut之後，重新開放控制模型
        modelObject.controls.enableRotate = true;

        // 重新給予垂直角度限制
        modelObject.controls.maxPolarAngle = 1.3327415992178118;
        modelObject.controls.minPolarAngle = 1.3327415992178118;

        emit("zoomInEvent", false);
      } else {
        // 如果是zoomIn，就晃動
        cameraMove = true;
        cameraMoveEvent();
      }

      if (current.value === 4) {
        // 撥放完畢後，如果是經銷商就打開標籤
        isShowDealerLink.value = true;
      } else if (current.value === 3) {
        // 撥放完畢後，如果是展示中心就顯示輪播
        document.querySelector(".zoomInShowcase").classList.add("focus");
      }

      // 允許使用者控制網站
      document.querySelector("body").classList.remove("stopEvent");
    });
  };

  if (isRecord) {
    // 只有zoomIn才需要保存原地點的相機座標
    modelObject.oriCameraPosition = new THREE.Vector3().copy(
      modelObject.camera.position
    );
  }

  if (id === -1) {
    if (
      modelObject.camera.position.x === 6.388647849308445 &&
      modelObject.camera.position.y === 2.942240751516937 &&
      modelObject.camera.position.z === 6.387865819034381
    ) {
      return;
    }

    zoomAnimation(
      new THREE.Vector3(
        6.388647849308445,
        2.942240751516937,
        6.387865819034381
      ),
      modelObject.scene.children[0].position,
      true,
      500
    );
  }

  if (id === 0) {
    zoomAnimation(
      modelObject.oriCameraPosition,
      modelObject.scene.children[0].position,
      true
    );
  }

  if (id === 1) {
    zoomAnimation(
      tagData.value[0].modelPosition[0].cameraPosition,
      tagData.value[0].modelPosition[0].targetPosition
    );
  }

  if (id === 2) {
    zoomAnimation(
      tagData.value[1].modelPosition[0].cameraPosition,
      tagData.value[1].modelPosition[0].targetPosition
    );
  }

  if (id === 3) {
    zoomAnimation(
      tagData.value[2].modelPosition[0].cameraPosition,
      tagData.value[2].modelPosition[0].targetPosition
    );
  }

  if (id === 4) {
    zoomAnimation(
      tagData.value[3].modelPosition[0].cameraPosition,
      tagData.value[3].modelPosition[0].targetPosition,
      false
    );
  }

  if (id === 5) {
    zoomAnimation(
      tagData.value[4].modelPosition[0].cameraPosition,
      tagData.value[4].modelPosition[0].targetPosition
    );
  }

  if (id === 6) {
    zoomAnimation(
      tagData.value[5].modelPosition[0].cameraPosition,
      tagData.value[5].modelPosition[0].targetPosition
    );
  }
};

const cameraMoveEvent = () => {
  // 鏡頭晃動特效
  if (cameraMove) {
    const origin = new THREE.Vector3().copy(modelObject.camera.position);
    let degree = 0.005;

    if (current.value === 3 || current.value === 4 || current.value === 5) {
      degree = 0.002;
    }

    modelObject.cameraMoveAnimationA = new TWEEN.Tween(
      modelObject.camera.position
    )
      .to(
        {
          x: origin.x + (Math.random() * (2 * degree) - 1 * degree),
          y: origin.y + (Math.random() * (2 * degree) - 1 * degree),
          z: origin.z + (Math.random() * (2 * degree) - 1 * degree),
        },
        1500
      )
      .easing(TWEEN.Easing.Sinusoidal.InOut);

    modelObject.cameraMoveAnimationB = new TWEEN.Tween(
      modelObject.camera.position
    )
      .to(
        {
          x: origin.x,
          y: origin.y,
          z: origin.z,
        },
        1500
      )
      .easing(TWEEN.Easing.Sinusoidal.InOut);

    modelObject.cameraMoveAnimationA.start();
    modelObject.cameraMoveAnimationA.chain(modelObject.cameraMoveAnimationB);
    modelObject.cameraMoveAnimationB.onComplete(() => {
      cameraMoveEvent();
    });
  }
};
</script>

<template>
  <div class="city" :class="{ opa0: isHide }">
    <div id="cityModel"></div>
    <template v-for="(data, id) in tagData" :key="id">
      <a
        href="javascript:;"
        class="tag"
        :class="{
          focus: cardFocus === id + 1,
          opa0: hideTags[`tag${id + 1}`] || !isCityAnimationEnd || isZoomIn,
        }"
        :id="`tag${id + 1}`"
        @click="tagClickEvent(id + 1)"
        @mouseenter="
          $emit('timeHandler', false);
          $emit('cardFocusChange', id + 1);
        "
        @mouseleave="$emit('timeHandler', true)"
      >
        <div class="normalBox">
          <p>{{ data.number }}</p>
          <img src="@/assets/images/index/link_bg.png" alt="" />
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

    <router-link
      class="dealerLink contact"
      id="tagContact"
      to="/Contact"
      :class="{ opa0: !isShowDealerLink, biggerSize: language === 1 }"
    >
      <p>
        {{ language === 0 ? "聯絡" : "Contact" }} <br />
        {{ language === 0 ? "我們" : "Us" }}
      </p>
      <img src="@/assets/images/index/link_bg.png" alt="" />
    </router-link>
    <router-link
      class="dealerLink recruit"
      id="tagRecruit"
      to="/DistributorRecruitment"
      :class="{ opa0: !isShowDealerLink, biggerSize: language === 1 }"
    >
      <p>
        {{ language === 0 ? "經銷商" : "Distributor" }} <br />
        {{ language === 0 ? "招募" : "Recruitment" }}
      </p>
      <img src="@/assets/images/index/link_bg.png" alt="" />
    </router-link>
    <router-link
      class="dealerLink global"
      id="tagGlobal"
      to="/DistributorLocations"
      :class="{ opa0: !isShowDealerLink, biggerSize: language === 1 }"
    >
      <p>
        {{ language === 0 ? "經銷商" : "Distributor" }} <br />
        {{ language === 0 ? "據點" : "Location" }}
      </p>
      <img src="@/assets/images/index/link_bg.png" alt="" />
    </router-link>
  </div>
</template>

<style lang="scss" src="@/assets/scss/views/components/ehoCity.scss"></style>
