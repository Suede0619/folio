import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'
import DisciplinePage from './pages/DisciplinePage'
import ProjectPage from './pages/ProjectPage'
import About from './pages/About'
import NotFound from './pages/NotFound'
import './styles.css'

const router = createBrowserRouter(
  [
    {
      element: <App />,
      errorElement: <NotFound />,
      children: [
        { path: '/', element: <Home /> },
        { path: '/work/:disciplineId', element: <DisciplinePage /> },
        { path: '/work/:disciplineId/:slug', element: <ProjectPage /> },
        { path: '/about', element: <About /> },
        { path: '*', element: <NotFound /> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' },
)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
