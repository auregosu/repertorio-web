<!-- Used for the sortable column headings of the works page and the composer works table. It shows the column name with an arrow for the current direction, and links to the same page sorted by that column. -->
<script lang="ts">
	import { page } from '$app/state'
	import { withParams } from '#lib/util.ts'

	// `fallback` is the sort the API uses when the URL has none
	let { sort, label, fallback }: { sort: string; label: string; fallback: string } = $props()

	const active = $derived((page.url.searchParams.get('sort') ?? fallback) === sort)
	const ascending = $derived((page.url.searchParams.get('dir') ?? 'asc') === 'asc')
</script>

<th aria-sort={!active ? 'none' : ascending ? 'ascending' : 'descending'}>
	<a href={withParams(page.url, { sort, dir: active && ascending ? 'desc' : 'asc', page: null })}>
		{label}
		<span aria-hidden="true">{!active ? '↕' : ascending ? '▲' : '▼'}</span>
	</a>
</th>

<style>
	a {
		color: inherit;
		text-decoration: none;
		white-space: nowrap;
	}
</style>
