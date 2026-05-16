<script lang="ts">
	import { store } from '$lib/store.svelte';
	import { gradeInfo, scoreColor } from '$lib/utils';
	import AppHeader from '$lib/components/app-header.svelte';

	let info = $derived(store.summaryAssignment ? gradeInfo(store.summaryAssignment.grades) : null);
	let copied = $state(false);

	function copyGrades() {
		const text = store.getGradeText();
		navigator.clipboard.writeText(text).then(() => {
			copied = true;
			setTimeout(() => (copied = false), 2000);
		});
	}
</script>

{#if store.summaryAssignment && info}
	{@const assignment = store.summaryAssignment}
	{@const maxScore = assignment.maxScore ?? 2}
	<div class="page">
		<AppHeader title={assignment.name}>
			{#snippet left()}
				<button class="text-btn" onclick={() => (store.view = 'home')}>← Back</button>
			{/snippet}
			{#snippet right()}
				<span class="date">{assignment.date}</span>
			{/snippet}
		</AppHeader>

		<div class="content">
			<div class="grid">
				<div class="tile accent wide">
					<div class="num">
						{info.avg !== null ? info.avg.toFixed(1) : '—'}
						<span class="denom">/ {maxScore}</span>
					</div>
					<div class="lbl">class average</div>
				</div>
				<div class="tile gray">
					<div class="num">{info.graded}</div>
					<div class="lbl">graded</div>
				</div>
				{#if info.ungraded > 0}
					<div class="tile red">
						<div class="num">{info.ungraded}</div>
						<div class="lbl">missing</div>
					</div>
				{/if}
			</div>

			<button class="copy-btn" onclick={copyGrades}>
				{copied ? '✓ Copied!' : 'Copy Grades'}
			</button>

			<h2 class="section-title">Breakdown</h2>
			{#each Object.entries(assignment.grades) as [name, score] (name)}
				<div class="breakdown-row">
					<span class="student-name">{name}</span>
					<span
						class="pill"
						style="background: {score !== null ? scoreColor(score, maxScore) : '#d1d5db'}"
					>
						{score ?? '—'}
					</span>
				</div>
			{/each}
		</div>
	</div>
{/if}

<style>
	.date {
		font-size: 13px;
		color: var(--gray-500);
		white-space: nowrap;
	}

	.grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 10px;
		margin-bottom: 16px;
	}

	.tile {
		border-radius: 14px;
		padding: 14px 10px;
		text-align: center;
	}

	.tile.wide {
		grid-column: 1 / -1;
	}

	.tile.accent {
		background: #eef2ff;
	}
	.tile.gray {
		background: var(--gray-100);
	}
	.tile.red {
		background: var(--bg-score-0);
	}

	.num {
		font-size: 30px;
		font-weight: 700;
		line-height: 1;
		margin-bottom: 4px;
		color: var(--gray-900);
	}

	.tile.accent .num {
		color: var(--accent);
	}
	.tile.gray .num {
		color: var(--gray-500);
	}
	.tile.red .num {
		color: var(--score-0);
	}

	.denom {
		font-size: 16px;
		font-weight: 500;
		color: var(--gray-400);
	}

	.lbl {
		font-size: 12px;
		color: var(--gray-500);
		font-weight: 500;
	}

	.copy-btn {
		width: 100%;
		height: 46px;
		background: white;
		color: var(--accent);
		border: 1.5px solid var(--accent);
		border-radius: 12px;
		font-size: 15px;
		font-weight: 600;
		cursor: pointer;
		font-family: inherit;
		margin-bottom: 20px;
		transition: background 0.12s;
	}

	.copy-btn:active {
		background: #eef2ff;
	}

	.breakdown-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 10px 14px;
		background: white;
		border-radius: 10px;
		margin-bottom: 6px;
	}

	/* .student-name from app.css */

	.pill {
		font-size: 13px;
		font-weight: 700;
		padding: 3px 10px;
		border-radius: 100px;
		color: white;
		min-width: 36px;
		text-align: center;
		flex-shrink: 0;
	}
</style>
