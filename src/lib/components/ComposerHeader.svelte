<!-- Used at the top of the composer page (/composers/[id]). It shows the composer's name, years, biography and portrait, plus the progress bar of how many of their works the user has heard when logged in. -->
<script lang="ts">
	import type { ComposerDetail } from '#lib/types.ts'
	import { years } from '#lib/util.ts'

	let { composer }: { composer: ComposerDetail } = $props()

	const { bio, portrait, heardCount, totalWorks } = $derived(composer)
	const percent = $derived(totalWorks ? Math.round(((heardCount ?? 0) / totalWorks) * 100) : 0)
</script>

<div class="header">
	<div class="about">
		<h1>{composer.name}</h1>
		<div class="dates">{years(composer)}</div>
		{#if bio}
			<p>{bio.text}</p>
			{#if bio.sourceUrl}
				<div class="source"><a href={bio.sourceUrl}>Read more</a></div>
			{/if}
		{/if}
	</div>

	<aside>
		{#if portrait}
			<img src={portrait.url} alt="Portrait of {composer.name}" />
		{/if}

		<!-- heardCount is null when logged out -->
		{#if heardCount !== null}
			<div class="progress-label">
				<strong>{percent}% heard</strong>
				<span>{heardCount} of {totalWorks}</span>
			</div>
			<div
				class="progress"
				role="progressbar"
				aria-label="Works heard"
				aria-valuenow={percent}
				aria-valuemin="0"
				aria-valuemax="100"
			>
				<div style:width="{percent}%"></div>
			</div>
		{/if}
	</aside>
</div>

<style>
	.header {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-start;
		gap: 40px;
	}

	.about {
		flex: 999 1 380px;
		min-width: 0;
	}

	aside {
		flex: 1 1 240px;
		max-width: 280px;
	}

	h1 {
		margin: 0;
		font-size: 50px;
		font-weight: 500;
		line-height: 1.05;
		font-variant-caps: small-caps;
		letter-spacing: 0.04em;
	}

	.dates {
		margin-top: 8px;
		padding-bottom: 14px;
		border-bottom: 1px solid var(--brass);
		color: var(--accent);
		font-size: 21px;
		font-style: italic;
	}

	p {
		margin: 24px 0 10px;
		font-size: 20px;
		line-height: 1.6;
	}

	.source,
	.progress-label span {
		color: var(--text-muted);
		font-style: italic;
	}

	.source {
		font-size: 15px;
	}

	img {
		display: block;
		width: 100%;
		aspect-ratio: 306 / 356;
		object-fit: cover;
		border: 2px solid #8a6d42;
		filter: sepia(0.2) brightness(0.92);
		box-shadow:
			0 -14px 40px rgba(232, 180, 100, 0.25),
			0 18px 30px rgba(0, 0, 0, 0.6);
	}

	.progress-label {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 8px;
		margin-top: 16px;
	}

	strong {
		font-size: 28px;
		font-weight: 500;
	}

	.progress {
		height: 4px;
		margin-top: 8px;
		background: var(--wood-light);
	}

	.progress div {
		height: 100%;
		background: var(--accent);
		box-shadow: 0 0 8px rgba(201, 164, 106, 0.7);
	}
</style>
