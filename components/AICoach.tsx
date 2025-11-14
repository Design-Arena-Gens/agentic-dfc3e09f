"use client"

import { useMemo, useState } from 'react'
import Planner from './Planner'
import { loadFromStorage } from '@/lib/storage'

export default function AICoach() {
  const [loading, setLoading] = useState(false)
  const [response, setResponse] = useState('')
  const [customGoal, setCustomGoal] = useState('')

  const tasks = useMemo(() => loadFromStorage('planner_tasks_v1', [] as any[]), [])
  const habits = useMemo(() => loadFromStorage('habits_v1', [] as any[]), [])
  const moods = useMemo(() => loadFromStorage('moodlog_v1', [] as any[]), [])

  const askCoach = async () => {
    setLoading(true)
    setResponse('')
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goal: customGoal,
          tasks,
          habits,
          moods,
        })
      })
      const data = await res.json()
      setResponse(data.text || 'No response')
    } catch (e) {
      setResponse('Failed to reach AI. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-gray-700">What should we optimize today?</label>
          <input className="mt-1 w-full border rounded-md px-3 py-2" placeholder="e.g., Finish report and get a solid workout" value={customGoal} onChange={e => setCustomGoal(e.target.value)} />
          <button className="mt-2 bg-brand-600 hover:bg-brand-700 text-white rounded-md px-4 py-2" onClick={askCoach} disabled={loading}>
            {loading ? 'Thinking?' : 'Get Plan & Ideas'}
          </button>
        </div>
        <div className="text-sm text-gray-600">
          The coach uses your planner, habits, and recent mood/energy logs to suggest a realistic schedule, health nudges, and habit adjustments.
        </div>
      </div>

      {response && (
        <div className="mt-4 prose max-w-none">
          <pre className="whitespace-pre-wrap text-sm">{response}</pre>
        </div>
      )}

      {!response && !loading && (
        <div className="mt-4 text-sm text-gray-500">Tip: Write a concrete objective for today. The coach will produce a timeboxed plan, energy management suggestions (sleep, food, breaks), and habit tweaks.</div>
      )}
    </div>
  )
}
