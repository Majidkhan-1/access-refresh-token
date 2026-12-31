import axios from 'axios';
import { AuthContext } from '../features/auth/context/useAuthContext';
import { useContext } from 'react';




export   const useApi = () => {

    const authContext = useContext(AuthContext);

     const api = axios.create({
        baseURL:"http://localhost:5173/api",
        withCredentials:true,
    
    }); 

    api.interceptors.request.use((config)=>{
        config.headers.Authorization = `Bearer ${authContext.accessToken}`

        return config;
    })

    api.interceptors.response.use(response=>response,
        async (error)=>{
            if(error.response && error.response.status === 401){

                const res =await axios.post('/api/auth/refresh');

                authContext.setAccessToken(res.data.accessToken);

                error.config.headers.Authorization = ` Bearer ${res.data.accessToken}`

                return axios(error.config)
            }
        }
    )
    return api;
}






 

