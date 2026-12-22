import { countdown } from '../utils/dates'

export function DateInput({ value, onChange, label, overlay = false, title }) {
  return (
    <input
      type="date"
      className={overlay ? 'date-picker-overlay' : 'date'}
      aria-label={label}
      title={title}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onClick={overlay ? (e) => e.currentTarget.showPicker?.() : undefined}
    />
  )
}

export default function DueDate({ form, today }) {
  return (
    <div className="dueField">
      <label title={form.dueDate || undefined}>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="16" rx="3" />
          <path d="M8 3v4m8-4v4M3 11h18" />
        </svg>
        <span aria-live="polite">
          {form.dueDate ? countdown(form.dueDate, today) : '목표일 설정'}
        </span>
        <DateInput overlay label="목표일" value={form.dueDate} onChange={form.setDueDate} />
      </label>
      {form.dueDate && (
        <button aria-label="목표일 지우기" type="button" onClick={() => form.setDueDate('')}>
          ×
        </button>
      )}
    </div>
  )
}
