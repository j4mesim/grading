<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title: string;
		large?: boolean;
		left?: Snippet;
		right?: Snippet;
	}

	let { title, large = false, left, right }: Props = $props();
</script>

<header>
	<div class="side">{@render left?.()}</div>
	<h1 class:large>{title}</h1>
	<div class="side side-end">{@render right?.()}</div>
</header>

<style>
	header {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 12px 16px;
		padding-top: max(12px, env(safe-area-inset-top));
		background: white;
		border-bottom: 1px solid var(--gray-200);
		position: sticky;
		top: 0;
		z-index: 10;
	}

	h1 {
		flex: 1;
		font-size: 17px;
		font-weight: 600;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		text-align: center;
	}

	h1.large {
		font-size: 20px;
		font-weight: 700;
		letter-spacing: -0.3px;
		text-align: left;
	}

	.side {
		flex-shrink: 0;
		min-width: 64px;
	}

	.side-end {
		text-align: right;
	}
</style>
