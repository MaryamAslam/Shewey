import { useEffect, useRef, useState } from 'react'

export type HubId = 'standards' | 'prompt'

const gradeNotes = {
  '6': {
    topic: 'Ratios and rates',
    thinking:
      'Students may add the same amount to both quantities instead of scaling them by the same factor.',
    scaffold:
      'Use a double number line to compare equivalent ratios and explain what stays constant.',
  },
  '7': {
    topic: 'Proportional relationships',
    thinking:
      'Students may assume every straight-line graph represents a proportional relationship.',
    scaffold:
      'Compare graphs that do and do not pass through the origin. Ask what the point (0, 0) means in each situation.',
  },
  '8': {
    topic: 'Linear relationships',
    thinking:
      'Students may confuse the initial value with the rate of change.',
    scaffold:
      'Link a table, graph, and equation, and ask students to point to where each representation shows the starting value and the change per unit.',
  },
}

const hubMeta = {
  standards: {
    tag: 'CURRICULUM & INSTRUCTION',
    title: 'Standards Hub',
    ink: 'text-[#115a4e]',
  },
  prompt: {
    tag: 'AI-SUPPORTED PLANNING',
    title: 'AI Hub – Prompt Studio',
    ink: 'text-[#574173]',
  },
}

interface HubDialogProps {
  hub: HubId
  onClose: () => void
}

export default function HubDialog({ hub, onClose }: HubDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [grade, setGrade] = useState<keyof typeof gradeNotes>('6')
  const [topic, setTopic] = useState('')
  const [goal, setGoal] = useState('Plan a lesson')
  const [draft, setDraft] = useState('')
  const [copied, setCopied] = useState(false)
  const current = hubMeta[hub]
  const note = gradeNotes[grade]

  useEffect(() => {
    dialog.current?.showModal()
  }, [])

  const field =
    'mt-1.5 min-h-11 w-full rounded-md border border-[#899995] bg-white px-3 py-2 text-ink'

  async function handleCopy() {
    if (!draft) return
    try {
      await navigator.clipboard.writeText(draft)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-xl border border-line bg-paper p-5 text-ink shadow-2xl backdrop:bg-ink/65 sm:p-8"
      aria-labelledby="hub-title"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className={`text-xs font-extrabold tracking-[.14em] ${current.ink}`}>
            {current.tag}
          </p>
          <h2
            id="hub-title"
            className="mt-2 text-3xl font-extrabold tracking-tight"
          >
            {current.title}
          </h2>
        </div>
        <form method="dialog">
          <button
            aria-label="Close dialog"
            className="grid size-11 cursor-pointer place-items-center rounded-md border border-line text-2xl hover:bg-white"
          >
            ×
          </button>
        </form>
      </div>

      <p className="mt-4 text-[15px] leading-relaxed text-copy">
        {hub === 'standards'
          ? 'Choose a grade to see a sample planning note focused on student thinking.'
          : 'Create a reusable prompt for your preferred AI tool. This studio drafts the prompt locally; it does not send it to an AI service.'}
      </p>

      {hub === 'standards' ? (
        <div className="mt-5">
          <label className="block text-sm font-bold">
            Grade level
            <select
              className={field}
              value={grade}
              onChange={(event) =>
                setGrade(event.target.value as keyof typeof gradeNotes)
              }
            >
              {Object.keys(gradeNotes).map((key) => (
                <option key={key} value={key}>
                  Grade {key}
                </option>
              ))}
            </select>
          </label>
          <div
            aria-live="polite"
            className="mt-5 rounded-md bg-[#e5f1e9] p-4 text-sm leading-relaxed"
          >
            <h3 className="text-lg font-extrabold">{note.topic}</h3>
            <p className="mt-2">
              <strong>What to notice:</strong> {note.thinking}
            </p>
            <p className="mt-2">
              <strong>Scaffold to try:</strong> {note.scaffold}
            </p>
          </div>
          <a
            className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-teal hover:underline"
            href="https://www.fldoe.org/academics/standards/subject-areas/math-science/mathematics/"
            target="_blank"
            rel="noreferrer"
          >
            Florida mathematics standards
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 18 18 6M8 6h10v10" />
            </svg>
          </a>
        </div>
      ) : (
        <form
          className="mt-5 space-y-4"
          onSubmit={(event) => {
            event.preventDefault()
            if (topic.trim()) {
              setCopied(false)
              setDraft(
                `${goal} for a middle school mathematics class studying ${topic.trim()}. Start with a clear learning goal. Anticipate two common student misconceptions and suggest questions that reveal students' reasoning. Include a scaffold that preserves the mathematical challenge and a quick check for understanding.`,
              )
            }
          }}
        >
          <label className="block text-sm font-bold">
            Planning goal
            <select
              className={field}
              value={goal}
              onChange={(event) => {
                setGoal(event.target.value)
                setDraft('')
              }}
            >
              <option>Plan a lesson</option>
              <option>Design a task</option>
              <option>Create an exit ticket</option>
            </select>
          </label>
          <label className="block text-sm font-bold">
            Math topic
            <input
              className={field}
              required
              pattern=".*\S.*"
              maxLength={150}
              placeholder="e.g., proportional relationships"
              value={topic}
              onChange={(event) => {
                setTopic(event.target.value)
                setDraft('')
              }}
            />
          </label>
          <button className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-3 rounded-md bg-teal px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#084b47]">
            Draft prompt
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 12h15m-6-6 6 6-6 6" />
            </svg>
          </button>
          <div aria-live="polite">
            {draft && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="draft-output" className="text-sm font-bold">
                    Your draft prompt
                  </label>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-8 cursor-pointer items-center rounded-md border border-line bg-white px-2.5 text-xs font-bold text-teal hover:bg-[#e5f1e9]"
                  >
                    {copied ? 'Copied' : 'Copy prompt'}
                  </button>
                </div>
                <textarea
                  id="draft-output"
                  readOnly
                  rows={6}
                  value={draft}
                  className={`${field} font-normal leading-relaxed`}
                />
              </div>
            )}
          </div>
        </form>
      )}
    </dialog>
  )
}
