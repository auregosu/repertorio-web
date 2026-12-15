<script lang="ts">
	import Filters from '#lib/components/Filters.svelte'
	import OpenToggle from '#lib/components/OpenToggle.svelte'
	import Pager from '#lib/components/Pager.svelte'
	import SortHeader from '#lib/components/SortHeader.svelte'

	const { data } = $props()
	const { items, ...paging } = $derived(data.works)
	const { movements } = $derived(data)
</script>

<svelte:head>
	<title>Works · Repertorio</title>
</svelte:head>

<main class="panel">
	<h1 class="page-title">Works</h1>

	<Filters placeholder="Search by title or composer" all="All tags" options={data.tags} />

	<div class="scroll">
		<table>
			<thead>
				<tr>
					<SortHeader sort="title" label="Title" fallback="title" />
					<SortHeader sort="composer" label="Composer" fallback="title" />
					<th>Number</th>
					<th>Tag</th>
					<SortHeader sort="year" label="Year" fallback="title" />
				</tr>
			</thead>
			<tbody>
				{#each items as work (work.id)}
					<tr>
						<td class="title">
							{#if work.movementCount}
								<OpenToggle id={work.id} />
							{/if}
							{work.title}
						</td>
						<td><a href="/composers/{work.composer.id}">{work.composer.shortName}</a></td>
						<td class="number">{work.number ?? ''}</td>
						<td class="tag">{work.tag ?? ''}</td>
						<td>{work.year ?? ''}</td>
					</tr>
					{#each movements[work.id] ?? [] as movement (movement.id)}
						<tr>
							<td class="title movement">{movement.title}</td>
							<td></td>
							<td class="number">{movement.number ?? ''}</td>
							<td class="tag">{movement.tag ?? ''}</td>
							<td>{movement.year ?? ''}</td>
						</tr>
					{/each}
				{/each}
			</tbody>
		</table>
	</div>

	{#if items.length === 0}
		<p class="empty">No works match.</p>
	{/if}

	<Pager {...paging} />
</main>

<style>
	.number {
		white-space: nowrap;
	}
</style>
