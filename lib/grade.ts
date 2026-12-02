import type { Student } from './students'

export const GRADES = ['A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'F'] as const
export type Grade = (typeof GRADES)[number]

const GRADE_CUTOFFS: [number, Grade][] = [
  [95, 'A+'],
  [90, 'A'],
  [85, 'B+'],
  [80, 'B'],
  [75, 'C+'],
  [70, 'C'],
  [60, 'D'],
]

type Scores = Pick<Student, 'midterm' | 'final_exam' | 'attendance' | 'assignment'>

export function calculateTotal(s: Scores): number {
  return 0.3 * s.midterm + 0.3 * s.final_exam + 0.2 * s.attendance + 0.2 * s.assignment
}

export function calculateGrade(total: number): Grade {
  for (const [cutoff, grade] of GRADE_CUTOFFS) {
    if (total >= cutoff) return grade
  }
  return 'F'
}

export function gradeDistribution(totals: number[]): { grade: Grade; count: number }[] {
  const counts = new Map<Grade, number>(GRADES.map((g) => [g, 0]))
  for (const total of totals) {
    const grade = calculateGrade(total)
    counts.set(grade, (counts.get(grade) ?? 0) + 1)
  }
  return GRADES.map((grade) => ({ grade, count: counts.get(grade) ?? 0 }))
}

export function formatScore(score: number): string {
  return (Math.round(score * 10) / 10).toFixed(1)
}
