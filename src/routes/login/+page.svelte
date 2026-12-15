<script lang="ts">
	const { form } = $props()
</script>

<svelte:head>
	<title>Log in · Repertorio</title>
</svelte:head>

<main class="panel">
	<h1 class="page-title">Log in</h1>

	{#if form?.error}
		<p class="error">{form.error}</p>
	{/if}

	<form class="form" method="POST">
		<label>
			Username or email
			<input name="username" required />
		</label>
		<label>
			Password
			<input name="password" type="password" required />
		</label>
		<button class="button">Log in</button>
	</form>

	<p class="muted">No account yet? <a href="/signup">Sign up</a></p>
</main>
