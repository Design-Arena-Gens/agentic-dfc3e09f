"use client"

import { useEffect, useState } from 'react'
import { loadFromStorage, saveToStorage } from '@/lib/storage'

type Habit = { id: string; name: string; streak: number; doneToday: boolean }

const STORAGE_KEY = 'habits_v1'

export default function Habits() {
  const [habits, setHabits] = useState<Habit[]>([])
  const [name, setName] = useState('')

  useEffect(() => {
    setHabits(loadFromStorage(STORAGE_KEY, [] as Habit[]))
  }, [])

  useEffect(() => {
    saveToStorage(STORAGE_KEY, habits)
  }, [habits])

  const add = () => {
    if (!name.trim()) return
    setHabits(prev => [...prev, { id: crypto.randomUUID(), name: name.trim(), streak: 0, doneToday: false }])
    setName('')
  }

  const toggle = (id: string) => {
    setHabits(prev => prev.map(h => {
      if (h.id !== id) return h
      const done = !h.doneToday
      return { ...h, doneToday: done, streak: done ? h.streak + 1 : Math.max(0, h.streak - 1) }
    }))
  }

  return (
    <div>
      <div className="flex gap-2 mb-3">
        <input className="flex-1 border rounded-md px-3 py-2" placeholder="Add a habit..." value={name} onChange={e => setName(e.target.value)} onKeyDown={e => e.key === 'Enter' && add()} />
        <button className="bg-brand-600 hover:bg-brand-700 text-white rounded-md px-4 py-2" onClick={add}>Add</button>
      </div>
      <ul className="space-y-2">
        {habits.map(h => (
          <li key={h.id} className="flex items-center gap-3 border rounded-md px-3 py-2">
            <input type="checkbox" checked={h.doneToday} onChange={() => toggle(h.id)} />
            <span className="flex-1">{h.name}</span>
            <span className="text-xs text-gray-600">Streak: {h.streak}</span>
          </li>
        ))}
      </ul>
      <div className="text-xs text-gray-500 mt-2">Tip: Keep habits tiny to keep momentum.</div>
    </div>
  )
}
