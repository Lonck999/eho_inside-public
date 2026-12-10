<script setup>
import * as THREE from "three";
import { onMounted, ref, onUnmounted, watch } from "vue";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { EXRLoader } from "three/examples/jsm/loaders/EXRLoader.js";
import { PMREMGenerator } from "three";
import {
  EffectComposer,
  RenderPass,
  EffectPass,
  BloomEffect,
} from "postprocessing";
import TWEEN from "tween.js";

const emit = defineEmits(["loadingEvent", "loadingProgress"]);
const isLoading = ref(false);

const props = defineProps({
  modelName: {
    type: String,
  },
  modelId: {
    type: Number,
  },
  moveAnimation: {
    type: Number,
  },
  requestAnimationFrameHandler: {
    type: Boolean,
  },
});

onMounted(async () => {
  createScene();
  createCamera();
  createRenderer();
  createOrbitControls();
  createEffectComposer();
  window.addEventListener("resize", resizeEvent);
});

onUnmounted(() => {
  isStopRender.value = true;
  window.removeEventListener("resize", resizeEvent);
  modelObject.controls.removeEventListener("change", controlChangeEvent);

  // 清理模型和材質
  if (modelObject.scene) {
    modelObject.scene.traverse((object) => {
      if (object.isMesh) {
        object.geometry.dispose();
        if (object.material.map) object.material.map.dispose();
        object.material.dispose();
      }
    });
  }

  // 清理環境貼圖
  if (modelObject.envMap) {
    modelObject.envMap.dispose();
  }

  // 清理渲染器相關資源
  if (modelObject.composer) {
    modelObject.composer.dispose();
  }

  if (modelObject.renderer) {
    modelObject.renderer.dispose();
    modelObject.renderer.forceContextLoss();
    modelObject.renderer.domElement.remove();
  }

  // 清空物件參考
  Object.keys(modelObject).forEach((key) => {
    modelObject[key] = null;
  });
});

watch(props, () => {
  modelObject.controls.reset();
  if (props?.moveAnimation === 0) {
    // 禁止不動
    if (tween) {
      tween.stop();
    }

    if (props?.requestAnimationFrameHandler) {
      isStopRender.value = true;
    }
  } else if (props?.moveAnimation === 1) {
    // 上往下滑
    const transform = { y: 0, scale: 1, positionY: 0 };
    tween = new TWEEN.Tween(transform)
      .to({ y: Math.PI * 2, scale: 0.5, positionY: -1 }, 1000)
      .onUpdate(() => {
        if (modelObject && modelObject.scene) {
          modelObject.scene.rotation.y = transform.y;
          modelObject.scene.scale.set(
            transform.scale,
            transform.scale,
            transform.scale
          );
          modelObject.scene.position.y = transform.positionY;
        }
      });

    tween.start();
  } else if (props?.moveAnimation === 2) {
    // 下往上滑
    isStopRender.value = false;
    rotateAnimation();
    const transform = { y: Math.PI * 2, scale: 0.5, positionY: -1 };
    tween = new TWEEN.Tween(transform)
      .to({ y: 0, scale: 1, positionY: 0 }, 1000)
      .onUpdate(() => {
        if (modelObject && modelObject.scene) {
          modelObject.scene.rotation.y = transform.y;
          modelObject.scene.scale.set(
            transform.scale,
            transform.scale,
            transform.scale
          );
          modelObject.scene.position.y = transform.positionY;
        }
      });
    tween.start();
  }
});

// ================== 公用參數 ==================
const modelObject = {}; // 為了方便整理Code，設置一個物件，直接將模型的相關設置都訂在裡面
const isStopRender = ref(false);
let tween = null;
let stopAnimation = false;
// ================== 載入外部資源相關事件 ==================
const loadingModel = async (path, loadingName) => {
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

  modelObject.loader.load(path, (model) => {
    if (window.innerWidth <= 1024) {
      model.scene.position.set(0, -1.25, 0);
      model.scene.scale.set(2.5, 2.5, 2.5);
    } else {
      model.scene.position.set(0, -1.8, 0);
      model.scene.scale.set(2, 2, 2);
    }

    if (loadingName === "SE") {
    } else if (loadingName === "SECP") {
    } else if (loadingName === "MagFlow") {
    } else if (loadingName === "Future") {
      if (window.innerWidth <= 1024) {
        model.scene.scale.set(2.25, 2.25, 2.25);
      } else {
        model.scene.position.set(0, -2.25, 0);
        model.scene.scale.set(1.8, 1.8, 1.8);
      }
    }

    modelObject.groupModel.add(model.scene);

    model.scene.traverse((node) => {
      if (node.isMesh) {
        node.castShadow = true;
        node.receiveShadow = true;
      }

      if (node.material?.map) {
        node.material.map.magFilter = THREE.LinearFilter;
        node.material.map.minFilter = THREE.LinearMipMapLinearFilter;
      }
    });
  });
};

const loadingEXR = async () => {
  await modelObject.exrLoader.load(
    `/HDRs/hotel_rooftop_balcony_1k.exr`,
    (texture) => {
      const pmremGenerator = new PMREMGenerator(modelObject.renderer);
      modelObject.envMap = pmremGenerator.fromEquirectangular(texture).texture;
      pmremGenerator.dispose();
      modelObject.scene.environment = modelObject.envMap;
    }
  );
};

// ================== 建立初始設定相關事件 ==================
const createScene = async () => {
  modelObject.scene = new THREE.Scene();
  modelObject.groupModel = new THREE.Group();
  modelObject.exrLoader = new EXRLoader();
  modelObject.manager = new THREE.LoadingManager();
  modelObject.loader = new GLTFLoader(modelObject.manager);

  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath(
    "https://www.gstatic.com/draco/versioned/decoders/1.5.7/"
  );
  dracoLoader.setDecoderConfig({ type: "js" });
  modelObject.loader.setDRACOLoader(dracoLoader);

  await loadingEXR();
  if (props?.modelName === "SE") {
    await loadingModel(`/models/product/bed_SE_PBRmtl_240621.glb`, "SE");
  } else if (props?.modelName === "SECP") {
    await loadingModel(`/models/product/bed_SECP_PBRmtl_240621.glb`, "SECP");
  } else if (props?.modelName === "MagFlow") {
    await loadingModel(
      `/models/product/bed_Magflow_PBRmtl_240621.glb`,
      "Magflow"
    );
  } else if (props?.modelName === "Future") {
    await loadingModel(
      `/models/product/bed_Future_PBRmtl_240618.glb`,
      "Future"
    );
  } else if (props?.modelName === "LiteSECP") {
    await loadingModel(
      `/models/product/bed_LiteSECP_PBRmtl_240926.glb`,
      "Lite"
    );
  }

  const pointLight = new THREE.PointLight(0xffffff, 30);
  pointLight.position.set(6, 10, 6);
  pointLight.castShadow = true;
  pointLight.decay = 1;
  pointLight.shadow.mapSize.width = 4096;
  pointLight.shadow.mapSize.height = 4096;
  modelObject.scene.add(pointLight);

  modelObject.scene.add(modelObject.groupModel);
  modelObject.renderer.render(modelObject.scene, modelObject.camera);
};

const createCamera = () => {
  modelObject.canvasWidth = document.querySelector(
    `#target${props?.modelId}`
  ).clientWidth;

  if (props?.modelName === "Future") {
    // modelObject.canvasHeight =
    //   document.querySelector(`#target${props?.modelId}`).clientWidth * 0.56;
  } else {
    // modelObject.canvasHeight =
    //   document.querySelector(`#target${props?.modelId}`).clientWidth * 0.5;
  }

  modelObject.canvasHeight = document.querySelector(
    `#target${props?.modelId}`
  ).offsetHeight;

  modelObject.camera = new THREE.PerspectiveCamera(
    55,
    modelObject.canvasWidth / modelObject.canvasHeight,
    0.01,
    2000
  );

  modelObject.camera.position.set(3.5, 0.7, 4.5);
  modelObject.camera.lookAt(modelObject.groupModel.position);
};

const createRenderer = () => {
  modelObject.renderer = new THREE.WebGLRenderer({
    alpha: true, // 透明背景
    antialias: true, // 抗鋸齒
  });

  modelObject.renderer.setPixelRatio(window.devicePixelRatio * 2); // 像素採樣率2倍
  modelObject.renderer.physicallyCorrectLights = true; // 物理燈光
  modelObject.renderer.gammaOutput = true;
  modelObject.renderer.toneMapping = THREE.ACESFilmicToneMapping; // 色彩映射 目前無效果
  modelObject.renderer.toneMappingExposure = 0.7;
  modelObject.renderer.outputEncoding = THREE.sRGBEncoding;

  if (window.innerWidth > 1024) {
    modelObject.renderer.shadowMap.enabled = true;
    modelObject.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  }

  modelObject.renderer.setSize(
    modelObject.canvasWidth,
    modelObject.canvasHeight
  );

  document
    .querySelector(`#target${props?.modelId}`)
    .appendChild(modelObject.renderer.domElement)
    .classList.add("controlArea");
};

const createOrbitControls = () => {
  modelObject.controls = new OrbitControls(
    modelObject.camera,
    modelObject.renderer.domElement
  );
  // 限制縮放範圍
  modelObject.controls.maxDistance = 7;
  modelObject.controls.minDistance = 6;

  // modelObject.controls.enableZoom = false; // 禁止滾輪控制模型
  modelObject.controls.enablePan = false; // 禁止右鍵平移模型
  modelObject.controls.autoRotate = false; // 啟動自動旋轉
  modelObject.controls.autoRotateSpeed = 7; // 自動旋轉速度
  // modelObject.controls.minPolarAngle = Math.PI / 2; // 最小角度限制90度，即禁止垂直拖曳
  modelObject.controls.maxPolarAngle = Math.PI / 2; // 最大角度限制90度，即禁止垂直拖曳

  rotateAnimation();

  modelObject.controls.addEventListener("change", () => controlChangeEvent);
};

const createEffectComposer = () => {
  modelObject.composer = new EffectComposer(modelObject.renderer);
  modelObject.composer.addPass(
    new RenderPass(modelObject.scene, modelObject.camera)
  );

  const bloomEffect = new BloomEffect({
    luminanceThreshold: 0.1,
    luminanceSmoothing: 0.5,
    intensity: 1.5,
  });

  const bloomPass = new EffectPass(modelObject.camera, bloomEffect);
  bloomPass.renderToScreen = true;

  modelObject.composer.addPass(bloomPass);
};

let checkLoading = false;
let frameCount = 0;
const maxFrames = 60;

// ================== 動畫 ==================
const rotateAnimation = (time) => {
  if (isStopRender.value) {
    cancelAnimationFrame(time);
  } else {
    if (!checkLoading) {
      const gl = modelObject.renderer.getContext();
      const pixels = new Uint8Array(4);
      gl.readPixels(
        gl.drawingBufferWidth / 2,
        gl.drawingBufferHeight / 2,
        1,
        1,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        pixels
      );

      if (pixels[3] !== 0 || frameCount >= maxFrames) {
        checkLoading = true;
        emit("loadingEvent", isLoading.value);
      } else {
        frameCount++;
      }
    }

    if (modelObject.composer) {
      modelObject.composer.render();
    }

    TWEEN.update(time);

    requestAnimationFrame(rotateAnimation);
    modelObject.controls.update();
    modelObject.renderer.render(modelObject.scene, modelObject.camera);
  }
};

// ================== addEventListener相關事件 ==================

const resizeEvent = () => {
  // 更新畫布 & 相機比例 & 渲染器大小
  modelObject.canvasWidth = document.querySelector(
    `#target${props?.modelId}`
  ).clientWidth;

  modelObject.canvasHeight = document.querySelector(
    `#target${props?.modelId}`
  ).offsetHeight;

  modelObject.camera.aspect =
    modelObject.canvasWidth / modelObject.canvasHeight;
  modelObject.camera.updateProjectionMatrix();

  modelObject.renderer.setSize(
    modelObject.canvasWidth,
    modelObject.canvasHeight
  );

  modelObject.renderer.render(modelObject.scene, modelObject.camera);
};

const controlChangeEvent = () => {
  modelObject.renderer.render(modelObject.scene, modelObject.camera);
};
</script>

<template>
  <div class="modelVideoComponents model">
    <div :id="`target${props?.modelId}`"></div>
  </div>
</template>

<style lang="scss" scoped>
.modelVideoComponents {
  width: 100%;

  > div {
    width: 100%;
    aspect-ratio: 934/749;
    cursor: pointer;
  }
}
</style>
