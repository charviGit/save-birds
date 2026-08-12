import { useState } from 'react'
import { PublicLayout } from '@/layouts/PublicLayout'
import { Card, Input, TextArea, Select, FileInput, Button } from '@/components/ui'
import { useForm, validators } from '@/hooks/useForm'
import { submitRescueReport } from '@/services/api/reports'
import type { RescueReportFormData, BirdCondition } from '@/types'

const birdConditions: { value: BirdCondition; label: string }[] = [
  { value: 'injured', label: 'Injured / Wounded' },
  { value: 'sick', label: 'Sick / Weak' },
  { value: 'trapped', label: 'Trapped or Entangled' },
  { value: 'orphaned_chick', label: 'Orphaned Chick' },
  { value: 'unable_to_fly', label: 'Unable to Fly' },
  { value: 'unknown', label: 'Not Sure' },
]

const initialValues: RescueReportFormData = {
  name: '',
  mobile: '',
  email: '',
  birdType: '',
  birdCondition: '',
  description: '',
  location: '',
  photo: null,
  video: null,
}

const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const VIDEO_TYPES = ['video/mp4', 'video/quicktime', 'video/webm']

function validate(values: RescueReportFormData) {
  const errors: Partial<Record<keyof RescueReportFormData, string>> = {}

  const nameErr = validators.required(values.name)
  if (nameErr) errors.name = nameErr

  const mobileRequired = validators.required(values.mobile)
  errors.mobile = mobileRequired ?? validators.mobile(values.mobile)

  const emailRequired = validators.required(values.email)
  errors.email = emailRequired ?? validators.email(values.email)

  const birdTypeErr = validators.required(values.birdType)
  if (birdTypeErr) errors.birdType = birdTypeErr

  const conditionErr = validators.required(values.birdCondition)
  if (conditionErr) errors.birdCondition = 'Please select the bird\'s condition'

  const descErr = validators.required(values.description)
  if (descErr) errors.description = descErr
  else if (values.description.length < 15) errors.description = 'Please add a little more detail (min 15 characters)'

  const locationErr = validators.required(values.location)
  if (locationErr) errors.location = locationErr

  const photoSizeErr = validators.maxFileSize(values.photo, 10)
  const photoTypeErr = validators.fileType(values.photo, IMAGE_TYPES, 'Photo must be JPG, PNG, or WEBP')
  if (photoSizeErr) errors.photo = photoSizeErr
  else if (photoTypeErr) errors.photo = photoTypeErr

  const videoSizeErr = validators.maxFileSize(values.video, 50)
  const videoTypeErr = validators.fileType(values.video, VIDEO_TYPES, 'Video must be MP4, MOV, or WEBM')
  if (videoSizeErr) errors.video = videoSizeErr
  else if (videoTypeErr) errors.video = videoTypeErr

  // strip undefined
  Object.keys(errors).forEach((k) => {
    if (!errors[k as keyof RescueReportFormData]) delete errors[k as keyof RescueReportFormData]
  })
  return errors
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'error'

export default function Report() {
  const { values, errors, touched, setValue, setFieldTouched, validateAll, reset } = useForm(
    initialValues,
    validate,
  )
  const [submitState, setSubmitState] = useState<SubmitState>('idle')
  const [submitError, setSubmitError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateAll()) return

    setSubmitState('submitting')
    setSubmitError(null)
    try {
      const result = await submitRescueReport(values)
      if (result.error) throw new Error(result.error)
      setSubmitState('success')
      reset()
    } catch (err) {
      // Expected right now: the backend isn't connected yet (see services/api).
      // This surfaces a clear, honest error instead of pretending to succeed.
      setSubmitState('error')
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Could not submit your report right now. Please try again shortly.',
      )
    }
  }

  if (submitState === 'success') {
    return (
      <PublicLayout>
        <div className="container-page section-pad flex justify-center">
          <Card className="max-w-lg text-center" padded>
            <span className="text-5xl">✅</span>
            <h1 className="mt-4 text-2xl font-semibold text-forest-dark">Report received</h1>
            <p className="mt-3 text-ink/65">
              Thank you for helping a bird in need. A volunteer near your location will be
              notified shortly. Keep the bird calm, warm, and undisturbed until help arrives.
            </p>
            <Button className="mt-6" onClick={() => setSubmitState('idle')}>
              Submit another report
            </Button>
          </Card>
        </div>
      </PublicLayout>
    )
  }

  return (
    <PublicLayout>
      <div className="bg-forest-dark py-14 text-center text-cream">
        <div className="container-page">
          <span className="eyebrow text-sky-light">Emergency Report</span>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Report an Injured Bird</h1>
          <p className="mx-auto mt-3 max-w-xl text-cream/70">
            Fill in as much detail as you can — the more we know, the faster a volunteer can help.
          </p>
        </div>
      </div>

      <div className="container-page section-pad">
        <form onSubmit={handleSubmit} className="mx-auto max-w-3xl">
          <Card className="space-y-8" padded>
            <fieldset className="space-y-5">
              <legend className="text-lg font-semibold text-forest-dark">Your Details</legend>
              <div className="grid gap-5 sm:grid-cols-2">
                <Input
                  label="Full Name"
                  required
                  placeholder="e.g. Priya Shah"
                  value={values.name}
                  onChange={(e) => setValue('name', e.target.value)}
                  onBlur={() => setFieldTouched('name')}
                  error={touched.name ? errors.name : undefined}
                />
                <Input
                  label="Mobile Number"
                  required
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={values.mobile}
                  onChange={(e) => setValue('mobile', e.target.value)}
                  onBlur={() => setFieldTouched('mobile')}
                  error={touched.mobile ? errors.mobile : undefined}
                />
              </div>
              <Input
                label="Email Address"
                required
                type="email"
                placeholder="you@example.com"
                value={values.email}
                onChange={(e) => setValue('email', e.target.value)}
                onBlur={() => setFieldTouched('email')}
                error={touched.email ? errors.email : undefined}
              />
            </fieldset>

            <fieldset className="space-y-5 border-t border-forest/10 pt-6">
              <legend className="text-lg font-semibold text-forest-dark">Bird Details</legend>
              <div className="grid gap-5 sm:grid-cols-2">
                <Input
                  label="Bird Type / Species"
                  required
                  placeholder="e.g. Pigeon, Kite, Sparrow (or 'not sure')"
                  value={values.birdType}
                  onChange={(e) => setValue('birdType', e.target.value)}
                  onBlur={() => setFieldTouched('birdType')}
                  error={touched.birdType ? errors.birdType : undefined}
                />
                <Select
                  label="Bird Condition"
                  required
                  value={values.birdCondition}
                  onChange={(e) => setValue('birdCondition', e.target.value as BirdCondition)}
                  onBlur={() => setFieldTouched('birdCondition')}
                  error={touched.birdCondition ? errors.birdCondition : undefined}
                >
                  <option value="">Select condition</option>
                  {birdConditions.map((c) => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </Select>
              </div>
              <TextArea
                label="Description"
                required
                placeholder="Describe what happened, visible injuries, behavior, etc."
                value={values.description}
                onChange={(e) => setValue('description', e.target.value)}
                onBlur={() => setFieldTouched('description')}
                error={touched.description ? errors.description : undefined}
              />
              <Input
                label="Current Location"
                required
                placeholder="Address, landmark, or area name"
                value={values.location}
                onChange={(e) => setValue('location', e.target.value)}
                onBlur={() => setFieldTouched('location')}
                error={touched.location ? errors.location : undefined}
                hint="Be as specific as possible — this helps volunteers find the bird quickly."
              />
            </fieldset>

            <fieldset className="space-y-5 border-t border-forest/10 pt-6">
              <legend className="text-lg font-semibold text-forest-dark">Photo & Video (optional)</legend>
              <div className="grid gap-5 sm:grid-cols-2">
                <FileInput
                  label="Upload Photo"
                  accept="image/jpeg,image/png,image/webp"
                  maxSizeMb={10}
                  value={values.photo}
                  onChange={(file) => setValue('photo', file)}
                  error={errors.photo}
                  hint="JPG, PNG or WEBP — up to 10MB"
                />
                <FileInput
                  label="Upload Video"
                  accept="video/mp4,video/quicktime,video/webm"
                  maxSizeMb={50}
                  value={values.video}
                  onChange={(file) => setValue('video', file)}
                  error={errors.video}
                  hint="MP4, MOV or WEBM — up to 50MB"
                />
              </div>
            </fieldset>

            {submitState === 'error' && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                <strong className="font-semibold">Couldn't submit report.</strong> {submitError}
              </div>
            )}

            <Button type="submit" size="lg" fullWidth loading={submitState === 'submitting'}>
              {submitState === 'submitting' ? 'Submitting…' : 'Submit Report'}
            </Button>
            <p className="text-center text-xs text-ink/50">
              For life-threatening emergencies, please also call our helpline at +91 8849811986.
            </p>
          </Card>
        </form>
      </div>
    </PublicLayout>
  )
}
