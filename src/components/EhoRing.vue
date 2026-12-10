<script setup>
import * as THREE from "three";
import { onMounted, ref, onUnmounted } from "vue";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";

const modelPath = "/models/EhoLogo_240916.glb";
const loader = new GLTFLoader();
const isSmallPage = ref(false);

let scene, camera, renderer, model;
let animationFrameId;

const props = defineProps({
  isAbout: {
    type: Boolean,
    default: false,
  },
});

const modelRotation = ref({ x: 0, y: 0, z: 0 });

const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath(
  "https://www.gstatic.com/draco/versioned/decoders/1.5.7/"
);
dracoLoader.setDecoderConfig({ type: "js" });
loader.setDRACOLoader(dracoLoader);

// defineExpose({
//   modelRotation,
//   model,
// });

onMounted(async () => {
  if (window.innerWidth <= 1024) {
    isSmallPage.value = true;
  }

  await initScene();
  animate();
});

onUnmounted(() => {
  cancelAnimationFrame(animationFrameId);
  disposeScene();
});

// 初始化場景
const initScene = async () => {
  // 創建場景
  scene = new THREE.Scene();

  // 創建相機
  if (isSmallPage.value) {
    camera = new THREE.PerspectiveCamera(
      30,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );

    camera.position.z = 5;
  } else {
    camera = new THREE.PerspectiveCamera(
      40,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );

    camera.position.z = 3; // 將相機位置調整為原來的一半，使模型看起來放大一倍
  }

  // 創建渲染器
  renderer = new THREE.WebGLRenderer({
    alpha: true, // 透明背景
    antialias: true, // 抗鋸齒
    powerPreference: "high-performance", // 高性能
  });
  renderer.setSize(window.innerWidth, window.innerHeight); // 設置渲染器尺寸
  renderer.setPixelRatio(window.devicePixelRatio); // 設置像素比
  // const pixelRatio = window.devicePixelRatio;
  // renderer.setPixelRatio(pixelRatio > 1 ? 2 : 1);
  renderer.physicallyCorrectLights = true; // 物理正確光源
  document
    .querySelector(".modelVideoComponents")
    .appendChild(renderer.domElement); // 將渲染器添加到DOM中

  // 載入模型
  // loader.load(modelPath, (gltf) => {
  //   model = gltf.scene;
  //   scene.add(model); // 將模型添加到場景中
  // });

  try {
    const gltf = await loader.loadAsync(modelPath);
    model = gltf.scene;
    scene.add(model);
    // console.log('模型載入成功', model)
  } catch (error) {
    console.error("模型載入失敗", error);
  }

  if (props.isAbout && !isSmallPage.value) {
    gsapSet();
  }
  addLights();

  // 處理窗口大小變化
  window.addEventListener("resize", onWindowResize);

  // 設置清除顏色為透明
  renderer.setClearColor(0x000000, 0);
};

// gsap
const gsapSet = () => {
  gsap.registerPlugin(ScrollTrigger);
  gsap.to(modelRotation.value, {
    scrollTrigger: {
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      // markers: true,
      // toggleActions: "restart pause resume pause",
      toggleActions: "start pause pause pause",
    },
    y: Math.PI * 2,
  });
  gsap.to(model.rotation, {
    scrollTrigger: {
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      // end: () => {
      //   const el = document.querySelector(".areaE");
      //   return el.offsetTop + el.offsetHeight + "px";
      // },
      scrub: true,
      // markers: true,
      toggleActions: "start pause pause pause",
    },
    x: Math.PI * 2,
    z: Math.PI * 2,
  });
  gsap.to(model.position, {
    scrollTrigger: {
      trigger: ".areaE",
      start: "top bottom",
      end: "bottom top",
      scrub: true,
      // markers: true,
      // onUpdate: (self) => {
      //   console.log("滾動進度:", self.progress.toFixed(2));
      // },
    },
    y: -0.05,
    ease: "none",
    // onComplete: () => {
    //   console.log("模型動畫完成");
    // },
  });
  gsap.to(camera.position, {
    scrollTrigger: {
      trigger: ".areaE",
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
    z: 2.5,
    y: 0.7,
    ease: "none",
  });
};

// 添加光源
const addLights = () => {
  // 環境光
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
  scene.add(ambientLight);
  // 平行光
  const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
  directionalLight.position.set(5, 5, 5);
  scene.add(directionalLight);

  // 點光源1
  const pointLight1 = new THREE.PointLight(0xffffff, 2);
  pointLight1.position.set(-5, 0, 5);
  scene.add(pointLight1);

  // 點光源2
  const pointLight2 = new THREE.PointLight(0xffffff, 2);
  pointLight2.position.set(5, 0, -5);
  scene.add(pointLight2);

  // 聚光燈
  const spotLight = new THREE.SpotLight(0xffffff, 2);
  spotLight.position.set(0, 10, 0);
  spotLight.angle = Math.PI / 4;
  spotLight.penumbra = 0.1;
  spotLight.decay = 2;
  spotLight.distance = 200;
  scene.add(spotLight);

  // 添加光源輔助定位
  // const spotLightHelper = new THREE.SpotLightHelper(spotLight);
  // scene.add(spotLightHelper);

  // const directionalLightHelper = new THREE.DirectionalLightHelper(directionalLight, 5);
  // scene.add(directionalLightHelper);

  // const pointLightHelper1 = new THREE.PointLightHelper(pointLight1, 1);
  // scene.add(pointLightHelper1);

  // const pointLightHelper2 = new THREE.PointLightHelper(pointLight2, 1);
  // scene.add(pointLightHelper2);
};

// 處理窗口大小變化
const onWindowResize = () => {
  camera.aspect = window.innerWidth / window.innerHeight; // 設置相機的視角
  camera.updateProjectionMatrix(); // 更新相機的投影矩陣
  renderer.setSize(window.innerWidth, window.innerHeight); // 設置渲染器尺寸
};

// 動畫
const animate = () => {
  // 提高效能用
  // 請求下一個動畫幀並儲存其ID
  // 這允許我們在需要時取消動畫（例如在組件卸載時）
  animationFrameId = requestAnimationFrame(animate);

  // 待機狀態下模型會水平緩慢旋轉
  const maxRotation = Math.PI * 4; // 最大旋轉角度
  const time = Date.now() * 0.001;
  model.rotation.y = modelRotation.value.y * 2 + maxRotation + time * 0.16;

  if (!props.isAbout || isSmallPage.value) {
    model.rotation.z = Math.PI * 0.075;
  }

  renderer.render(scene, camera); // 渲染場景
};

// 釋放場景資源的函數(提高效能)
// 這個函數遍歷場景中的所有物體，釋放它們的幾何體和材質
// 最後釋放渲染器，以防止記憶體洩漏
const disposeScene = () => {
  scene.traverse((object) => {
    if (object.geometry) {
      object.geometry.dispose(); // 釋放幾何體
    }
    if (object.material) {
      if (Array.isArray(object.material)) {
        object.material.forEach((material) => material.dispose()); // 釋放材質
      } else {
        object.material.dispose(); // 釋放材質
      }
    }
  });
  renderer.dispose(); // 釋放渲染器
};
</script>

<template>
  <div class="modelVideoComponents model"></div>
</template>

<style lang="scss" scoped>
.modelVideoComponents {
  width: 100%;
  > div {
    width: 100%;
  }
}
</style>
