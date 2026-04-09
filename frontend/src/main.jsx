import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import './index.css'
import App from './App.jsx'
import MyHome from './pages/MyHome/MyHome.jsx'
import Cart from './pages/Cart/Cart.jsx'
import SignUp from './pages/Signup/SignUp.jsx'
import Login from './pages/Login/Login.jsx'



const router = createBrowserRouter([
  { path: '/', element: <MyHome/> },
  {path:'/cart', element: <Cart/>},
  {path:'/up', element: <SignUp/>},
  {path: '/in', element: <Login/>}
])

createRoot(document.getElementById('root')).render(

  <StrictMode>
    <RouterProvider router={router}>
      <App />
    </RouterProvider>
  </StrictMode>,
)
