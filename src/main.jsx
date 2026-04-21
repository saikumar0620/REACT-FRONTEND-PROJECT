
import { createRoot } from 'react-dom/client'
import "./index.css"
import App from './App.jsx'
import Homepage from './pages/Homepage.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'



const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Homepage />
      }
    ]
  }
])

const root = document.getElementById('root');
createRoot(root).render(
  <RouterProvider router={router} />
)