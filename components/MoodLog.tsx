"use client"

import { useEffect, useMemo, useState } from 'react'
import { loadFromStorage, saveToStorage } from '@/lib/storage'

type Entry = { id: string; date: string; mood: number; energy: number; notes?: string }

const STORAGE_KEY = 'moodlog_v1'

export default function MoodLog() {
  const [entries, setEntries] = useState<Entry[]>([])
  const [mood, setMood] = useState(5)
  const [energy, setEnergy] = useState(5)
  const [notes, setNotes] = useState('')

  useEffect(() => {
    setEntries(loadFromStorage(STORAGE_KEY, [] as Entry[]))
  }, [])
  useEffect(() => { saveToStorage(STORAGE_KEY, entries) }, [entries])

  const add = () => {
    const e: Entry = { id: crypto.randomUUID(), date: new Date().toISOString(), mood, energy, notes: notes.trim() || undefined }
    setEntries(prev => [e, ...prev])
    setNotes('')
  }

  const avg = useMemo(() => {
    if (entries.length === 0) return { mood: 0, energy: 0 }
    const m = Math.round(entries.reduce((a, e) => a + e.mood, 0) / entries.length)
    const en = Math.round(entries.reduce((a, e) => a + e.energy, 0) / entries.length)
    return { mood: m, energy: en }
  }, [entries])

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 mb-3">
        <label className="text-sm text-gray-700">
          Mood: {mood}
          <input type="range" min={1} max={10} value={mood} onChange={e => setMood(parseInt(e.target.value))} className="w-full" />
        </label>
        <label className="text-sm text-gray-700">
          Energy: {energy}
          <input type="range" min={1} max={10} value={energy} onChange={e => setEnergy(parseInt(e.target.value))} className="w-full" />
        </label>
      </div>
      <textarea className="w-full border rounded-md px-3 py-2 mb-2" placeholder="Notes (sleep, food, stress, exercise, etc.)" value={notes} onChange={e => setNotes(e.target.value)} />
      <button className="bg-brand-600 hover:bg-brand-700 text-white rounded-md px-4 py-2" onClick={add}>Log</button>

      <div className="mt-3 text-sm text-gray-600">7-day average mood: {avg.mood} | energy: {avg.energy}</div>

      <ul className="mt-3 space-y-2">
        {entries.map(e => (
          <li key={e.id} className="border rounded-md px-3 py-2">
            <div className="text-sm text-gray-500">{new Date(e.date).toLocaleString()}</div>
            <div>Mood {e.mood} / Energy {e.energy}</div>
            {e.notes && <div className="text-sm text-gray-700 mt-1">{e.notes}</div>}
          </li>
        ))}
      </ul>
    </div>
  )
}
