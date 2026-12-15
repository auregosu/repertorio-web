<!-- Used once, in the root layout, behind all page content. It shows the slowly scrolling music staff and the soft glow behind the page frame. -->
<div class="glow" aria-hidden="true"></div>
<div class="staff" aria-hidden="true"></div>

<style>
	.glow,
	.staff {
		position: absolute;
		left: 0;
		right: 0;
		pointer-events: none;
	}

	.glow {
		top: 0;
		bottom: 0;
		background: radial-gradient(
			ellipse 800px 650px at 50% 330px,
			rgba(255, 255, 255, 0.1),
			rgba(255, 255, 255, 0.03) 55%,
			transparent 100%
		);
	}

	.staff {
		top: 150px;
		height: 600px;
		opacity: 0.8;
		background: url('/staff.svg') repeat-x 0 0 / 3840px 600px;
		animation: scroll 110s linear infinite;
	}

	@keyframes scroll {
		to {
			background-position-x: -3840px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.staff {
			animation: none;
		}
	}
</style>
