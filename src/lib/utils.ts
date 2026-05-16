import type { Grades } from '$lib/types';

export function gradeInfo(grades: Grades) {
	const vals = Object.values(grades);
	return {
		zero: vals.filter((v) => v === 0).length,
		one: vals.filter((v) => v === 1).length,
		two: vals.filter((v) => v === 2).length,
		ungraded: vals.filter((v) => v === null).length
	};
}
