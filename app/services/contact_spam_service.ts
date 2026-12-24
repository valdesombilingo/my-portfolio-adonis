import { createHash } from 'node:crypto'
import limiter from '@adonisjs/limiter/services/main'

const duplicateLimiter = limiter.use('database', {
  requests: 1,
  duration: '30 minutes',
})

export default class ContactSpamService {
  private static normalize(value: string) {
    return value.normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ')
  }

  static fingerprint(email: string, message: string) {
    const content = JSON.stringify([this.normalize(email), this.normalize(message)])

    return createHash('sha256').update(content).digest('hex')
  }

  static async reserve(email: string, message: string) {
    const hash = this.fingerprint(email, message)
    const key = `contact:duplicate:${hash}`

    const result = await duplicateLimiter.increment(key)

    return {
      key,
      allowed: result.consumed <= result.limit,
    }
  }

  static async release(key: string) {
    await duplicateLimiter.delete(key)
  }
}
