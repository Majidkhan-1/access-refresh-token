import React from 'react'
import {RouterProvider} from 'react-router'
import router from './app.route'
import { AuthProvider } from '../features/auth/context/AuthContext'

const App = () => {
  return (
    <AuthProvider>
      <RouterProvider router={router}/>
    </AuthProvider>
  )
}

export default App