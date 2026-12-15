<script lang="ts">
	import WorkPicker from '#lib/components/WorkPicker.svelte'

	const { data, form } = $props()
</script>

<svelte:head>
	<title>Your lists · Repertorio</title>
</svelte:head>

<main class="panel">
	{#if data.user && data.lists}
		<h1 class="page-title">Welcome {data.user.username}!</h1>
		{#if form?.error}
			<p class="error">{form.error}</p>
		{/if}

		<h2 class="subtitle">Favorite works</h2>
		<ol class="slots">
			{#each [1, 2, 3, 4] as slot}
				{@const favorite = data.favorites.find((favorite) => favorite.position === slot)}
				<li>
					{#if favorite}
						<div class="filled">
							<span>
								{favorite.work.title}
								<span class="muted">{favorite.work.composer.shortName}{favorite.work.number ? ` · ${favorite.work.number}` : ''}</span>
							</span>
							<form method="POST" action="?/removeFavorite">
								<input type="hidden" name="slot" value={slot} />
								<button class="button">Remove</button>
							</form>
						</div>
					{:else}
						<a class="button" href="?slot={slot}">Add a work</a>
					{/if}
				</li>
			{/each}
		</ol>

		<h2 class="subtitle">Your lists</h2>
		<ul>
			{#each data.lists as list (list.id)}
				<li>{list.name}</li>
			{/each}
		</ul>

		<h2 class="subtitle">Create a new list</h2>
		<form class="filters" method="POST" action="?/createList">
			<input name="listName" placeholder="List name" required />
			<button class="button">Create list</button>
		</form>

		<WorkPicker slot={data.picker?.slot ?? 0} works={data.picker?.works ?? null} movements={data.picker?.movements ?? {}} />
	{:else}
		<h1 class="page-title">You're not logged in</h1>
		<p><a href="/login">Log in</a> to see your lists.</p>
	{/if}
</main>

<style>
	.subtitle {
		margin: 40px 0 16px;
		font-size: 28px;
		font-weight: 500;
	}

	/* a slot is a numbered row, empty slots show the button to fill them */
	.slots {
		margin: 0;
		padding-left: 28px;
	}

	.slots li {
		padding: 8px 0;
	}

	.filled {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
	}

	.muted {
		color: var(--text-muted);
	}
</style>
