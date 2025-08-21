import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Todos from './Todos.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.tsx'
import Todo from './Todo.tsx'
import DragAndDrop from './DnD.tsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />
  },
  {
    path: '/todos',
    element: <Todos />
  },
  {
    path: '/todos/:todoId',
    element: <Todo />
  },
  {
    path: '/drag',
    element: <DragAndDrop />,
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
