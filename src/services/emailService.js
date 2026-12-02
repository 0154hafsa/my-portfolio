
import emailjs from '@emailjs/browser'

const SERVICE_ID = 'service_sl2xpej'
const TEMPLATE_ID = 'template_j5jomit'
const PUBLIC_KEY = 'MA5Ifdnrk21MUQmb2'

export async function sendContactEmail(formElement) {
  return emailjs.sendForm(
    SERVICE_ID,
    TEMPLATE_ID,
    formElement,
    PUBLIC_KEY
  )
}
