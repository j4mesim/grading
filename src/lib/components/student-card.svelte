<script lang="ts">
	import { store } from '$lib/store.svelte';
	import { scoreBg, scoreColor } from '$lib/utils';

	let { student }: { student: string } = $props();

	let score = $derived(store.current?.grades[student] ?? null);
	let maxScore = $derived(store.current?.maxScore ?? 2);
	let useButtons = $derived(maxScore <= 5);
	let bg = $derived(scoreBg(score, maxScore));
	let buttons = $derived(Array.from({ length: maxScore + 1 }, (_, i) => i));

	function handleInput(e: Event) {
		const input = e.target as HTMLInputElement;
		if (input.value === '') {
			store.setGrade(student, null);
			return;
		}
		const val = parseInt(input.value);
		if (!isNaN(val)) {
			const clamped = Math.min(maxScore, Math.max(0, val));
			store.setGrade(student, clamped);
			if (clamped !== val) input.value = String(clamped);
		}
	}
</script>

<div class="card" style="background: {bg}">
	<span class="student-name">{student}</span>

	{#if useButtons}
		<div class="btns">
			{#each buttons as s (s)}
				<button
					class="btn"
					class:selected={score === s}
					style="--c: {scoreColor(s, maxScore)}"
					onclick={() => store.toggleGrade(student, s)}
				>
					{s}
				</button>
			{/each}
		</div>
	{:else}
		<div class="score-input-wrap">
			<input
				class="score-input"
				type="number"
				inputmode="numeric"
				min="0"
				max={maxScore}
				value={score ?? ''}
				placeholder="—"
				oninput={handleInput}
				onfocus={(e) => (e.target as HTMLInputElement).select()}
			/>
			<span class="score-max">/ {maxScore}</span>
		</div>
	{/if}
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

	/* .student-name from app.css */

	.btns {
		display: flex;
		gap: 5px;
		flex-shrink: 0;
	}

	.btn {
		min-width: 40px;
		height: 40px;
		border: 1.5px solid var(--gray-200);
		border-radius: 9px;
		background: white;
		font-size: 15px;
		font-weight: 700;
		color: var(--gray-400);
		cursor: pointer;
		transition: all 0.1s;
		font-family: inherit;
		padding: 0 6px;
	}

	.btn:active {
		transform: scale(0.9);
	}

	.btn.selected {
		background: var(--c);
		border-color: var(--c);
		color: white;
	}

	.score-input-wrap {
		display: flex;
		align-items: center;
		gap: 6px;
		flex-shrink: 0;
	}

	.score-input {
		width: 62px;
		height: 40px;
		border: 1.5px solid var(--gray-200);
		border-radius: 9px;
		padding: 0 8px;
		font-size: 16px;
		font-weight: 700;
		font-family: inherit;
		color: var(--gray-900);
		text-align: center;
		outline: none;
		background: white;
		transition: border-color 0.15s;
		/* hide browser spinner arrows */
		appearance: textfield;
		-moz-appearance: textfield;
	}

	.score-input::-webkit-outer-spin-button,
	.score-input::-webkit-inner-spin-button {
		-webkit-appearance: none;
	}

	.score-input:focus {
		border-color: var(--accent);
	}

	.score-max {
		font-size: 14px;
		color: var(--gray-400);
		font-weight: 500;
		white-space: nowrap;
	}
</style>
