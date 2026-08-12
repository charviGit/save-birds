import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthLayout } from '@/layouts/AuthLayout'
import { Input, Button } from '@/components/ui'
import { useForm, validators } from '@/hooks/useForm'
import { loginVolunteer } from '@/services/api/auth'

interface VolunteerLoginForm {
  mobile: string
  password: string
}

function validate(values: VolunteerLoginForm) {
  const errors: Partial<Record<keyof VolunteerLoginForm, string>> = {}
  const mobileRequired = validators.required(values.mobile)
  errors.mobile = mobileRequired ?? validators.mobile(values.mobile)
  const passErr = validators.required(values.password)
  if (passErr) errors.password = passErr
  Object.keys(errors).forEach((k) => {
    if (!errors[k as keyof VolunteerLoginForm]) delete errors[k as keyof VolunteerLoginForm]
  })
  return errors
}

export default function VolunteerLogin() {
  const { values, errors, touched, setValue, setFieldTouched, validateAll } = useForm(
    { mobile: '', password: '' },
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
      const result = await loginVolunteer(values)
      if (result.error) throw new Error(result.error)
    } catch (err) {
      setStatus('error')
      setErrorMsg(
        err instanceof Error ? err.message : 'Sign in is not available yet — backend integration pending.',
      )
    }
  }

  return (
    <AuthLayout title="Volunteer Sign In" subtitle="View rescue requests near you and manage your availability." accent="clay">
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Mobile Number"
          type="tel"
          required
          placeholder="10-digit mobile number"
          value={values.mobile}
          onChange={(e) => setValue('mobile', e.target.value)}
          onBlur={() => setFieldTouched('mobile')}
          error={touched.mobile ? errors.mobile : undefined}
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

        <Button type="submit" fullWidth size="lg" variant="secondary" loading={status === 'loading'}>
          Sign In
        </Button>

        <p className="text-center text-sm text-ink/60">
          New volunteer? Contact an admin to get registered, or{' '}
          <Link to="/login/admin" className="font-semibold text-forest hover:underline">
            sign in as admin
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}
