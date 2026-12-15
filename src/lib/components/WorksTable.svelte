<!-- Used on the composer page (/composers/[id]) below the header. It shows the composer's works with catalogue tabs, sortable columns, a tag filter and a toggle that shows a work's movements, and, when logged in, buttons to mark a work as pending, heard or liked, add it to a list (and remove it again) or log a listen. -->
<script lang="ts">
	import { enhance, type SubmitFunction } from '$app/forms'
	import { goto } from '$app/navigation'
	import { page } from '$app/state'
	import OpenToggle from '#lib/components/OpenToggle.svelte'
	import SortHeader from '#lib/components/SortHeader.svelte'
	import type { ComposerDetail, ComposerWork, List } from '#lib/types.ts'
	import { withParams } from '#lib/util.ts'

	// `lists` is null when logged out, and then there are no buttons
	// `movements` has the movements of the works listed in the URL's `open` (?open=3,7)
	let {
		composer,
		works,
		movements,
		lists,
	}: {
		composer: ComposerDetail
		works: ComposerWork[]
		movements: Record<number, ComposerWork[]>
		lists: List[] | null
	} = $props()

	// The tab is a catalogue id, or "all". Without one the API uses the primary catalogue.
	const catalogue = $derived(page.url.searchParams.get('catalogue') ?? String(composer.primaryCatalogueId ?? 'all'))
	// An action form posts to "?/name", the rest of the query keeps the sort and filters of the page
	const action = (name: string) => `?/${name}&${page.url.searchParams}`
	const closeMenu: SubmitFunction = ({ formElement }) => {
		formElement.closest('details')?.removeAttribute('open')
	}
	const tabs = $derived([
		...composer.catalogues.map(({ id, name }) => ({ value: String(id), label: name })),
		{ value: 'all', label: 'All works' },
	])
</script>

{#if composer.catalogues.length}
	<div class="tabs">
		{#each tabs as { value, label }}
			<a
				href={withParams(page.url, { catalogue: value, tag: null, page: null, open: null })}
				aria-current={catalogue === value ? 'page' : undefined}
			>
				{label}
			</a>
		{/each}
	</div>
{/if}

{#snippet row(work: ComposerWork, isMovement: boolean)}
	<tr>
		<td class="number">
			{#if work.movementCount}
				<OpenToggle id={work.id} />
			{/if}
			{work.number ?? ''}
		</td>
		<td class="title" class:movement={isMovement}>{work.title}</td>
		<td class="muted">{work.nickname ?? '—'}</td>
		<td class="tag">{work.tag ?? ''}</td>
		<td>{work.year ?? ''}</td>
		{#if lists}
			<td class="actions">
				<!-- Pending button -->
				<form method="POST" action={action('mark')} use:enhance>
					<input type="hidden" name="workId" value={work.id} />
					<input type="hidden" name="flag" value="pending" />
					<input type="hidden" name="value" value={String(!work.pending)} />
					<button class="icon" title="Mark as pending" aria-label="Mark as pending" aria-pressed={work.pending}>
						<svg aria-hidden="true" viewBox="0 0 24 24" stroke-width="2">
							<circle cx="12" cy="12" r="9" />
							<path d="M12 7v5l3 2" />
						</svg>
					</button>
				</form>
				<!-- Heard button -->
				<form method="POST" action={action('mark')} use:enhance>
					<input type="hidden" name="workId" value={work.id} />
					<input type="hidden" name="flag" value="heard" />
					<input type="hidden" name="value" value={String(!work.heard)} />
					<button class="icon" title="Mark as heard" aria-label="Mark as heard" aria-pressed={work.heard}>
						<svg aria-hidden="true" viewBox="0 0 24 24" stroke-width="3">
							<path d="M4 12l5 5L20 6" />
						</svg>
					</button>
				</form>
				<!-- Liked button -->
				<form method="POST" action={action('mark')} use:enhance>
					<input type="hidden" name="workId" value={work.id} />
					<input type="hidden" name="flag" value="liked" />
					<input type="hidden" name="value" value={String(!work.liked)} />
					<button class="icon" title="Mark as liked" aria-label="Mark as liked" aria-pressed={work.liked}>
						<svg aria-hidden="true" viewBox="0 0 24 24" stroke-width="2">
							<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
						</svg>
					</button>
				</form>
				<!-- Log button -->
				<form method="POST" action={action('log')} use:enhance>
					<input type="hidden" name="workId" value={work.id} />
					<button
						class="icon log"
						title="Log a listen"
						aria-label="Log a listen{work.logCount ? ` (logged ${work.logCount} times)` : ''}"
					>
						<svg aria-hidden="true" viewBox="0 0 24 24" stroke-width="2">
							<path d="M4 20h4L19 9l-4-4L4 16z M14 6l4 4" />
						</svg>
						{#if work.logCount}
							<span class="count">{work.logCount}</span>
						{/if}
					</button>
				</form>
				<!-- Add to list button -->
				<details class="picker">
					<summary class="icon" class:active={work.listIds?.length} title="Add to list" aria-label="Add to list">
						<svg aria-hidden="true" viewBox="0 0 24 24" stroke-width="2.5">
							<path d="M12 5v14M5 12h14" />
						</svg>
					</summary>
					<div class="menu">
						{#each lists as list (list.id)}
							<!-- the check mark shows the lists the work is in, clicking toggles it -->
							<form method="POST" action={action('list')} use:enhance={closeMenu}>
								<input type="hidden" name="workId" value={work.id} />
								<input type="hidden" name="listId" value={list.id} />
								{#if work.listIds?.includes(list.id)}
									<input type="hidden" name="remove" value="1" />
								{/if}
								<button aria-pressed={work.listIds?.includes(list.id)}>
									<span class="check">{work.listIds?.includes(list.id) ? '✓' : ''}</span>
									{list.name}
								</button>
							</form>
						{:else}
							<p class="muted">No lists yet. Create one on your <a href="/me">profile</a>.</p>
						{/each}
					</div>
				</details>
			</td>
		{/if}
	</tr>
{/snippet}

<div class="scroll">
	<table>
		<thead>
			<tr>
				<SortHeader sort="number" label="No." fallback="number" />
				<SortHeader sort="title" label="Name" fallback="number" />
				<th>Nick</th>
				<th>
					<select
						aria-label="Filter by tag"
						value={page.url.searchParams.get('tag') ?? ''}
						onchange={(e) =>
							goto(withParams(page.url, { tag: e.currentTarget.value || null, page: null, open: null }))}
					>
						<option value="">Tags</option>
						{#each composer.formTags as tag}
							<option value={String(tag.id)}>{tag.name}</option>
						{/each}
					</select>
				</th>
				<SortHeader sort="year" label="Year" fallback="number" />
			</tr>
		</thead>
		<tbody>
			{#each works as work (work.id)}
				{@render row(work, false)}
				{#each movements[work.id] ?? [] as movement (movement.id)}
					{@render row(movement, true)}
				{/each}
			{:else}
				<tr>
					<td colspan={lists ? 6 : 5} class="muted">No works here.</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>

<style>
	.tabs {
		display: flex;
		gap: 4px;
		margin-top: 44px;
		border-bottom: 2px solid var(--brass);
	}

	.tabs a {
		display: flex;
		align-items: center;
		height: 44px;
		padding: 0 28px;
		clip-path: polygon(10px 0, calc(100% - 10px) 0, 100% 100%, 0 100%);
		background: var(--wood-light);
		color: var(--text);
		font-size: 18px;
		text-decoration: none;
	}

	.tabs a[aria-current] {
		background: var(--text);
		color: var(--wood);
		font-weight: 600;
	}

	.scroll {
		margin-top: 16px;
	}

	table {
		min-width: 680px;
	}

	th {
		height: 44px;
		padding-block: 0;
	}

	td {
		padding: 8px;
	}

	.number {
		white-space: nowrap;
	}

	/* looks like the other headings, the open list keeps the dark background */
	select {
		height: 44px;
		border: 0;
		background: transparent;
		color: var(--accent);
		font-variant-caps: inherit;
		letter-spacing: inherit;
	}

	option {
		background: var(--wood);
	}

	.actions {
		width: 156px;
		padding-inline: 0;
		text-align: right;
		white-space: nowrap;
	}

	.actions > form,
	.picker {
		display: inline-block;
		margin-left: 4px;
		vertical-align: middle;
	}

	.icon {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 44px;
		height: 44px;
		border: 1px solid #8a6d42;
		border-radius: 2px;
		/* the highlight is a background that grows from the centre */
		background: linear-gradient(var(--brass), var(--brass)) center / 0% 0% no-repeat;
		color: var(--accent);
		list-style: none;
		cursor: pointer;
		transition:
			background-size 0.25s,
			color 0.25s;
	}

	.icon::-webkit-details-marker {
		display: none;
	}

	.icon[aria-pressed='true'],
	.icon.active {
		background-size: 100% 100%;
		color: #1a110a;
	}

	.picker {
		position: relative;
		text-align: left;
	}

	.menu {
		position: absolute;
		top: 48px;
		right: 0;
		z-index: 1;
		display: flex;
		flex-direction: column;
		min-width: 190px;
		margin: 0;
		padding: 6px 0;
		border: 1px solid var(--brass);
		background: var(--wood);
		box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
	}

	.menu form {
		display: contents;
	}

	.menu p {
		margin: 0;
		padding: 8px 14px;
	}

	.check {
		display: inline-block;
		width: 1.2em;
	}

	.menu button {
		padding: 8px 14px;
		border: 0;
		background: none;
		color: var(--text);
		text-align: left;
	}

	.menu button:hover {
		background: var(--wood-light);
	}

	.log {
		position: relative;
	}

	.count {
		position: absolute;
		top: -6px;
		right: -6px;
		min-width: 18px;
		padding: 0 4px;
		border-radius: 9px;
		background: var(--accent);
		color: #1a110a;
		font-size: 12px;
		line-height: 18px;
	}

	svg {
		width: 18px;
		height: 18px;
		fill: none;
		stroke: currentColor;
	}
</style>
