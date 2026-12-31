import {createBrowserRouter} from 'react-router'
import Register from '../features/auth/pages/Register'
import Profile from '../features/auth/pages/Profile'

export const router = createBrowserRouter([
    {
        path:"/register",
        element:<Register/>
    },
    {
        path:"/profile",
        element:<Profile/>
    }
]);

