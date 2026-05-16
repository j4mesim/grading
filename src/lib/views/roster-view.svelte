<script lang="ts">
	import { store } from '$lib/store.svelte';
	import AppHeader from '$lib/components/app-header.svelte';
	import RosterRow from '$lib/components/roster-row.svelte';

	let input = $state('');

	function addStudent() {
		store.addStudent(input.trim());
		input = '';
	}
</script>

<div class="page">
	<AppHeader title="Class Roster">
		{#snippet left()}
			<button class="text-btn" onclick={() => (store.view = 'home')}>← Back</button>
		{/snippet}
		{#snippet right()}
			<span class="count">{store.roster.length}</span>
		{/snippet}
	</AppHeader>

	<div class="content">
		<div class="add-row">
			<input
				class="name-input"
				bind:value={input}
				placeholder="Student name…"
				onkeydown={(e) => e.key === 'Enter' && addStudent()}
			/>
			<button class="add-btn" onclick={addStudent} disabled={!input.trim()}>Add</button>
		</div>

		{#each store.roster as student (student)}
			<RosterRow {student} />
		{/each}
	</div>
</div>

<style>
	.count {
		font-size: 13px;
		color: var(--gray-500);
		font-weight: 500;
	}

	.add-row {
		display: flex;
		gap: 8px;
		margin-bottom: 16px;
	}

	.add-btn {
		height: 48px;
		padding: 0 18px;
		background: var(--accent);
		color: white;
		border: none;
		border-radius: 10px;
		font-size: 15px;
		font-weight: 600;
		cursor: pointer;
		font-family: inherit;
		flex-shrink: 0;
		transition: background 0.15s;
	}

	.add-btn:disabled {
		background: var(--accent-light);
		cursor: default;
	}
</style>
