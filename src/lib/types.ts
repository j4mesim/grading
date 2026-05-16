export type Score = 0 | 1 | 2;
export type Grades = Record<string, Score | null>;
export type View = 'home' | 'grade' | 'roster' | 'summary';

export interface Assignment {
	id: string;
	name: string;
	date: string;
	grades: Grades;
}

export const SCORES: { value: Score; color: string; bg: string }[] = [
	{ value: 0, color: '#ef4444', bg: '#fef2f2' },
	{ value: 1, color: '#f59e0b', bg: '#fffbeb' },
	{ value: 2, color: '#22c55e', bg: '#f0fdf4' }
];
