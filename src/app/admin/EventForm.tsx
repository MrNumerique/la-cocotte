'use client'
import { useActionState, useEffect, useRef, useState } from 'react'
import { createEventAction } from './actions'

const Field = ({
  label, name, type = 'text', required, placeholder,
}: {
  label: string; name: string; type?: string; required?: boolean; placeholder?: string
}) => (
  <div>
    <label className="block text-zinc-400 text-xs uppercase tracking-wider mb-1.5">
      {label}{required && <span className="text-[#C8FF4F] ml-1">*</span>}
    </label>
    <input
      type={type}
      name={name}
      required={required}
      placeholder={placeholder}
      className="w-full bg-zinc-900 border border-zinc-700 text-white px-3 py-2.5 rounded-lg text-sm focus:outline-none focus:border-[#C8FF4F] transition-colors placeholder:text-zinc-600"
    />
  </div>
)

const EventForm = () => {
  const [state, action, pending] = useActionState(createEventAction, undefined)
  const formRef = useRef<HTMLFormElement>(null)
  const [preview, setPreview] = useState<string | null>(null)

  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset()
      setPreview(null)
    }
  }, [state])

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) { setPreview(null); return }
    setPreview(URL.createObjectURL(file))
  }

  return (
    <form ref={formRef} action={action} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Titre" name="title" required placeholder="Atelier découverte…" />
        <Field label="Date" name="date" type="date" required />
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Heure" name="time" type="time" />
        <Field label="Lieu" name="location" placeholder="La Cocotte — salle atelier" />
      </div>
      <div>
        <label className="block text-zinc-400 text-xs uppercase tracking-wider mb-1.5">
          Description
        </label>
        <textarea
          name="description"
          rows={3}
          placeholder="Détails de l'événement…"
          className="w-full bg-zinc-900 border border-zinc-700 text-white px-3 py-2.5 rounded-lg text-sm focus:outline-none focus:border-[#C8FF4F] transition-colors placeholder:text-zinc-600 resize-none"
        />
      </div>

      {/* Image */}
      <div>
        <label className="block text-zinc-400 text-xs uppercase tracking-wider mb-1.5">
          Image (optionnelle)
        </label>
        <div className="flex gap-4 items-start">
          <label className="cursor-pointer flex-1">
            <div className="bg-zinc-900 border border-zinc-700 border-dashed rounded-lg px-3 py-4 text-center hover:border-[#C8FF4F] transition-colors">
              <p className="text-zinc-500 text-xs">Cliquer pour choisir une image</p>
              <p className="text-zinc-700 text-xs mt-0.5">jpg, png, webp, gif · max 4 Mo</p>
            </div>
            <input
              type="file"
              name="image"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={handleFile}
              className="sr-only"
            />
          </label>
          {preview && (
            <img
              src={preview}
              alt="Aperçu"
              className="w-20 h-20 object-cover rounded-lg border border-zinc-700 shrink-0"
            />
          )}
        </div>
      </div>

      {state?.error && <p className="text-red-400 text-xs">{state.error}</p>}
      {state?.success && <p className="text-[#C8FF4F] text-xs">Événement ajouté.</p>}

      <button
        type="submit"
        disabled={pending}
        className="bg-[#C8FF4F] text-black font-bold text-sm px-6 py-2.5 rounded-lg hover:bg-white transition-colors disabled:opacity-50"
      >
        {pending ? 'Enregistrement…' : "Ajouter l'événement"}
      </button>
    </form>
  )
}

export default EventForm
