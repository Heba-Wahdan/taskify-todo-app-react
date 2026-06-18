# Taskify — Drag & Drop Todo App

A todo list application built with React, TypeScript, and Vite, featuring drag-and-drop task management between Active and Completed columns, with persistent storage.

## Demo

![Drag and drop demo](./todo-react.gif)

## Features

- Add, edit, and delete tasks
- Drag and drop tasks between "Active Tasks" and "Completed Tasks" columns
- Data persists across page reloads using localStorage
- Fully typed with TypeScript throughout

## Tech Stack

- React + TypeScript
- Vite
- @hello-pangea/dnd (drag and drop)
- React Icons

## What I Learned

- Managing shared state across multiple components using callback props (lifting state up)
- Implementing drag-and-drop functionality with proper state immutability
- Using localStorage with useEffect for client-side data persistence
- Practical TypeScript: discriminated unions, generics, and typed component props

## Run Locally

\`\`\`bash
git clone https://github.com/Heba-Wahdan/taskify-todo-app-react.git
cd taskify-todo-app-react
npm install
npm run dev
\`\`\`
