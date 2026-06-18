import React from 'react'
import './styles.css'
import type { Todo } from './model'
import SingleTodo from './SingleTodo'
import { Droppable } from '@hello-pangea/dnd'

interface Props {
  todos: Todo[]
  setTodos: (todos: Todo[]) => void
  completedTodos: Todo[]
  setCompetedTodos: (todos: Todo[]) => void
}

const TodoList = ({
  todos,
  setTodos,
  completedTodos,
  setCompetedTodos,
}: Props) => {
  return (
    <div className="container">
      <Droppable droppableId="TodosList">
        {(provided, snapshot) => (
          <div
            className={`todos ${snapshot.isDraggingOver ? 'dragactive' : ''}`}
            ref={provided.innerRef}
            {...provided.droppableProps} // so react DND can control this as droppable zone
          >
            <span className="todos-heading">Active Tasks</span>
            <div className="itemList">
              {todos.map((item, index) => (
                <SingleTodo
                  key={item.id}
                  index={index}
                  todo={item}
                  todos={todos}
                  setTodos={setTodos}
                />
              ))}
              {provided.placeholder}
            </div>
          </div>
        )}
      </Droppable>

      <Droppable droppableId="TodosRemove">
        {(provided, snapshot) => (
          <div
            className={`todos remove ${snapshot.isDraggingOver ? 'dragcomplete' : ''}`}
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            <span className="todos-heading">Completed Tasks</span>
            <div className="itemList">
              {completedTodos.map((item, index) => (
                <SingleTodo
                  key={item.id}
                  index={index}
                  todo={item}
                  todos={completedTodos}
                  setTodos={setCompetedTodos}
                />
              ))}
              {provided.placeholder}
            </div>
          </div>
        )}
      </Droppable>
    </div>
  )
}

export default TodoList
