<!-- Used on /me. A small window to browse works and choose one for a favorite slot. It is a <dialog> that is closed until the URL has a slot (/me?slot=2&q=bach), so the search is a plain GET form and the results come from the page's load function. -->
<script lang="ts">
	import { goto } from '$app/navigation'
	import { page as current } from '$app/state'
	import OpenToggle from '#lib/components/OpenToggle.svelte'
	import Pager from '#lib/components/Pager.svelte'
	import type { ComposerWork, Page, WorkSummary } from '#lib/types.ts'

	// `movements` has the movements of the works open in the URL's `open` (?open=3,7)
	let {
		slot,
		works,
		movements,
	}: { slot: number; works: Page<WorkSummary> | null; movements: Record<number, ComposerWork[]> } = $props()

	let dialog: HTMLDialogElement

	// Open while there are results to show. Escape closes it and leaves the page without the slot.
	$effect(() => {
		if (works && !dialog.open) dialog.showModal()
		if (!works && dialog.open) dialog.close()
	})

	const { items, ...paging } = $derived(works ?? { items: [], page: 1, limit: 8, total: 0 })
</script>

<dialog bind:this={dialog} onclose={() => works && goto('/me')} aria-label="Choose a favorite work">
	<h2>Favorite work {slot}</h2>

	<form class="filters" method="GET">
		<input type="hidden" name="slot" value={slot} />
		<input name="q" value={current.url.searchParams.get('q') ?? ''} placeholder="Search by title or composer" />
		<button class="button">Search</button>
	</form>

	{#snippet choose(workId: number)}
		<form method="POST" action="?/setFavorite">
			<input type="hidden" name="slot" value={slot} />
			<input type="hidden" name="workId" value={workId} />
			<button class="button">Choose</button>
		</form>
	{/snippet}

	<ul>
		{#each items as work (work.id)}
			<li>
				<span>
					{#if work.movementCount}
						<OpenToggle id={work.id} />
					{/if}
					{work.title}
					<span class="muted">{work.composer.shortName}{work.number ? ` · ${work.number}` : ''}</span>
				</span>
				{@render choose(work.id)}
			</li>
			{#each movements[work.id] ?? [] as movement (movement.id)}
				<li class="movement">
					<span>{movement.title}</span>
					{@render choose(movement.id)}
				</li>
			{/each}
		{:else}
			<li class="muted">No works match.</li>
		{/each}
	</ul>

	<Pager {...paging} />

	<p><a href="/me">Cancel</a></p>
</dialog>

<style>
	dialog {
		width: min(640px, 92vw);
		padding: 24px;
		border: 1px solid var(--brass);
		background: var(--wood);
		color: var(--text);
	}

	dialog::backdrop {
		background: rgba(0, 0, 0, 0.7);
	}

	h2 {
		margin: 0 0 16px;
		font-size: 28px;
		font-weight: 500;
	}

	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	li {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 8px 0;
		border-bottom: 1px solid var(--border);
	}

	li .button {
		padding: 4px 14px;
		font-size: 17px;
	}

	/* the movements of an open work are indented under it */
	li.movement {
		padding-left: 28px;
		color: var(--text-muted);
	}

	.muted {
		color: var(--text-muted);
	}
</style>
