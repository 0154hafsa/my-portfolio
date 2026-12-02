import { useState, useRef } from 'react'
import { sendContactEmail } from '../services/emailService'

const INITIAL_VALUES = {
  user_name: '',
  user_email: '',
  subject: '',
  message: ''
}

export function useContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const lastSubmittedRef = useRef(0)

  const validate = (fields) => {
    const nextErrors = {}
    if (!fields.user_name.trim() || fields.user_name.trim().length < 2) {
      nextErrors.user_name = 'Please enter your name (at least 2 characters).'
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(fields.user_email.trim())) {
      nextErrors.user_email = 'Please enter a valid email address.'
    }
    if (!fields.subject.trim() || fields.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).'
    }
    if (!fields.message.trim() || fields.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.'
    }
    return nextErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e, formRef) => {
    e.preventDefault()

    if (status.type === 'submitting') return

    const now = Date.now()
    if (now - lastSubmittedRef.current < 10000) {
      setStatus({
        type: 'error',
        message: 'Please wait a few seconds before sending another message.'
      })
      return
    }

    const validationErrors = validate(values)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before submitting.'
      })
      return
    }

    setStatus({ type: 'submitting', message: '' })

    try {
      await sendContactEmail(formRef.current)
      lastSubmittedRef.current = Date.now()
      setValues(INITIAL_VALUES)
      setErrors({})
      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent. I will get back to you soon.'
      })
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err?.text ||
          err?.message ||
          'Failed to send message. Please try again or use the direct email link.'
      })
    }
  }

  return {
    values,
    errors,
    status,
    handleChange,
    handleSubmit
  }
}