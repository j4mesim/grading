<script lang="ts">
	import { store } from '$lib/store.svelte';
	import AppHeader from '$lib/components/app-header.svelte';
	import ResumeCard from '$lib/components/resume-card.svelte';
	import AssignmentRow from '$lib/components/assignment-row.svelte';

	let assignmentInput = $state('');

	function startGrading() {
		const name = assignmentInput.trim();
		if (!name) return;
		store.startGrading(name);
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
</style>
