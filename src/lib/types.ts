export type Score = number;
export type Grades = Record<string, Score | null>;
export type View = 'home' | 'grade' | 'roster' | 'summary';

export interface Assignment {
	id: string;
	name: string;
	date: string;
	maxScore: number;
	grades: Grades;
}
