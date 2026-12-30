import axios from 'axios';
import { useAuth } from '../features/auth/context/AuthContext';

const api = axios.create({
    baseURL:"http://localhost:5173/api",
    withCredentials:true,
});

const useApi =()=>{
    const {accessToken} = useAuth();
    const authContext = useAuth();

       api.interceptors.request.use(config => {

        config.headers.Authorization = `Bearer ${authContext.accessToken}`

        return config

    },
    (error)=>{
         return Promise.reject(error)
    })
    return api
}

export default useApi