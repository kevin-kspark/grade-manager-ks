import { formatScore } from '@/lib/grade'

type Props = { count: number; average: number; max: number; min: number }

export function StatCards({ count, average, max, min }: Props) {
  const hasData = count > 0
  const items = [
    { label: '수강인원', value: `${count}`, unit: '명' },
    { label: '평균', value: hasData ? formatScore(average) : '-', unit: '점' },
    { label: '최고', value: hasData ? formatScore(max) : '-', unit: '점' },
    { label: '최저', value: hasData ? formatScore(min) : '-', unit: '점' },
  ]

  return (
    <section aria-label="총점 요약" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-xl border bg-card p-5">
          <p className="text-sm text-muted-foreground">{item.label}</p>
          <p className="mt-2 text-3xl font-semibold tabular-nums tracking-tight">
            {item.value}
            <span className="ml-1 text-base font-normal text-muted-foreground">{item.unit}</span>
          </p>
        </div>
      ))}
    </section>
  )
}
