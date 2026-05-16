<script lang="ts">
	import { store } from '$lib/store.svelte';

	let { student }: { student: string } = $props();
</script>

<div class="row">
	<span class="student-name">{student}</span>
	<button class="remove" onclick={() => store.removeStudent(student)}>✕</button>
</div>

<style>
	.row {
		display: flex;
		align-items: center;
		padding: 14px;
		background: white;
		border-radius: 10px;
		margin-bottom: 6px;
	}

	/* .student-name comes from app.css */

	.remove {
		background: none;
		border: none;
		color: var(--gray-200);
		font-size: 16px;
		cursor: pointer;
		padding: 4px 8px;
		border-radius: 6px;
		font-family: inherit;
		transition: color 0.15s;
		flex-shrink: 0;
	}

	.remove:active {
		color: var(--score-0);
	}
</style>
