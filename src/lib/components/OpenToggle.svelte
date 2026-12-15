<!-- Used in the works tables (composer page, works page, favorites window) on the left of a work that has movements. A link that opens or closes the work: the open works are in the URL (?open=3,7), so the movements are loaded with the page. -->
<script lang="ts">
	import { page } from '$app/state'
	import { openIds, toggleOpen } from '#lib/util.ts'

	let { id }: { id: number } = $props()
</script>

<a
	href={toggleOpen(page.url, id)}
	data-sveltekit-noscroll
	data-sveltekit-keepfocus
	aria-expanded={openIds(page.url).includes(id)}
	aria-label="Show the movements"
>
	<svg aria-hidden="true" viewBox="0 0 24 24" stroke-width="2.5"><path d="M9 6l6 6-6 6" /></svg>
</a>

<style>
	a {
		display: inline-flex;
		width: 24px;
		height: 24px;
		margin-right: 4px;
		vertical-align: middle;
		align-items: center;
		justify-content: center;
	}

	svg {
		width: 16px;
		height: 16px;
		fill: none;
		stroke: currentColor;
		transition: transform 0.2s;
	}

	a[aria-expanded='true'] svg {
		transform: rotate(90deg);
	}
</style>
