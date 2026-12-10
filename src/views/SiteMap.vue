<template>
	<div class="siteMap">
		<router-link to="/">首頁</router-link>
		<router-link to="/About">內頁-依和簡介</router-link>
		<router-link to="/Showcase">內頁-產品展示間</router-link>
		<router-link class="b" to="/">內頁-經銷商據點</router-link>
		<router-link class="b" to="/">內頁-團隊介紹</router-link>
		<router-link to="/Contact">內頁-聯絡我們</router-link>
		<router-link class="b" to="/">內頁-影音專區</router-link>
	</div>
</template>

<script setup></script>

<style lang="scss" scoped>
.siteMap {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	height: 100vh;
	background: linear-gradient(
		to bottom,
		rgba(200, 217, 250, 1) 0%,
		rgba(0, 117, 190, 0.5) 29%,
		rgba(0, 117, 190, 1) 100%
	);

  .b{
    color: #555f64;
    pointer-events: none;
  }
}
</style>
