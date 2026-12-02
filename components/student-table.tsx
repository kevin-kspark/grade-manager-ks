'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import { formatScore, type Grade } from '@/lib/grade'
import type { Student } from '@/lib/students'

export type StudentRow = Student & { total: number; grade: Grade }

export function StudentTable({ rows }: { rows: StudentRow[] }) {
  const [query, setQuery] = useState('')
  const trimmed = query.trim()
  const filtered = trimmed ? rows.filter((r) => r.student_id.includes(trimmed)) : rows

  return (
    <section className="rounded-xl border bg-card" aria-labelledby="student-table-title">
      <div className="flex flex-col gap-3 border-b p-5 sm:flex-row sm:items-center sm:justify-between">
        <h2 id="student-table-title" className="font-semibold">
          학생 목록
        </h2>
        <div className="relative w-full sm:w-64">
          <label htmlFor="student-search" className="sr-only">
            학번 검색
          </label>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            id="student-search"
            type="search"
            inputMode="numeric"
            placeholder="학번으로 검색"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-9 w-full rounded-md border bg-background pl-9 pr-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-muted-foreground">
            <tr className="border-b">
              <th scope="col" className="px-5 py-3 font-medium">학번</th>
              <th scope="col" className="px-5 py-3 font-medium">이름</th>
              <th scope="col" className="px-5 py-3 text-right font-medium">중간</th>
              <th scope="col" className="px-5 py-3 text-right font-medium">기말</th>
              <th scope="col" className="px-5 py-3 text-right font-medium">출석</th>
              <th scope="col" className="px-5 py-3 text-right font-medium">과제</th>
              <th scope="col" className="px-5 py-3 text-right font-medium">총점</th>
              <th scope="col" className="px-5 py-3 text-center font-medium">학점</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.id} className="border-b last:border-0 hover:bg-muted/50">
                <td className="px-5 py-3 font-mono tabular-nums">{r.student_id}</td>
                <td className="px-5 py-3">{r.name}</td>
                <td className="px-5 py-3 text-right tabular-nums">{r.midterm}</td>
                <td className="px-5 py-3 text-right tabular-nums">{r.final_exam}</td>
                <td className="px-5 py-3 text-right tabular-nums">{r.attendance}</td>
                <td className="px-5 py-3 text-right tabular-nums">{r.assignment}</td>
                <td className="px-5 py-3 text-right font-medium tabular-nums">{formatScore(r.total)}</td>
                <td className="px-5 py-3 text-center">
                  <span className="inline-flex min-w-9 justify-center rounded-md bg-secondary px-2 py-0.5 text-xs font-semibold text-secondary-foreground">
                    {r.grade}
                  </span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="px-5 py-10 text-center text-muted-foreground">
                  검색 결과가 없습니다.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
