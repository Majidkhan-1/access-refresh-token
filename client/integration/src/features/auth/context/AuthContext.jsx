import { createContext, useContext, useState } from 'react'


const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [accessToken, setAccessToken] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  // const register = async (data) => {
  //   setIsLoading(true)
  //   setError(null)

  //   try {
  //     const result = await authApi.register(data)
  //     setAccessToken(result.accessToken)
  //     setUser(result.data.user)
  //     return result
  //   } catch (err) {
  //     setError(err)
  //     throw err
  //   } finally {
  //     setIsLoading(false)
  //   }
  // }

  // const getProfile = async (token = accessToken) => {
  //   if (!token) return null

  //   setIsLoading(true)
  //   setError(null)

  //   try {
  //     const result = await authApi.getProfile(token)
  //     setUser(result.data.user)
  //     return result.data.user
  //   } catch (err) {
  //     setError(err)
  //     return null
  //   } finally {
  //     setIsLoading(false)
  //   }
  // }

  // const refreshAccessToken = async () => {
  //   try {
  //     const result = await authApi.refresh()
  //     setAccessToken(result.accessToken)
  //     return result.accessToken
  //   } catch {
  //     setAccessToken(null)
  //     setUser(null)
  //     return null
  //   }
  // }

  const clearAuth = () => {
    setUser(null)
    setAccessToken(null)
    setError(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        isLoading,
        error,
     

        clearAuth,
        setAccessToken,
        setIsLoading,
        setUser,
        setError
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }

  return context
}
