import type { Score, Grades, Assignment, View } from '$lib/types';

const DEFAULT_ROSTER = ['Student 1', 'Student 2', 'Student 3'];

class GradingStore {
	view = $state<View>('home');
	roster = $state<string[]>([]);
	assignments = $state<Assignment[]>([]);
	current = $state<Assignment | null>(null);
	summaryId = $state<string | null>(null);

	get gradedCount() {
		return this.current ? Object.values(this.current.grades).filter((g) => g !== null).length : 0;
	}

	get summaryAssignment(): Assignment | null {
		return this.summaryId ? (this.assignments.find((a) => a.id === this.summaryId) ?? null) : null;
	}

	/** Call from onMount — reads localStorage once on app start. */
	init() {
		const r = localStorage.getItem('grader-roster');
		const a = localStorage.getItem('grader-assignments');
		const c = localStorage.getItem('grader-current');
		this.roster = r ? JSON.parse(r) : [...DEFAULT_ROSTER];
		this.assignments = a ? JSON.parse(a) : [];
		if (c) this.current = JSON.parse(c);
	}

	startGrading(name: string, maxScore: number) {
		const grades: Grades = Object.fromEntries(this.roster.map((s) => [s, null]));
		this.current = {
			id: Date.now().toString(),
			name,
			date: new Date().toLocaleDateString(),
			maxScore,
			grades
		};
		localStorage.setItem('grader-current', JSON.stringify(this.current));
		this.view = 'grade';
	}

	resumeGrading() {
		this.view = 'grade';
	}

	discardCurrent() {
		this.current = null;
		localStorage.removeItem('grader-current');
	}

	// Button mode: tapping the active score deselects it
	toggleGrade(student: string, score: Score) {
		if (!this.current) return;
		this.current.grades[student] = this.current.grades[student] === score ? null : score;
		localStorage.setItem('grader-current', JSON.stringify(this.current));
	}

	// Stepper mode: set score directly without toggle
	setGrade(student: string, score: Score | null) {
		if (!this.current) return;
		this.current.grades[student] = score;
		localStorage.setItem('grader-current', JSON.stringify(this.current));
	}

	finishGrading() {
		if (!this.current) return;
		const saved = JSON.parse(JSON.stringify(this.current)) as Assignment;
		this.assignments = [saved, ...this.assignments];
		localStorage.setItem('grader-assignments', JSON.stringify(this.assignments));
		localStorage.removeItem('grader-current');
		this.summaryId = saved.id;
		this.current = null;
		this.view = 'summary';
	}

	viewSummary(id: string) {
		this.summaryId = id;
		this.view = 'summary';
	}

	addStudent(name: string) {
		if (!name || this.roster.includes(name)) return;
		this.roster = [...this.roster, name];
		localStorage.setItem('grader-roster', JSON.stringify(this.roster));
	}

	removeStudent(name: string) {
		this.roster = this.roster.filter((n) => n !== name);
		localStorage.setItem('grader-roster', JSON.stringify(this.roster));
	}

	getGradeText(): string {
		if (!this.summaryAssignment) return '';
		const { name, date, maxScore, grades } = this.summaryAssignment;
		return [
			`${name} — ${date} (out of ${maxScore})`,
			'',
			...Object.entries(grades).map(([n, s]) => `${n}: ${s ?? '—'} / ${maxScore}`)
		].join('\n');
	}
}

export const store = new GradingStore();
