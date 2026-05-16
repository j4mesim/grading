<script lang="ts">
	import { store } from '$lib/store.svelte';
	import { gradeInfo } from '$lib/utils';
	import type { Assignment } from '$lib/types';

	let { assignment }: { assignment: Assignment } = $props();
	let info = $derived(gradeInfo(assignment.grades));
</script>

<button class="row" onclick={() => store.viewSummary(assignment.id)}>
	<div class="top">
		<span class="name">{assignment.name}</span>
		<span class="date">{assignment.date}</span>
	</div>
	<div class="chips">
		<span class="chip red">{info.zero} &times; 0</span>
		<span class="chip amber">{info.one} &times; 1</span>
		<span class="chip green">{info.two} &times; 2</span>
		{#if info.ungraded > 0}
			<span class="chip gray">{info.ungraded} missing</span>
		{/if}
	</div>
</button>

<style>
	.row {
		width: 100%;
		background: white;
		border: none;
		border-radius: 12px;
		padding: 12px 14px;
		margin-bottom: 8px;
		text-align: left;
		cursor: pointer;
		box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
		font-family: inherit;
		transition: transform 0.1s;
	}

	.row:active {
		transform: scale(0.99);
	}

	.top {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		margin-bottom: 6px;
	}

	.name {
		font-size: 16px;
		font-weight: 600;
		color: var(--gray-900);
	}

	.date {
		font-size: 13px;
		color: var(--gray-500);
		flex-shrink: 0;
		margin-left: 8px;
	}

	.chips {
		display: flex;
		gap: 6px;
		flex-wrap: wrap;
	}

	.chip {
		font-size: 12px;
		font-weight: 600;
		padding: 2px 8px;
		border-radius: 100px;
	}

	.chip.red {
		background: var(--bg-score-0);
		color: var(--score-0);
	}

	.chip.amber {
		background: var(--bg-score-1);
		color: var(--score-1);
	}

	.chip.green {
		background: var(--bg-score-2);
		color: var(--score-2);
	}

	.chip.gray {
		background: var(--gray-100);
		color: var(--gray-500);
	}
</style>
