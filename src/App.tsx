import { act, useState } from 'react'
import './App.css'
import InputField from './assets/components/InputField'
import TodoList from './assets/components/TodoList'
import type { Todo } from './assets/components/model'
import { DragDropContext, type DropResult } from '@hello-pangea/dnd'
import { useEffect } from 'react'

function App() {
  //Part 1 — Loading on startup
  const [todos, setTodos] = useState<Todo[]>(() => { // called a lazy initializer, react runs it once, on startup
    const saved = localStorage.getItem('todos') // looks for something saved under the key "todos"
    return saved ? JSON.parse(saved) : []
  })

  const [completedTodos, setCompetedTodos] = useState<Todo[]>(() => { 
    const saved = localStorage.getItem('completedTodos') 
    return saved ? JSON.parse(saved) : []
  })

  //Part 2 — Saving on every change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))  // converts your array of objects into a plain string, then saves data under the key "todos"
  }, [todos])

  useEffect(() => {
    localStorage.setItem('completedTodos', JSON.stringify(completedTodos))
  }, [completedTodos])


  const handleClick = (todo: string) => {
    setTodos([...todos, { id: Date.now(), todo, isDone: false }])
  }

  const onDragEnd = (result: DropResult) => {
    const { source, destination } = result

    if (!destination) return
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    )
      return

    // Make COPIES instead of touching the real state directly
    let active = [...todos]
    let completed = [...completedTodos]

    let add: Todo

    // Remove the dragged item from its source list
    if (source.droppableId === 'TodosList') {
      add = active[source.index]
      active.splice(source.index, 1)
    } else {
      add = completed[source.index]
      completed.splice(source.index, 1)
    }

    // Insert it into the destination list
    if (destination.droppableId === 'TodosList') {
      active.splice(destination.index, 0, add)
    } else {
      completed.splice(destination.index, 0, add)
    }

    setTodos(active)
    setCompetedTodos(completed)
  }
  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="App">
        <span className="heading"> Taskify</span>
        <InputField onAdd={handleClick} />
        <TodoList
          todos={todos}
          setTodos={setTodos}
          completedTodos={completedTodos}
          setCompetedTodos={setCompetedTodos}
        />
      </div>
    </DragDropContext>
  )
}

export default App
