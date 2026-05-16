<script lang="ts">
	import { store } from '$lib/store.svelte';

	function handleDiscard() {
		if (confirm('Discard in-progress grades?')) store.discardCurrent();
	}
</script>

<div class="resume-card">
	<div class="info">
		<span class="label">In progress</span>
		<span class="name">{store.current?.name}</span>
		<span class="progress">{store.gradedCount} / {store.roster.length} graded</span>
	</div>
	<div class="actions">
		<button class="primary-btn" onclick={() => store.resumeGrading()}>Resume</button>
		<button class="discard" onclick={handleDiscard}>Discard</button>
	</div>
</div>

<style>
	.resume-card {
		background: white;
		border-radius: 16px;
		padding: 16px;
		margin-bottom: 20px;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
		border-left: 4px solid var(--accent);
	}

	.info {
		display: flex;
		flex-direction: column;
		gap: 2px;
		margin-bottom: 12px;
	}

	.label {
		font-size: 11px;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.5px;
		color: var(--accent);
	}

	.name {
		font-size: 18px;
		font-weight: 700;
		color: var(--gray-900);
	}

	.progress {
		font-size: 13px;
		color: var(--gray-500);
	}

	.actions {
		display: flex;
		gap: 10px;
		align-items: center;
	}

	/* primary-btn from app.css, but needs flex: 1 here */
	.actions :global(.primary-btn) {
		flex: 1;
	}

	.discard {
		background: none;
		border: none;
		font-size: 14px;
		color: var(--gray-400);
		cursor: pointer;
		padding: 8px 4px;
		font-family: inherit;
	}
</style>
