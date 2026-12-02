'use client'

import { useActionState, useEffect, useRef } from 'react'
import { addStudentAction, type AddStudentState } from '@/app/actions'
import { Button } from '@/components/ui/button'

const FIELDS = [
  { name: 'name', label: '이름', type: 'text', placeholder: '홍길동' },
  { name: 'student_id', label: '학번', type: 'text', placeholder: '20230011', inputMode: 'numeric' },
  { name: 'midterm', label: '중간고사', type: 'number' },
  { name: 'final_exam', label: '기말고사', type: 'number' },
  { name: 'attendance', label: '출석', type: 'number' },
  { name: 'assignment', label: '과제', type: 'number' },
] as const

export function AddStudentForm() {
  const [state, formAction, pending] = useActionState<AddStudentState, FormData>(addStudentAction, null)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state?.ok) formRef.current?.reset()
  }, [state])

  return (
    <section className="rounded-xl border bg-card p-5" aria-labelledby="add-student-title">
      <h2 id="add-student-title" className="font-semibold">
        학생 추가
      </h2>
      <form ref={formRef} action={formAction} className="mt-4 flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          {FIELDS.map((field) => (
            <div key={field.name} className="flex flex-col gap-1.5">
              <label htmlFor={field.name} className="text-sm font-medium">
                {field.label}
              </label>
              <input
                id={field.name}
                name={field.name}
                type={field.type}
                required
                placeholder={'placeholder' in field ? field.placeholder : '0-100'}
                inputMode={'inputMode' in field ? field.inputMode : undefined}
                min={field.type === 'number' ? 0 : undefined}
                max={field.type === 'number' ? 100 : undefined}
                step={field.type === 'number' ? 'any' : undefined}
                className="h-9 rounded-md border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
          ))}
        </div>
        <Button type="submit" disabled={pending}>
          {pending ? '추가 중...' : '학생 추가'}
        </Button>
        <p
          role="status"
          aria-live="polite"
          className={state?.ok ? 'text-sm text-primary' : 'text-sm text-destructive'}
        >
          {state?.message}
        </p>
      </form>
    </section>
  )
}
