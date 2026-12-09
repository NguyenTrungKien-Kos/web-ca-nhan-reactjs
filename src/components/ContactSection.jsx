import { useState } from 'react'
import { CircleCheck, Send } from 'lucide-react'

const INITIAL_FORM_DATA = {
  name: '',
  email: '',
  message: '',
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateField(fieldName, value) {
  const trimmedValue = value.trim()

  if (fieldName === 'name') {
    if (!trimmedValue) return 'Full name is required.'
    if (trimmedValue.length < 2) {
      return 'Full name must be at least 2 characters.'
    }
    return ''
  }

  if (fieldName === 'email') {
    if (!trimmedValue) return 'Email is required.'
    if (!EMAIL_REGEX.test(trimmedValue)) {
      return 'Please enter a valid email address.'
    }
    return ''
  }

  if (fieldName === 'message') {
    if (!trimmedValue) return 'Message is required.'
    if (trimmedValue.length < 10) {
      return 'Message must be at least 10 characters.'
    }
    return ''
  }

  return ''
}

function validateForm(formData) {
  return {
    name: validateField('name', formData.name),
    email: validateField('email', formData.email),
    message: validateField('message', formData.message),
  }
}

function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA)
  const [errors, setErrors] = useState({})
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    if (submitSuccess) {
      setSubmitSuccess(false)
    }

    if (errors[name]) {
      const nextError = validateField(name, value)
      setErrors((prev) => ({
        ...prev,
        [name]: nextError,
      }))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const validationErrors = validateForm(formData)
    const hasError = Object.values(validationErrors).some(Boolean)

    if (hasError) {
      setErrors(validationErrors)
      setSubmitSuccess(false)
      return
    }

    setErrors({})
    setFormData(INITIAL_FORM_DATA)
    setSubmitSuccess(true)
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-5xl px-4 py-12 md:py-16"
    >
      <h2
        id="contact-heading"
        className="mb-8 text-center text-3xl font-bold tracking-tight text-[#f9f9f9] sm:text-4xl"
      >
        Contact
      </h2>

      <form
        noValidate
        onSubmit={handleSubmit}
        className="mx-auto w-full rounded-2xl border border-slate-300/25 bg-[#1b073d]/75 p-6 shadow-lg backdrop-blur-[2px] sm:p-8 md:w-1/2"
      >
        <div className="mb-5 flex flex-col gap-1.5">
          <label
            htmlFor="name"
            className="text-sm font-semibold text-[#f9f9f9]"
          >
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            placeholder="Nguyen Trung Kien"
            className={`w-full rounded-xl border bg-[#270d54]/90 px-3.5 py-2.5 text-sm text-[#f9f9f9] placeholder:text-slate-300/60 transition-colors ${
              errors.name
                ? 'border-rose-400 focus-visible:outline-rose-400'
                : 'border-slate-400/50 focus:border-[#cb41c6]'
            }`}
          />
          {errors.name && (
            <p
              id="name-error"
              role="alert"
              className="text-sm font-medium text-rose-300"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div className="mb-5 flex flex-col gap-1.5">
          <label
            htmlFor="email"
            className="text-sm font-semibold text-[#f9f9f9]"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            placeholder="you@example.com"
            className={`w-full rounded-xl border bg-[#270d54]/90 px-3.5 py-2.5 text-sm text-[#f9f9f9] placeholder:text-slate-300/60 transition-colors ${
              errors.email
                ? 'border-rose-400 focus-visible:outline-rose-400'
                : 'border-slate-400/50 focus:border-[#cb41c6]'
            }`}
          />
          {errors.email && (
            <p
              id="email-error"
              role="alert"
              className="text-sm font-medium text-rose-300"
            >
              {errors.email}
            </p>
          )}
        </div>

        <div className="mb-6 flex flex-col gap-1.5">
          <label
            htmlFor="message"
            className="text-sm font-semibold text-[#f9f9f9]"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : undefined}
            placeholder="Write at least 10 characters..."
            className={`w-full resize-none rounded-xl border bg-[#270d54]/90 px-3.5 py-2.5 text-sm text-[#f9f9f9] placeholder:text-slate-300/60 transition-colors ${
              errors.message
                ? 'border-rose-400 focus-visible:outline-rose-400'
                : 'border-slate-400/50 focus:border-[#cb41c6]'
            }`}
          />
          {errors.message && (
            <p
              id="message-error"
              role="alert"
              className="text-sm font-medium text-rose-300"
            >
              {errors.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#a21caf] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#86198f] sm:w-auto"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Send</span>
        </button>

        {submitSuccess && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-400/50 bg-emerald-950/75 px-4 py-3 text-sm font-medium text-emerald-200"
          >
            <CircleCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300"
              aria-hidden="true"
            />
            <span>
              Your message passed validation and has been simulated as sent
              successfully!
            </span>
          </div>
        )}
      </form>
    </section>
  )
}

export default ContactSection