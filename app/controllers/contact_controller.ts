import type { HttpContext } from '@adonisjs/core/http'
import mail from '@adonisjs/mail/services/main'
import { contactValidator } from '#validators/contact'
import env from '#start/env'
import ContactSpamService from '#services/contact_spam_service'
import { verifyContact } from '#services/turnstile_service'

export default class ContactController {
  async submit({ request, response, session }: HttpContext) {
    const honeypot = request.input('website')

    if (honeypot) {
      return response.noContent()
    }

    const payload = await request.validateUsing(contactValidator)

    // Cloudflare Turnstile verification
    const verified = await verifyContact(
      request.input('cf-turnstile-response'),
      env.get('TURNSTILE_SECRET'),
      env.get('TURNSTILE_HOSTNAMES'),
      env.get('NODE_ENV')
    )

    if (!verified) {
      session.flash('error', 'Vérification impossible. Veuillez réessayer.')

      return response.redirect().back()
    }

    const reservation = await ContactSpamService.reserve(payload.email, payload.message)
    if (!reservation.allowed) {
      session.flash(
        'error',
        'Un message identique a déjà été soumis avec cette adresse au cours des 30 dernières minutes.'
      )
      return response.redirect().toRoute('contact')
    }

    try {
      await mail.send((message) => {
        message
          .to('contact@valdesombilingo.com')
          .replyTo(payload.email)
          .subject(`Portfolio - ${payload.subject}`)
          .htmlView('emails/contact-email', payload)
      })
    } catch (error) {
      await ContactSpamService.release(reservation.key).catch((releaseError) => {
        console.error('Impossible de libérer la réservation du message', releaseError)
      })
      console.error('Erreur SMTP :', error)

      session.flash(
        'error',
        "Une erreur est survenue lors de l'envoi. Veuillez réessayer dans quelques instants."
      )

      return response.redirect().back()
    }

    session.flash('success', 'Merci, votre message a bien été envoyé.')
    return response.redirect().toRoute('contact')
  }
}
