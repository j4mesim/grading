<script lang="ts">
	import { store } from '$lib/store.svelte';
	import AppHeader from '$lib/components/app-header.svelte';
	import StudentCard from '$lib/components/student-card.svelte';

	let pct = $derived(store.roster.length ? (store.gradedCount / store.roster.length) * 100 : 0);
	let allGraded = $derived(store.gradedCount === store.roster.length && store.roster.length > 0);
	let saveLabel = $derived(
		allGraded ? '✓ Save Grades' : `Save (${store.roster.length - store.gradedCount} ungraded)`
	);
</script>

<div class="page">
	<AppHeader title={store.current?.name ?? ''}>
		{#snippet left()}
			<button class="text-btn" onclick={() => (store.view = 'home')}>← Back</button>
		{/snippet}
		{#snippet right()}
			<span class="count">{store.gradedCount}/{store.roster.length}</span>
		{/snippet}
	</AppHeader>

	<div class="progress-track">
		<div class="progress-fill" style="width: {pct}%"></div>
	</div>

	<div class="content list-content">
		{#each store.roster as student (student)}
			<StudentCard {student} />
		{/each}
	</div>

	<div class="bottom-bar">
		<button class="primary-btn" onclick={() => store.finishGrading()}>{saveLabel}</button>
	</div>
</div>

<style>
	.progress-track {
		height: 4px;
		background: var(--gray-200);
	}

	.progress-fill {
		height: 100%;
		background: linear-gradient(90deg, var(--accent), #8b5cf6);
		transition: width 0.2s ease;
		border-radius: 0 2px 2px 0;
	}

	.list-content {
		padding-bottom: 96px;
	}

	.count {
		font-size: 13px;
		color: var(--gray-500);
		font-weight: 500;
	}

	.bottom-bar {
		position: fixed;
		bottom: 0;
		left: 50%;
		transform: translateX(-50%);
		width: 100%;
		max-width: 480px;
		padding: 12px 16px;
		padding-bottom: max(12px, env(safe-area-inset-bottom));
		background: linear-gradient(to top, var(--gray-100) 60%, transparent);
	}
</style>
