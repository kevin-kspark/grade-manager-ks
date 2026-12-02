import type { Student } from './students'

const seed: Student[] = [
  { id: 1, name: '김민준', student_id: '20230001', midterm: 92, final_exam: 95, attendance: 100, assignment: 98 },
  { id: 2, name: '이서연', student_id: '20230002', midterm: 88, final_exam: 84, attendance: 95, assignment: 90 },
  { id: 3, name: '박도윤', student_id: '20230003', midterm: 75, final_exam: 80, attendance: 90, assignment: 85 },
  { id: 4, name: '최지우', student_id: '20230004', midterm: 65, final_exam: 70, attendance: 85, assignment: 72 },
  { id: 5, name: '정하준', student_id: '20230005', midterm: 95, final_exam: 97, attendance: 100, assignment: 100 },
  { id: 6, name: '강수아', student_id: '20230006', midterm: 55, final_exam: 48, attendance: 70, assignment: 60 },
  { id: 7, name: '조예준', student_id: '20230007', midterm: 82, final_exam: 78, attendance: 100, assignment: 88 },
  { id: 8, name: '윤지민', student_id: '20230008', midterm: 70, final_exam: 66, attendance: 80, assignment: 75 },
  { id: 9, name: '장서준', student_id: '20230009', midterm: 90, final_exam: 86, attendance: 95, assignment: 92 },
  { id: 10, name: '임하은', student_id: '20230010', midterm: 60, final_exam: 62, attendance: 75, assignment: 70 },
]

const globalStore = globalThis as unknown as { __students?: Student[] }

export const studentStore: Student[] = (globalStore.__students ??= seed)
