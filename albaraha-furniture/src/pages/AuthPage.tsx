import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { useAuth } from '../contexts/AuthContext'

type AuthMode = 'login' | 'register' | 'forgotPassword'

const AuthPage = () => {
  const { t } = useLanguage()
  const { user, signIn, signUp } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState<AuthMode>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  // Redirect if user is already logged in
  useEffect(() => {
    if (user) {
      navigate('/userdash')
    }
  }, [user, navigate])

  const validateForm = () => {
    setError('')

    if (!email) {
      setError('Email is required')
      return false
    }

    if (mode !== 'forgotPassword') {
      if (!password) {
        setError('Password is required')
        return false
      }

      if (password.length < 6) {
        setError('Password must be at least 6 characters')
        return false
      }
    }

    if (mode === 'register') {
      if (password !== confirmPassword) {
        setError('Passwords do not match')
        return false
      }
    }

    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setLoading(true)
    setError('')
    setSuccess('')

    try {
      if (mode === 'login') {
        const { error } = await signIn(email, password)
        if (error) throw error
      } else if (mode === 'register') {
        const { error } = await signUp(email, password)
        if (error) throw error
        setSuccess('Registration successful! Please check your email for verification.')
      } else if (mode === 'forgotPassword') {
        // In a real app, you would call a password reset function
        setSuccess('Password reset instructions sent to your email.')
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const switchMode = (newMode: AuthMode) => {
    setMode(newMode)
    setError('')
    setSuccess('')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 py-20">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-lg">
        {/* Header */}
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold">
            {mode === 'login'
              ? t('auth.login.title')
              : mode === 'register'
              ? t('auth.register.title')
              : t('auth.forgotPassword.title')}
          </h1>
          <p className="text-gray-600">
            {mode === 'login'
              ? t('auth.login.description')
              : mode === 'register'
              ? t('auth.register.description')
              : t('auth.forgotPassword.description')}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-700">
              {t('auth.login.email')}
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/50"
              required
            />
          </div>

          {/* Password - only for login and register */}
          {mode !== 'forgotPassword' && (
            <div>
              <label htmlFor="password" className="mb-1 block text-sm font-medium text-gray-700">
                {t('auth.login.password')}
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/50"
                required
              />
            </div>
          )}

          {/* Confirm Password - only for register */}
          {mode === 'register' && (
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                {t('auth.register.confirmPassword')}
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/50"
                required
              />
            </div>
          )}

          {/* Error message */}
          {error && <div className="rounded-md bg-red-50 p-3 text-sm text-red-800">{error}</div>}

          {/* Success message */}
          {success && (
            <div className="rounded-md bg-green-50 p-3 text-sm text-green-800">{success}</div>
          )}

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-gold px-4 py-2 text-black hover:bg-gold/80 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 disabled:bg-gray-400"
          >
            {loading
              ? 'Processing...'
              : mode === 'login'
              ? t('auth.login.submit')
              : mode === 'register'
              ? t('auth.register.submit')
              : t('auth.forgotPassword.submit')}
          </button>
        </form>

        {/* Mode switchers */}
        <div className="mt-6 text-center text-sm">
          {mode === 'login' && (
            <>
              <button
                onClick={() => switchMode('forgotPassword')}
                className="text-gold hover:underline"
              >
                {t('auth.login.forgotPassword')}
              </button>
              <div className="mt-4">
                {t('auth.login.noAccount')}{' '}
                <button onClick={() => switchMode('register')} className="text-gold hover:underline">
                  {t('auth.login.register')}
                </button>
              </div>
            </>
          )}

          {mode === 'register' && (
            <div>
              {t('auth.register.haveAccount')}{' '}
              <button onClick={() => switchMode('login')} className="text-gold hover:underline">
                {t('auth.register.login')}
              </button>
            </div>
          )}

          {mode === 'forgotPassword' && (
            <button onClick={() => switchMode('login')} className="text-gold hover:underline">
              {t('auth.forgotPassword.backToLogin')}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default AuthPage