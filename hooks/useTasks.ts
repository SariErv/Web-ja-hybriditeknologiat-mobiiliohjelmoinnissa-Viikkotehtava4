import { useState } from 'react'


export type Task={
  id: string
  task: string
  status: boolean
}

export const useTasks=() => {
  const [tasks, setTasks] = useState<Task[]>([])


  const addTask = (text: string) => {
    const newTask: Task={
      id: (tasks.length + 1).toString(),
      task: text,
      status: false
    }
    setTasks([...tasks, newTask])
  }

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, status: !task.status }:task
      )
    )
  }
  return { tasks, setTasks, addTask, toggleTask }
}