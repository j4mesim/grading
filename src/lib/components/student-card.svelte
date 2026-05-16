<script lang="ts">
	import { store } from '$lib/store.svelte';
	import { SCORES } from '$lib/types';

	let { student }: { student: string } = $props();
	let score = $derived(store.current?.grades[student] ?? null);
	let cardBg = $derived(score !== null ? SCORES[score].bg : 'white');
</script>

<div class="card" style="background: {cardBg}">
	<span class="student-name">{student}</span>
	<div class="btns">
		{#each SCORES as s (s.value)}
			<button
				class="btn"
				class:selected={score === s.value}
				style="--c: {s.color}"
				onclick={() => store.toggleGrade(student, s.value)}
			>
				{s.value}
			</button>
		{/each}
	</div>
</div>

<style>
	.card {
		display: flex;
		align-items: center;
		padding: 0 14px;
		height: 62px;
		border-radius: 12px;
		margin-bottom: 8px;
		box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
		transition: background 0.15s ease;
		gap: 10px;
	}

	/* .student-name comes from app.css */

	.btns {
		display: flex;
		gap: 6px;
		flex-shrink: 0;
	}

	.btn {
		width: 46px;
		height: 40px;
		border: 1.5px solid var(--gray-200);
		border-radius: 9px;
		background: white;
		font-size: 16px;
		font-weight: 700;
		color: var(--gray-400);
		cursor: pointer;
		transition: all 0.1s;
		font-family: inherit;
	}

	.btn:active {
		transform: scale(0.9);
	}

	.btn.selected {
		background: var(--c);
		border-color: var(--c);
		color: white;
	}
</style>
