import React, { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'

const Profile = () => {
  const navigate = useNavigate()
  const { user, accessToken, getProfile, refreshAccessToken, clearAuth, isLoading } = useAuth()

  useEffect(() => {
    const loadProfile = async () => {
      let token = accessToken
      if (!token) token = await refreshAccessToken()
      if (token) await getProfile(token)
    }

    loadProfile()
  }, [])

  const handleSignOut = () => {
    clearAuth()
    navigate('/')
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <section className="w-full max-w-md rounded-xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
        <h1 className="mb-6 text-2xl font-semibold text-white">Profile</h1>
        {isLoading && <p className="text-slate-400">Loading profile...</p>}
        {!isLoading && user && (
          <dl className="space-y-3">
            <div>
              <dt className="text-sm text-slate-400">Name</dt>
              <dd className="text-lg text-white">{user.name}</dd>
            </div>
            <div>
              <dt className="text-sm text-slate-400">Email</dt>
              <dd className="text-lg text-white">{user.email}</dd>
            </div>
          </dl>
        )}
        {!isLoading && !user && (
          <div>
            <p className="mb-4 text-slate-400">You are not signed in.</p>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="rounded-md bg-violet-600 px-4 py-2 text-white hover:bg-violet-500"
            >
              Go to register
            </button>
          </div>
        )}
        {user && (
          <button
            type="button"
            onClick={handleSignOut}
            className="mt-6 rounded-md border border-slate-700 px-4 py-2 text-slate-200 hover:bg-slate-800"
          >
            Clear session
          </button>
        )}
      </section>
    </main>
  )
}

export default Profile