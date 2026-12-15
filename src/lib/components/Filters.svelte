<!-- Used above the lists on the composers and works pages. It shows a search box and a tag dropdown (eras or work forms) that put the choice in the URL so the page reloads filtered. -->
<script lang="ts">
	import { page } from '$app/state'
	import type { Tag } from '#lib/types.ts'

	// A GET form: the search and the tag end up in the URL, and the page load passes them to the API
	let { placeholder, all, options }: { placeholder: string; all: string; options: Tag[] } = $props()
</script>

<form class="filters">
	<input
		type="search"
		name="q"
		aria-label="Search"
		{placeholder}
		value={page.url.searchParams.get('q') ?? ''}
	/>
	<select name="tag" aria-label={all} onchange={(e) => e.currentTarget.form?.requestSubmit()}>
		<option value="">{all}</option>
		{#each options as option}
			<option value={option.id} selected={page.url.searchParams.get('tag') === String(option.id)}>
				{option.name}
			</option>
		{/each}
	</select>
</form>
