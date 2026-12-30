import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'
import useApi from '../../../shared/api'

const Register = () => {
  const navigate = useNavigate()
  const api = useApi();
  const { register: registerUser, isLoading } = useAuth()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm()

  const onSubmit = async (data) => {
    try {
      const res = await api.post('/auth/register',data)
      console.log(res.data)
    
    } catch (error) {
      if (error.errors?.length) {
        error.errors.forEach((fieldError) => {
          if (fieldError.field) {
            setError(fieldError.field, { message: fieldError.message })
          }
        })
      } else {
        setError('root', { message: error.message })
      }
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md rounded-xl border border-slate-800 bg-slate-900 p-6 shadow-xl"
      >
        <h1 className="mb-6 text-2xl font-semibold text-white">Create account</h1>

        <label className="mb-4 block">
          <span className="mb-1 block text-sm text-slate-300">Name</span>
          <input
            {...register('name', {
              required: 'Name is required',
              minLength: { value: 3, message: 'Name must be at least 3 characters' },
            })}
            className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-white outline-none focus:border-violet-500"
          />
          {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>}
        </label>

        <label className="mb-4 block">
          <span className="mb-1 block text-sm text-slate-300">Email</span>
          <input
            type="email"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email',
              },
            })}
            className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-white outline-none focus:border-violet-500"
          />
          {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>}
        </label>

        <label className="mb-5 block">
          <span className="mb-1 block text-sm text-slate-300">Password</span>
          <input
            type="password"
            {...register('password', {
              required: 'Password is required',
              minLength: { value: 6, message: 'Password must be at least 6 characters' },
            })}
            className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-white outline-none focus:border-violet-500"
          />
          {errors.password && <p className="mt-1 text-sm text-red-400">{errors.password.message}</p>}
        </label>

        {errors.root && <p className="mb-4 text-sm text-red-400">{errors.root.message}</p>}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-md bg-violet-600 px-4 py-2 font-medium text-white hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? 'Creating account...' : 'Register'}
        </button>
      </form>
    </main>
  )
}

export default Register