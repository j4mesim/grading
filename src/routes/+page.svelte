<script lang="ts">
	import { onMount } from 'svelte';
	import { store } from '$lib/store.svelte';
	import HomeView from '$lib/views/home-view.svelte';
	import GradeView from '$lib/views/grade-view.svelte';
	import SummaryView from '$lib/views/summary-view.svelte';
	import RosterView from '$lib/views/roster-view.svelte';

	onMount(() => store.init());
</script>

<svelte:head>
	<title>Grade Checker</title>
</svelte:head>

{#if store.view === 'home'}
	<HomeView />
{:else if store.view === 'grade'}
	<GradeView />
{:else if store.view === 'summary'}
	<SummaryView />
{:else if store.view === 'roster'}
	<RosterView />
{/if}
