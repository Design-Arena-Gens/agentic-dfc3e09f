"use client"

import { useEffect, useRef, useState } from 'react'
import { loadFromStorage, saveToStorage } from '@/lib/storage'

const STORAGE_KEY = 'pomodoro_v1'

export default function Pomodoro() {
  const [workMinutes, setWorkMinutes] = useState(25)
  const [breakMinutes, setBreakMinutes] = useState(5)
  const [secondsLeft, setSecondsLeft] = useState(25 * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [isWork, setIsWork] = useState(true)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const data = loadFromStorage(STORAGE_KEY, {
      work: 25, break: 5, isWork: true, secondsLeft: 25 * 60,
    })
    setWorkMinutes(data.work)
    setBreakMinutes(data.break)
    setIsWork(data.isWork)
    setSecondsLeft(data.secondsLeft)
  }, [])

  useEffect(() => {
    saveToStorage(STORAGE_KEY, { work: workMinutes, break: breakMinutes, isWork, secondsLeft })
  }, [workMinutes, breakMinutes, isWork, secondsLeft])

  useEffect(() => {
    if (!isRunning) return
    intervalRef.current = setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) {
          const nextIsWork = !isWork
          const nextSeconds = (nextIsWork ? workMinutes : breakMinutes) * 60
          setIsWork(nextIsWork)
          return nextSeconds
        }
        return prev - 1
      })
    }, 1000)
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [isRunning, isWork, workMinutes, breakMinutes])

  const toggleRunning = () => setIsRunning(r => !r)
  const reset = () => { setIsRunning(false); setIsWork(true); setSecondsLeft(workMinutes * 60) }

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const ss = String(secondsLeft % 60).padStart(2, '0')

  return (
    <div className="space-y-3">
      <div className="text-center text-4xl font-bold tracking-tight">
        {mm}:{ss}
      </div>
      <div className="text-center text-sm text-gray-600">{isWork ? 'Focus' : 'Break'}</div>
      <div className="flex gap-2 justify-center">
        <button className="bg-brand-600 hover:bg-brand-700 text-white rounded-md px-4 py-2" onClick={toggleRunning}>
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button className="border rounded-md px-4 py-2" onClick={reset}>Reset</button>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <label className="text-sm text-gray-700">
          Work (min)
          <input type="number" min={1} className="mt-1 w-full border rounded-md px-2 py-1" value={workMinutes} onChange={e => setWorkMinutes(parseInt(e.target.value || '0') || 1)} />
        </label>
        <label className="text-sm text-gray-700">
          Break (min)
          <input type="number" min={1} className="mt-1 w-full border rounded-md px-2 py-1" value={breakMinutes} onChange={e => setBreakMinutes(parseInt(e.target.value || '0') || 1)} />
        </label>
      </div>
    </div>
  )
}
