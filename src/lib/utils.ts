import type { Grades } from '$lib/types';

export function gradeInfo(grades: Grades) {
	const vals = Object.values(grades);
	const graded = vals.filter((v): v is number => v !== null);
	return {
		graded: graded.length,
		ungraded: vals.filter((v) => v === null).length,
		avg: graded.length ? graded.reduce((a, b) => a + b, 0) / graded.length : null
	};
}

export function scoreColor(score: number, maxScore: number): string {
	if (score === 0) return '#ef4444';
	if (score === maxScore) return '#22c55e';
	return '#f59e0b';
}

export function scoreBg(score: number | null, maxScore: number): string {
	if (score === null) return 'white';
	if (score === 0) return '#fef2f2';
	if (score === maxScore) return '#f0fdf4';
	return '#fffbeb';
}
