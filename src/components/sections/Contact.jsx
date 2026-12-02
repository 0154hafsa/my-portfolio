import { useRef } from 'react'
import { Mail, Send } from 'lucide-react'
import { useContactForm } from '../../hooks/useContactForm'
import Footer from '../layout/Footer'

export default function Contact() {
  const formRef = useRef(null)
  const { values, errors, status, handleChange, handleSubmit } = useContactForm()
  const isSubmitting = status.type === 'submitting'

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-content">
            <span className="eyebrow">04 / CONTACT</span>
            <h2>
              Let&apos;s build something <span>together.</span>
            </h2>
            <p>
              Have a project idea, internship opportunity, or feedback on my work? Send a message
              directly through the form and it will reach my inbox.
            </p>

            <div className="contact-fallback">
              <p>Prefer your own email client?</p>
              <a href="mailto:malihasehar954@gmail.com" className="mailto-fallback">
                <Mail size={16} /> malihasehar954@gmail.com
              </a>
            </div>
          </div>

          <form
            ref={formRef}
            onSubmit={(e) => handleSubmit(e, formRef)}
            className="contact-form-card"
            noValidate
          >
            <div className="form-group">
              <label htmlFor="user_name">Your Name</label>
              <input
                id="user_name"
                name="user_name"
                type="text"
                placeholder="e.g. Ayesha Khan"
                value={values.user_name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.user_name)}
                required
              />
              {errors.user_name && <span className="field-error">{errors.user_name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="user_email">Your Email</label>
              <input
                id="user_email"
                name="user_email"
                type="email"
                placeholder="you@example.com"
                value={values.user_email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.user_email)}
                required
              />
              {errors.user_email && <span className="field-error">{errors.user_email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="Frontend Project / Collaboration"
                value={values.subject}
                onChange={handleChange}
                aria-invalid={Boolean(errors.subject)}
                required
              />
              {errors.subject && <span className="field-error">{errors.subject}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder="Write your message here..."
                value={values.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                required
              />
              {errors.message && <span className="field-error">{errors.message}</span>}
            </div>

            <button
              type="submit"
              className="submit-button"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
            >
             {isSubmitting ? 'Sending Message...' : 'Send Message'}
              <Send size={16} />
            </button>

            {status.message && (
              <div
                role="status"
                aria-live="polite"
                className={`form-status ${status.type === 'success' ? 'success' : 'error'}`}
              >
                {status.message}
              </div>
            )}
          </form>
        </div>

        <Footer />
      </div>
    </section>
  )
}