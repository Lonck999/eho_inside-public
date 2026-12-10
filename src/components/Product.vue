<script setup>
import { onMounted, ref } from "vue";
import { onBeforeRouteLeave, useRouter, useRoute } from "vue-router";

import { gsap } from "gsap";
import { ScrollToPlugin, ScrollTrigger } from "gsap/all";

import loadingJSON from "@/assets/animation/product/loading.json";
import Model from "@/components/Model.vue";

const props = defineProps({
	name: {
		type: String,
	},
	id: {
		type: Number,
	},
	focusId: {
		type: Number,
	},
});
const productFocus = ref(0);
const isLoadingOver = ref(false);
const moveAnimation = ref(0);
const isStopAnimation = ref(false);
const isSmallPage = ref(false);
const loadingOverEvent = () => {
	isLoadingOver.value = true;
	// console.log("模型載入完畢");
};

const loadingPercent = ref(0);
const loadingProgressEvent = (percentComplete) => {
	loadingPercent.value = percentComplete;
};

onMounted(() => {
	if (window.innerWidth <= 1024) {
		isSmallPage.value = true;
	} else {
		isSmallPage.value = false;
	}
});
</script>

<template>
	<div class="productPage">
		<div class="modelArea">
			<div class="box" :class="{ opa0: !isLoadingOver }">
				<Model
					:modelName="props?.name"
					:modelId="props?.id"
					:moveAnimation="moveAnimation"
					:requestAnimationFrameHandler="isStopAnimation"
					@loadingOver="loadingOverEvent"
					@loadingProgress="loadingProgressEvent"
				/>
			</div>
			<template v-if="!isLoadingOver">
				<Vue3Lottie
					:animationData="loadingJSON"
					:height="isSmallPage ? 40 : 'clamp(21px,2.08vw,40px)'"
					:width="isSmallPage ? 120 : 'clamp(64px,6.25vw,120px)'"
					class="loading"
			/></template>
		</div>
	</div>
</template>

<style lang="scss" src="@/assets/scss/views/product.scss" scoped></style>
