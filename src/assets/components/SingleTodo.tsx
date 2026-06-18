import React, { useEffect, useRef, useState } from 'react'
import type { Todo } from './model'
import { MdEdit } from 'react-icons/md'
import { MdDelete } from 'react-icons/md'
import { MdOutlineDone } from 'react-icons/md'
import './styles.css'
import { Draggable } from '@hello-pangea/dnd'

interface Props {
  index: number
  todo: Todo
  todos: Todo[]
  setTodos: (todos: Todo[]) => void
}

const SingleTodo = ({ index, todo, todos, setTodos }: Props) => {
  const [edit, setEdit] = useState(false)
  const [editText, setEditText] = useState(todo.todo)

  const handleDelete = () => {
    setTodos(todos.filter((t) => t.id !== todo.id))
  }

  const handleDone = () => {
    setTodos(
      todos.map((t) => (t.id === todo.id ? { ...t, isDone: !t.isDone } : t)),
    )
  }

  const handleEdit = (e: React.FormEvent) => {
    e.preventDefault()
    setTodos(
      todos.map((t) => (t.id === todo.id ? { ...t, todo: editText } : t)),
    )
    setEdit(false)
  }

  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [edit])

  return (
    <Draggable draggableId={todo.id.toString()} index={index}>
      {(provided, snapshot) => (
        <form
          className={`todos-single ${snapshot.isDragging ? 'drag' : ''}`}
          ref={provided.innerRef}
          {...provided.draggableProps} //follows your cursor/finger in real time
          {...provided.dragHandleProps}
          action=""
          onSubmit={handleEdit}
        >
          {edit ? (
            <input
              ref={inputRef}
              className="todos-single-text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
            />
          ) : (
            <span className="todos-single-text">{todo.todo}</span>
          )}
          <div>
            <span className="icon" onClick={() => setEdit(!edit)}>
              <MdEdit />
            </span>
            <span className="icon" onClick={handleDelete}>
              <MdDelete />
            </span>
            <span className="icon" onClick={handleDone}>
              <MdOutlineDone />
            </span>
          </div>
        </form>
      )}
    </Draggable>
  )
}

export default SingleTodo
