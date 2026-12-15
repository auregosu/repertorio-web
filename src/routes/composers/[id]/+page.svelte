<script lang="ts">
	import ComposerHeader from '#lib/components/ComposerHeader.svelte'
	import Pager from '#lib/components/Pager.svelte'
	import WorksTable from '#lib/components/WorksTable.svelte'

	const { data, form } = $props()
	const { composer, works, movements, lists } = $derived(data)
	const { bio, portrait } = $derived(composer)
</script>

<svelte:head>
	<title>{composer.name} · Repertorio</title>
</svelte:head>

<main class="panel">
	<ComposerHeader {composer} />

	{#if form?.error}
		<p class="error">{form.error}</p>
	{/if}

	<WorksTable {composer} works={works.items} {movements} {lists} />
	<Pager page={works.page} limit={works.limit} total={works.total} />

	{#if bio || portrait}
		<footer>
			{#if bio}
				Biography{#if bio.sourceUrl}: <a href={bio.sourceUrl}>source</a>{/if}{#if bio.license}, {bio.license}{/if}.
			{/if}
			{#if portrait}
				Portrait: {portrait.author ?? 'unknown author'}{#if portrait.license}, {#if portrait.licenseUrl}<a href={portrait.licenseUrl}>{portrait.license}</a>{:else}{portrait.license}{/if}{/if}{#if portrait.sourceUrl}, <a href={portrait.sourceUrl}>source</a>{/if}.
			{/if}
		</footer>
	{/if}
</main>

<style>
	footer {
		margin-top: 40px;
		padding-top: 12px;
		border-top: 1px solid var(--border);
		color: var(--text-muted);
		font-size: 14px;
		font-style: italic;
	}
</style>
