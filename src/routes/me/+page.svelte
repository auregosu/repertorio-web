<script lang="ts">
	const { data, form } = $props()
</script>

<svelte:head>
	<title>Your lists · Repertorio</title>
</svelte:head>

<main class="panel">
	{#if data.user && data.lists}
		<h1 class="page-title">Welcome {data.user.username}!</h1>

		<h2 class="subtitle">Your lists</h2>
		<ul>
			{#each data.lists as list (list.id)}
				<li>{list.name}</li>
			{/each}
		</ul>

		<h2 class="subtitle">Create a new list</h2>
		{#if form?.error}
			<p class="error">{form.error}</p>
		{/if}
		<form class="filters" method="POST">
			<input name="listName" placeholder="List name" required />
			<button class="button">Create list</button>
		</form>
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
</style>
