import {createBrowserRouter} from 'react-router'
import Register from '../features/auth/pages/Register'
import Profile from '../features/auth/pages/Profile'

const router = createBrowserRouter([
    {
        path:"",
        element:<Register/>
    },
    {
        path:"/profile",
        element:<Profile/>
    }
]);

export default router;