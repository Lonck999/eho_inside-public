<script setup>
import { ref, onMounted } from "vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/css";
import { Autoplay, EffectFade } from "swiper/modules";
// import "swiper/css/pagination";
// import "swiper/css/navigation";
import 'swiper/css/effect-fade';

const emit = defineEmits(['slideChangeEvent']);

const modules = [Autoplay, EffectFade];

const carouselImgs = ref([
	{
		id: 0,
		name: 'SECP(Special Edition,SE)',
		imgUrl: new URL('@/assets/images/index/01_SECP(Special Edition,SE).png', import.meta.url).href,
		imgUrl_s: new URL('@/assets/images/index/01_SECP(Special Edition,SE)_s.png', import.meta.url).href,
		path: 'SpecialEdition',
	},
	{
		id: 1,
		name: 'SECP(Lite)',
		imgUrl: new URL('@/assets/images/index/02_SECP(Lite).png', import.meta.url).href,
		imgUrl_s: new URL('@/assets/images/index/02_SECP(Lite)_s.png', import.meta.url).href,
		path: 'LiteSECP',
	},
	{
		id: 2,
		name: 'SECP',
		imgUrl: new URL('@/assets/images/index/03_SECP.png', import.meta.url).href,
		imgUrl_s: new URL('@/assets/images/index/03_SECP_s.png', import.meta.url).href,
		path: 'SECP',
	},
	{
		id: 3,
		name: 'MagFlow',
		imgUrl: new URL('@/assets/images/index/04_MagFlow.png', import.meta.url).href,
		imgUrl_s: new URL('@/assets/images/index/04_MagFlow_s.png', import.meta.url).href,
		path: 'MagFlow',
	},
	{
		id: 4,
		name: 'Future',
		imgUrl: new URL('@/assets/images/index/05_DreamFlow.png', import.meta.url).href,
		imgUrl_s: new URL('@/assets/images/index/05_DreamFlow_s.png', import.meta.url).href,
		path: 'Future',
	},
]);

const currentIdx = ref(0);
const handleSlideChange = (swiper) => {
	currentIdx.value = swiper.realIndex;
	// emit('slideChangeEvent', carouselImgs.value[currentIdx.value].path);
	emit('slideChangeEvent', currentIdx.value);
}

onMounted(async () => {})

</script>

<template>
	<div class="container">
		<swiper
			:modules="modules"
			:slides-per-view="1"
			:loop="true"
			effect="fade"
			:fadeEffect="{
				crossFade: true
			}"
			:autoplay="{
				delay: 3000,
				disableOnInteraction: false,
			}"
			@slideChange="handleSlideChange"
			class="swiper"
		>
			<swiper-slide v-for="(data, id) in carouselImgs" :key="data.id">
				<img :src="data.imgUrl" alt="product">
			</swiper-slide>
		</swiper>
	</div>
</template>

<style lang="scss" src="@/assets/scss/views/components/ZoomIn_Showcase.scss" scoped></style>
