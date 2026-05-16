<script lang="ts">
	import { store } from '$lib/store.svelte';
	import AppHeader from '$lib/components/app-header.svelte';
	import ResumeCard from '$lib/components/resume-card.svelte';
	import AssignmentRow from '$lib/components/assignment-row.svelte';

	let assignmentInput = $state('');
	let maxScore = $state(2);

	function startGrading() {
		const name = assignmentInput.trim();
		if (!name) return;
		store.startGrading(name, Math.min(100, Math.max(1, maxScore)));
		assignmentInput = '';
	}
</script>

<div class="page">
	<AppHeader title="Grade Checker" large>
		{#snippet right()}
			<button class="text-btn" onclick={() => (store.view = 'roster')}>Roster</button>
		{/snippet}
	</AppHeader>

	<div class="content">
		{#if store.current}
			<ResumeCard />
		{:else}
			<div class="start-card">
				<input
					class="name-input"
					bind:value={assignmentInput}
					placeholder="Assignment name…"
					onkeydown={(e) => e.key === 'Enter' && startGrading()}
				/>
				<div class="max-score-row">
					<span class="max-score-label">Points possible</span>
					<input
						class="max-score-input"
						type="number"
						inputmode="numeric"
						min="1"
						max="100"
						bind:value={maxScore}
					/>
				</div>
				<button class="primary-btn" onclick={startGrading} disabled={!assignmentInput.trim()}>
					Start Grading
				</button>
			</div>
		{/if}

		{#if store.assignments.length > 0}
			<h2 class="section-title">Recent</h2>
			{#each store.assignments as a (a.id)}
				<AssignmentRow assignment={a} />
			{/each}
		{:else if !store.current}
			<p class="empty-state">Enter an assignment name above to start grading.</p>
		{/if}
	</div>
</div>

<style>
	.start-card {
		background: white;
		border-radius: 16px;
		padding: 16px;
		margin-bottom: 20px;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.max-score-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 2px;
	}

	.max-score-label {
		font-size: 14px;
		color: var(--gray-500);
		font-weight: 500;
	}

	.max-score-input {
		width: 72px;
		height: 40px;
		border: 1.5px solid var(--gray-200);
		border-radius: 8px;
		padding: 0 10px;
		font-size: 16px;
		font-family: inherit;
		font-weight: 600;
		color: var(--gray-900);
		text-align: center;
		outline: none;
		transition: border-color 0.15s;
	}

	.max-score-input:focus {
		border-color: var(--accent);
	}
</style>
