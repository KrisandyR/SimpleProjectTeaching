import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, createBrowserRouter, Route, RouterProvider, Routes } from 'react-router-dom'
import Dashboard from './views/Dashboard/Dashboard'
import dashboardRoute from './views/Dashboard/dashboard.router'
import 'bootstrap/dist/css/bootstrap.min.css';
import movieRoute from './views/Movie/movie.router'

function App() {
  // const [count, setCount] = useState(0)

  const routes = createBrowserRouter([
    dashboardRoute,
    movieRoute
  ]);

  return (
    <>
      <RouterProvider router={routes} />
    </>
  )
}

export default App
