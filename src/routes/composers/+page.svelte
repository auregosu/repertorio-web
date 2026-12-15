<script lang="ts">
	import Filters from '#lib/components/Filters.svelte'
	import Pager from '#lib/components/Pager.svelte'
	import { years } from '#lib/util.ts'

	const { data } = $props()
	const { items, ...paging } = $derived(data.composers)
</script>

<svelte:head>
	<title>Composers · Repertorio</title>
</svelte:head>

<main class="panel">
	<h1 class="page-title">Composers</h1>

	<Filters placeholder="Search composers" all="All eras" options={data.eras} />

	<div class="grid">
		{#each items as composer (composer.id)}
			<a class="card" href="/composers/{composer.id}">
				<span class="portrait" aria-hidden="true">
					{#if composer.portraitUrl}
						<img src={composer.portraitUrl} alt="" />
					{:else}
						{composer.shortName[0]}
					{/if}
				</span>
				<span class="name">{composer.shortName}</span>
				<span class="years">{years(composer)}</span>
				<span class="era">{composer.tags.map((tag) => tag.name).join(' · ')}</span>
			</a>
		{:else}
			<p class="empty">No composers match.</p>
		{/each}
	</div>

	<Pager {...paging} />
</main>

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
		gap: 16px;
	}

	.card {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 6px;
		padding: 20px 12px;
		border: 1px solid var(--border);
		color: var(--text);
		text-align: center;
		text-decoration: none;
		transition: transform 0.2s;
	}

	.card:hover {
		transform: translateY(-4px);
	}

	.portrait {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 88px;
		height: 88px;
		overflow: hidden;
		border: 1px solid var(--brass);
		border-radius: 50%;
		color: var(--accent);
		font-size: 36px;
	}

	.portrait img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.name {
		font-size: 24px;
	}

	.years {
		color: var(--text-muted);
		font-style: italic;
	}

	.era {
		color: var(--accent);
		font-size: 15px;
		font-variant-caps: all-small-caps;
		letter-spacing: 0.1em;
	}
</style>
