import {RouterProvider} from 'react-router'
import { router } from '../routes/app.route'

import './App.css'
import { AuthProvider } from '../features/auth/context/useAuthContext'

const App = () => {
  return (
    <>
    <AuthProvider >
      <RouterProvider router={router}/>
    </AuthProvider>  
    </>
  )
}

export default App