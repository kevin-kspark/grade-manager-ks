import type { Grade } from '@/lib/grade'

type Props = { data: { grade: Grade; count: number }[] }

export function GradeChart({ data }: Props) {
  const maxCount = Math.max(1, ...data.map((d) => d.count))

  return (
    <section className="rounded-xl border bg-card p-5" aria-labelledby="grade-chart-title">
      <h2 id="grade-chart-title" className="font-semibold">
        학점 분포
      </h2>
      <ul className="mt-6 flex h-56 items-end gap-2 sm:gap-4" aria-label="학점별 인원 수">
        {data.map(({ grade, count }) => (
          <li key={grade} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
            <div className="flex w-full flex-1 flex-col items-center justify-end gap-1" aria-hidden="true">
              <span className="text-sm font-medium tabular-nums">{count}</span>
              <div
                className="w-full max-w-12 rounded-t-md bg-primary transition-all"
                style={{ height: `calc((100% - 1.5rem) * ${count / maxCount})`, minHeight: count ? 4 : 0 }}
              />
            </div>
            <span className="text-sm text-muted-foreground">{grade}</span>
            <span className="sr-only">{`${grade}: ${count}명`}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
