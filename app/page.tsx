import { AddStudentForm } from '@/components/add-student-form'
import { GradeChart } from '@/components/grade-chart'
import { StatCards } from '@/components/stat-cards'
import { StudentTable, type StudentRow } from '@/components/student-table'
import { calculateGrade, calculateTotal, gradeDistribution } from '@/lib/grade'
import { getStudents } from '@/lib/students'

export const dynamic = 'force-dynamic'

export default async function Page() {
  const students = await getStudents()
  const rows: StudentRow[] = students.map((s) => {
    const total = calculateTotal(s)
    return { ...s, total, grade: calculateGrade(total) }
  })
  const totals = rows.map((r) => r.total)
  const count = totals.length
  const average = count ? totals.reduce((a, b) => a + b, 0) / count : 0

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 md:px-6 md:py-12">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">성적관리 대시보드</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          총점 = 중간 30% + 기말 30% + 출석 20% + 과제 20%
        </p>
      </header>

      <StatCards
        count={count}
        average={average}
        max={count ? Math.max(...totals) : 0}
        min={count ? Math.min(...totals) : 0}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <GradeChart data={gradeDistribution(totals)} />
        </div>
        <AddStudentForm />
      </div>

      <StudentTable rows={rows} />
    </main>
  )
}
