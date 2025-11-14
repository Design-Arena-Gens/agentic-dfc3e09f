"use client"

import { useEffect, useMemo, useState } from 'react'
import { loadFromStorage, saveToStorage } from '@/lib/storage'

export type Task = {
  id: string
  title: string
  priority: 'low' | 'medium' | 'high'
  done: boolean
}

const STORAGE_KEY = 'planner_tasks_v1'

export default function Planner() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<Task['priority']>('medium')

  useEffect(() => {
    setTasks(loadFromStorage(STORAGE_KEY, [] as Task[]))
  }, [])

  useEffect(() => {
    saveToStorage(STORAGE_KEY, tasks)
  }, [tasks])

  const addTask = () => {
    if (!title.trim()) return
    setTasks(prev => [{ id: crypto.randomUUID(), title: title.trim(), priority, done: false }, ...prev])
    setTitle('')
  }

  const toggle = (id: string) => setTasks(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)))
  const remove = (id: string) => setTasks(prev => prev.filter(t => t.id !== id))

  const sortedTasks = useMemo(() => {
    const order: Record<Task['priority'], number> = { high: 0, medium: 1, low: 2 }
    return [...tasks].sort((a, b) => order[a.priority] - order[b.priority])
  }, [tasks])

  const stats = useMemo(() => {
    const total = tasks.length
    const completed = tasks.filter(t => t.done).length
    return { total, completed }
  }, [tasks])

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-2 mb-3">
        <input
          className="flex-1 border rounded-md px-3 py-2"
          placeholder="Add a task..."
          value={title}
          onChange={e => setTitle(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTask()}
        />
        <select className="border rounded-md px-2 py-2" value={priority} onChange={e => setPriority(e.target.value as Task['priority'])}>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <button className="bg-brand-600 hover:bg-brand-700 text-white rounded-md px-4 py-2" onClick={addTask}>Add</button>
      </div>

      <div className="text-sm text-gray-600 mb-2">{stats.completed}/{stats.total} done</div>

      <ul className="space-y-2">
        {sortedTasks.map(task => (
          <li key={task.id} className="flex items-center gap-3 border rounded-md px-3 py-2">
            <input type="checkbox" checked={task.done} onChange={() => toggle(task.id)} />
            <span className={`flex-1 ${task.done ? 'line-through text-gray-400' : ''}`}>{task.title}</span>
            <span className={`text-xs px-2 py-1 rounded-full bg-gray-100 border ${
              task.priority === 'high' ? 'border-red-300 text-red-700' : task.priority === 'medium' ? 'border-yellow-300 text-yellow-700' : 'border-green-300 text-green-700'
            }`}>{task.priority}</span>
            <button className="text-gray-500 hover:text-red-600" onClick={() => remove(task.id)}>?</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
