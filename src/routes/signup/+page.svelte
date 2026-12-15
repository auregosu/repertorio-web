<script lang="ts">
	const { form } = $props()
</script>

<svelte:head>
	<title>Sign up · Repertorio</title>
</svelte:head>

<main class="panel">
	<h1 class="page-title">Sign up</h1>

	{#if form?.error}
		<p class="error">{form.error}</p>
	{/if}

	<form class="form" method="POST">
		<label>
			Email
			<input name="email" type="email" required />
		</label>
		<label>
			Username
			<input name="username" required />
		</label>
		<label>
			Password
			<input name="password" type="password" minlength="8" required />
		</label>
		<button class="button">Sign up</button>
	</form>

	<p class="muted">Already have an account? <a href="/login">Log in</a></p>
</main>
