<template>
	<div class="carousel">

    <div class="arrow_up" @click="slidePrev">
      <img src="@/assets/images/icon/silderArrow_up_w.svg" alt="arrow_up">
    </div>

		<div class="productBox">
			<div
				v-for="(data, id) in carouselImgs"
				:key="data.id"
				class="imgBox"
				:class="{ focus: id === props.productFocus, future: data.id === 4 }"
				@click="slideTo(id)"
			>
				<img :src="data.imgUrl_s" alt="product">
			</div>
		</div>

    <div class="arrow_down" @click="slideNext">
      <img src="@/assets/images/icon/silderArrow_down_w.svg" alt="arrow_down">
    </div>

	</div>
</template>

<script setup>

import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const props = defineProps({
  productFocus: {
    type: Number,
  },
});

const emit = defineEmits(['changeProduct']);
const carouselImgs = ref([
	{
		id: 0,
		name: 'SECP(Special Edition,SE)',
		imgUrl: new URL('@/assets/images/index/01_SECP(Special Edition,SE).png', import.meta.url).href,
		imgUrl_s: new URL('@/assets/images/index/01_SECP(Special Edition,SE)_s.png', import.meta.url).href,
	},
	{
		id: 1,
		name: 'SECP(Lite)',
		imgUrl: new URL('@/assets/images/index/02_SECP(Lite).png', import.meta.url).href,
		imgUrl_s: new URL('@/assets/images/index/02_SECP(Lite)_s.png', import.meta.url).href,
	},
	{
		id: 2,
		name: 'SECP',
		imgUrl: new URL('@/assets/images/index/03_SECP.png', import.meta.url).href,
		imgUrl_s: new URL('@/assets/images/index/03_SECP_s.png', import.meta.url).href,
	},
	{
		id: 3,
		name: 'MagFlow',
		imgUrl: new URL('@/assets/images/index/04_MagFlow.png', import.meta.url).href,
		imgUrl_s: new URL('@/assets/images/index/04_MagFlow_s.png', import.meta.url).href,
	},
	{
		id: 4,
		name: 'Future',
		imgUrl: new URL('@/assets/images/index/05_DreamFlow.png', import.meta.url).href,
		imgUrl_s: new URL('@/assets/images/index/05_DreamFlow_s.png', import.meta.url).href,
	},
]);


onMounted(() => {

})

// 自定義按鈕: 向上滑動
const slidePrev = () => {
  emit('changeProduct', props.productFocus === 0 ? 4 : props.productFocus - 1);
};

// 自定義按鈕: 向下滑動
const slideNext = () => {
  emit('changeProduct', props.productFocus === 4 ? 0 : props.productFocus + 1);
};

// 指定產品:
const slideTo = (id) => {
  emit('changeProduct', id);
}

</script>

<style lang="scss" src="@/assets/scss/views/components/carouselNavigation.scss" scoped></style>