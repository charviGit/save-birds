import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthLayout } from '@/layouts/AuthLayout'
import { Input, Button } from '@/components/ui'
import { useForm, validators } from '@/hooks/useForm'
import { loginAdmin } from '@/services/api/auth'

interface AdminLoginForm {
  email: string
  password: string
}

function validate(values: AdminLoginForm) {
  const errors: Partial<Record<keyof AdminLoginForm, string>> = {}
  const emailRequired = validators.required(values.email)
  errors.email = emailRequired ?? validators.email(values.email)
  const passErr = validators.required(values.password)
  if (passErr) errors.password = passErr
  Object.keys(errors).forEach((k) => {
    if (!errors[k as keyof AdminLoginForm]) delete errors[k as keyof AdminLoginForm]
  })
  return errors
}

export default function AdminLogin() {
  const { values, errors, touched, setValue, setFieldTouched, validateAll } = useForm(
    { email: '', password: '' },
    validate,
  )
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateAll()) return
    setStatus('loading')
    setErrorMsg(null)
    try {
      const result = await loginAdmin(values)
      if (result.error) throw new Error(result.error)
    } catch (err) {
      setStatus('error')
      setErrorMsg(
        err instanceof Error ? err.message : 'Sign in is not available yet — backend integration pending.',
      )
    }
  }

  return (
    <AuthLayout title="Admin Sign In" subtitle="Manage rescue requests, volunteers, and reports." accent="forest">
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Email Address"
          type="email"
          required
          placeholder="admin@savebirds.org"
          value={values.email}
          onChange={(e) => setValue('email', e.target.value)}
          onBlur={() => setFieldTouched('email')}
          error={touched.email ? errors.email : undefined}
        />
        <Input
          label="Password"
          type="password"
          required
          placeholder="••••••••"
          value={values.password}
          onChange={(e) => setValue('password', e.target.value)}
          onBlur={() => setFieldTouched('password')}
          error={touched.password ? errors.password : undefined}
        />

        {status === 'error' && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {errorMsg}
          </div>
        )}

        <Button type="submit" fullWidth size="lg" loading={status === 'loading'}>
          Sign In
        </Button>

        <p className="text-center text-sm text-ink/60">
          Are you a rescue volunteer?{' '}
          <Link to="/login/volunteer" className="font-semibold text-forest hover:underline">
            Volunteer login
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}
