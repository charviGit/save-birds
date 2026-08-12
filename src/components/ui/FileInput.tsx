import { useRef, useState, type ChangeEvent } from 'react'

interface FileInputProps {
  label: string
  accept: string
  maxSizeMb: number
  hint?: string
  error?: string
  required?: boolean
  value: File | null
  onChange: (file: File | null) => void
}

export function FileInput({ label, accept, maxSizeMb, hint, error, required, value, onChange }: FileInputProps) {
  const ref = useRef<HTMLInputElement>(null)
  const [dragOver, setDragOver] = useState(false)

  const handleFiles = (files: FileList | null) => {
    const file = files?.[0] ?? null
    onChange(file)
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold text-forest-dark">
        {label}
        {required && <span className="text-clay"> *</span>}
      </label>
      <div
        onClick={() => ref.current?.click()}
        onDragOver={(e) => {
          e.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragOver(false)
          handleFiles(e.dataTransfer.files)
        }}
        className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed px-4 py-6 text-center transition-colors ${
          error ? 'border-red-300 bg-red-50' : dragOver ? 'border-forest bg-forest/5' : 'border-forest/20 bg-white hover:border-forest/40'
        }`}
      >
        {value ? (
          <p className="text-sm font-medium text-forest-dark break-all">{value.name}</p>
        ) : (
          <>
            <p className="text-sm font-medium text-forest">Click to upload or drag & drop</p>
            <p className="text-xs text-ink/50">Max {maxSizeMb}MB</p>
          </>
        )}
        <input
          ref={ref}
          type="file"
          accept={accept}
          onChange={(e: ChangeEvent<HTMLInputElement>) => handleFiles(e.target.files)}
          className="hidden"
        />
      </div>
      {value && (
        <button
          type="button"
          onClick={() => onChange(null)}
          className="self-start text-xs font-medium text-clay hover:underline"
        >
          Remove file
        </button>
      )}
      {error ? <p className="text-sm text-red-600">{error}</p> : hint ? <p className="text-sm text-ink/50">{hint}</p> : null}
    </div>
  )
}
