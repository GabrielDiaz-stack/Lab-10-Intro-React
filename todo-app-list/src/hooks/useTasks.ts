import { useCallback, useEffect, useState } from 'react'
import type { Task } from '../types'

const STORAGE_KEY = 'todo-app-list.tasks.v1'

function createId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function normalizeTask(value: unknown): Task | null {
  if (typeof value !== 'object' || value === null) return null

  const candidate = value as Record<string, unknown>
  const text = typeof candidate.text === 'string' ? candidate.text.trim() : ''
  if (!text) return null

  const rawId = candidate.id
  return {
    id: typeof rawId === 'string' || typeof rawId === 'number' ? String(rawId) : createId(),
    text,
    done: candidate.done === true,
  }
}

function loadTasks(): Task[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []

    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    const seen = new Set<string>()
    return parsed
      .map(normalizeTask)
      .filter((task): task is Task => task !== null)
      .filter(task => {
        if (seen.has(task.id)) return false
        seen.add(task.id)
        return true
      })
  } catch {
    return []
  }
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch {
      return
    }
  }, [tasks])

  const addTask = useCallback((text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return

    setTasks(previous => [{ id: createId(), text: trimmed, done: false }, ...previous])
  }, [])

  const toggleTask = useCallback((id: string) => {
    setTasks(previous =>
      previous.map(task => (task.id === id ? { ...task, done: !task.done } : task)),
    )
  }, [])

  const removeTask = useCallback((id: string) => {
    setTasks(previous => previous.filter(task => task.id !== id))
  }, [])

  const updateTaskText = useCallback((id: string, text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return

    setTasks(previous =>
      previous.map(task => (task.id === id ? { ...task, text: trimmed } : task)),
    )
  }, [])

  const clearCompleted = useCallback(() => {
    setTasks(previous => previous.filter(task => !task.done))
  }, [])

  return { tasks, addTask, toggleTask, removeTask, updateTaskText, clearCompleted }
}
