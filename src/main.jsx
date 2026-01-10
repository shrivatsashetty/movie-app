import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import Home from './pages/Home'
import MovieInfo from './pages/MovieInfo'
import NotFoundPage from "./pages/NotFoundPage"
import Test from './pages/Test'

/* import BrowserRouter & RouterProvider from the React-Router library */
import { createBrowserRouter, RouterProvider } from "react-router-dom";


const router = createBrowserRouter([
    // route for the home page of the app
    {
        path: "/",
        element: <Home/>,
        errorElement: <NotFoundPage/>
    },

    // a route for info page of a movie
    {
        path: "/movie",
        element: <MovieInfo/>,
        errorElement: <NotFoundPage/>
    },

    {
        path: "/test",
        element: <Test/>,
        errorElement: <NotFoundPage/>
    },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
