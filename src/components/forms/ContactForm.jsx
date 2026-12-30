import { useEffect, useRef, useState } from 'react'
import { site } from '../../data/site'
import WaxSeal from '../common/WaxSeal'

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

const FIELDS = [
  { name: 'name', label: 'Name', autoComplete: 'name', maxLength: 100, missing: 'Please sign the letter with your name.' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', maxLength: 200, missing: 'Please add your email so I can reply.' },
  { name: 'subject', label: 'Subject', autoComplete: 'off', maxLength: 150, missing: 'Please add a subject.' },
  { name: 'message', label: 'Message', maxLength: 5000, missing: 'The letter is still blank. Please write a message.' },
]

function validate(letter) {
  const errors = {}
  for (const { name, missing } of FIELDS) {
    if (!letter[name]) errors[name] = missing
  }
  if (letter.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(letter.email)) {
    errors.email = 'This email looks incomplete. It should read like name@example.com.'
  }
  return errors
}

function mailtoLink({ name, email, subject, message }) {
  const body = `${message}\n\n${name}\n${email}`
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

async function post(letter) {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: ACCESS_KEY, ...letter }),
    signal: AbortSignal.timeout(20000),
  })
  const reply = await response.json()
  if (!response.ok || !reply.success) throw new Error(`Web3Forms replied ${response.status}`)
}

function Field({ field, error, defaultValue, onChange }) {
  const { name, label, type, autoComplete, maxLength } = field
  const shared = {
    id: name,
    name,
    defaultValue,
    required: true,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${name}-error` : undefined,
    onChange: () => onChange(name),
    type,
    autoComplete,
    maxLength,
    className:
      'w-full border-b border-mocha bg-transparent px-1 font-body text-lg transition-colors hover:border-navy aria-invalid:border-[#8a2f45] aria-invalid:bg-[#f6e6e4]',
  }
  return (
    <div className={name === 'subject' || name === 'message' ? 'sm:col-span-2' : ''}>
      <label htmlFor={name} className="font-label">
        {label}
      </label>
      {name === 'message' ? (
        <textarea
          {...shared}
          rows="6"
          className={`${shared.className} ruled mt-1 block min-h-54 resize-y border-t border-t-gold/40`}
        />
      ) : (
        <input {...shared} className={`${shared.className} h-12`} />
      )}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 font-label text-[#8a2f45]">
          {error}
        </p>
      )}
    </div>
  )
}

function Sealed({ onAgain }) {
  const heading = useRef(null)
  useEffect(() => heading.current.focus(), [])
  return (
    <div className="py-10 text-center">
      <WaxSeal className="seal-press mx-auto size-32" />
      <h2 ref={heading} tabIndex={-1} className="mt-7 text-4xl font-semibold outline-none">
        Your letter is on its way
      </h2>
      <p className="mx-auto mt-3 max-w-sm text-lg">Thank you for writing. I will reply to the email you gave.</p>
      <button
        type="button"
        onClick={onAgain}
        className="mt-5 min-h-11 cursor-pointer font-label underline decoration-gold underline-offset-4 hover:decoration-navy"
      >
        Write another letter
      </button>
    </div>
  )
}

/**
 * Sends through Web3Forms when VITE_WEB3FORMS_KEY is set. Without it, the letter
 * is handed to the visitor's own email app, and the form says so.
 */
export default function ContactForm({ subject = '' }) {
  const [status, setStatus] = useState('idle') // idle, sending, sent, failed, handed-over
  const [errors, setErrors] = useState({})
  const [fallback, setFallback] = useState('')
  const form = useRef(null)

  async function handleSubmit(event) {
    event.preventDefault()
    if (status === 'sending') return

    const data = new FormData(form.current)
    const letter = Object.fromEntries([...data].map(([key, value]) => [key, value.trim()]))
    const found = validate(letter)
    setErrors(found)
    const firstInvalid = FIELDS.find(({ name }) => found[name])
    if (firstInvalid) {
      setStatus('idle')
      form.current.elements[firstInvalid.name].focus()
      return
    }

    setFallback(mailtoLink(letter))
    if (!ACCESS_KEY) {
      window.location.href = mailtoLink(letter)
      setStatus('handed-over')
      return
    }
    setStatus('sending')
    try {
      await post(letter)
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  const clearError = (name) => setErrors((current) => ({ ...current, [name]: undefined }))

  if (status === 'sent') return <Sealed onAgain={() => setStatus('idle')} />

  const sending = status === 'sending'
  return (
    <form ref={form} onSubmit={handleSubmit} noValidate aria-label="Letter to Jerra" className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
      {FIELDS.map((field) => (
        <Field
          key={field.name}
          field={field}
          error={errors[field.name]}
          defaultValue={field.name === 'subject' ? subject : ''}
          onChange={clearError}
        />
      ))}
      {/* Left unticked by people, ticked by bots; Web3Forms discards those. */}
      <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" className="hidden" />

      <div className="sm:col-span-2">
        <button
          type="submit"
          aria-disabled={sending}
          className="bound inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-3 bg-navy px-9 py-3 font-label tracking-[0.05em] text-ivory hover:bg-ink aria-disabled:cursor-wait aria-disabled:bg-mocha sm:w-auto"
        >
          {sending ? 'Sending your letter…' : 'Seal and Send Letter'}
        </button>
        <div role="status" className="mt-4">
          {status === 'failed' && (
            <p className="border-l-3 border-[#8a2f45] pl-4">
              The letter could not be sent. Your words are still here, so you can try again or{' '}
              <a href={fallback} className="underline decoration-gold underline-offset-4">
                send it from your email app
              </a>
              .
            </p>
          )}
          {status === 'handed-over' && (
            <p className="border-l-3 border-gold pl-4">
              Your email app should now be open with this letter inside. Press send there to finish. If
              nothing opened, write to{' '}
              <a href={fallback} className="break-words underline decoration-gold underline-offset-4">
                {site.email}
              </a>
              .
            </p>
          )}
        </div>
      </div>
    </form>
  )
}
