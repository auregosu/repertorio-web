<script lang="ts">
	import favicon from '#lib/assets/favicon.svg'
	import type { LayoutProps } from './$types'
	import '../app.css'
	import NavBar from '#lib/components/NavBar.svelte'
	import StaffBackground from '#lib/components/StaffBackground.svelte'

	let { children, data }: LayoutProps = $props()
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="page">
	<StaffBackground />
	<NavBar user={data.user} />
	{@render children()}
</div>

<style>
	.page {
		position: relative;
		min-height: 100vh;
		overflow: hidden;
	}
</style>
