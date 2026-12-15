<!-- Used once, in the root layout, so it appears at the top of every page. It shows the Repertorio logo, the Composers and Works links, and either a Log in button or the user's avatar linking to /me. -->
<script lang="ts">
	import { page } from '$app/state'
	import type { User } from '#lib/types.ts'

	const links = [
		{ href: '/composers', label: 'Composers' },
		{ href: '/works', label: 'Works' },
	]

	let { user }: { user?: User } = $props()
</script>

<header class="panel">
	<a class="brand" href="/">
		<span class="logo" aria-hidden="true">R</span>
		<span class="name">Repertorio</span>
	</a>

	<div class="account">
		{#if user}
			<a class="avatar" href="/me" aria-label="Your profile">
				{#if user.avatarUrl}
					<img src={user.avatarUrl} alt="" />
				{:else}
					{user.username[0].toUpperCase()}
				{/if}
			</a>
		{:else}
			<a class="button" href="/login">Log in</a>
		{/if}
	</div>

	<nav>
		{#each links as { href, label }}
			<a {href} aria-current={page.url.pathname.startsWith(href) ? 'page' : undefined}>
				{label}
			</a>
		{/each}
	</nav>
</header>

<style>
	header {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
		align-items: center;
		gap: 12px;
		padding: 14px 24px;
		border-top: 0;
		box-shadow: 0 10px 30px rgba(0, 0, 0, 0.65);
	}

	a {
		color: var(--text);
		text-decoration: none;
	}

	.brand {
		justify-self: start;
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.logo,
	.avatar {
		display: flex;
		flex: none;
		align-items: center;
		justify-content: center;
		width: 42px;
		height: 42px;
		overflow: hidden;
		border: 1px solid var(--brass);
		border-radius: 50%;
		font-size: 22px;
	}

	.logo {
		color: var(--accent);
	}

	.avatar img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.name {
		font-size: clamp(20px, 4vw, 32px);
		font-variant-caps: small-caps;
		letter-spacing: 0.06em;
	}

	nav {
		display: flex;
		justify-content: flex-end;
		gap: clamp(12px, 2.5vw, 28px);
	}

	/* the underline is a background line that grows from the middle */
	nav a {
		padding: 10px 0;
		background: linear-gradient(var(--brass), var(--brass)) center bottom / 0% 2px no-repeat;
		transition: background-size 0.25s;
		font-size: 21px;
		font-variant-caps: all-small-caps;
		letter-spacing: 0.12em;
		white-space: nowrap;
	}

	nav a:hover,
	nav a[aria-current] {
		background-size: 100% 2px;
	}

	/* phones: logo on its own row */
	@media (max-width: 600px) {
		header {
			grid-template-columns: 1fr 1fr;
		}

		.brand {
			grid-column: 1 / -1;
			justify-self: center;
		}

		.account {
			justify-self: start;
		}
	}
</style>
