import React, { useContext ,useEffect} from 'react'
import { AuthContext } from '../context/useAuthContext'
import { useApi } from '../../../config/apiInstance'

const Profile = () => {

  const authContext = useContext(AuthContext)
  const api = useApi();

  const fetchProfile = async ()=>{
    const res = await api.get('/auth/me');
    authContext.setUser(res.data.data.user)
  }

  useEffect(()=>{
    fetchProfile()
  },[])
  return (
    <div className='flex justify-center flex-col gap-8 font-bold items-center pt-20'>Profile Page
      <main className='bg-blue-400 font-semibold h-90 gap-4 w-100 p-10 flex flex-col border border-black rounded-xl justify-center'>
      <h1 className="">Profile Information</h1>
      <p>Name:{authContext.user?.name}</p>
      <p>Email:{authContext.user?.email}</p>
    </main>
    </div>
  )
}

export default Profile