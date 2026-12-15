<!-- Used below the lists on the composers, works and composer pages. It shows Previous and Next links with the current page number, and nothing when there is only one page. -->
<script lang="ts">
	import { page as current } from '$app/state'
	import { withParams } from '#lib/util.ts'

	let { page, limit, total }: { page: number; limit: number; total: number } = $props()

	const pages = $derived(Math.ceil(total / limit))
</script>

{#if pages > 1}
	<nav aria-label="Pages">
		{#if page > 1}
			<a href={withParams(current.url, { page: page - 1 })}>Previous</a>
		{:else}
			<span></span>
		{/if}
		<span>Page {page} of {pages}</span>
		{#if page < pages}
			<a href={withParams(current.url, { page: page + 1 })}>Next</a>
		{:else}
			<span></span>
		{/if}
	</nav>
{/if}

<style>
	nav {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-top: 16px;
		color: var(--text-muted);
	}
</style>
