interface Verification {
  success?: boolean
  hostname?: string
  action?: string
}

export async function verifyContact(
  token: unknown,
  secret: string,
  hostnames: string,
  environment: 'development' | 'test' | 'production'
): Promise<boolean> {
  if (typeof token !== 'string' || !token.trim() || token.length > 2048 || !secret.trim()) {
    return false
  }

  const hosts = new Set(
    hostnames
      .split(',')
      .map((host) => host.trim())
      .filter(Boolean)
  )

  if (!hosts.size) return false

  // Official Cloudflare test secret
  const testSecret = secret === '1x0000000000000000000000000000000AA'

  if (testSecret) {
    if (environment !== 'development' && environment !== 'test') {
      return false
    }

    if (token !== 'XXXX.DUMMY.TOKEN.XXXX') {
      return false
    }

    for (const host of hosts) {
      if (host !== 'localhost' && host !== '127.0.0.1') {
        return false
      }
    }
  }

  // Production hostname restrictions
  if (environment === 'production') {
    for (const host of hosts) {
      if (host !== 'valdesombilingo.com' && host !== 'www.valdesombilingo.com') {
        return false
      }
    }
  }

  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(10_000),
      body: new URLSearchParams({
        secret,
        response: token,
      }),
    })

    if (!response.ok) return false

    const result = (await response.json()) as Verification

    // Local test validation
    if (testSecret) {
      return result.success === true && result.hostname === 'example.com' && !result.action
    }

    // Real widget validation
    return (
      result.success === true &&
      result.action === 'contact' &&
      typeof result.hostname === 'string' &&
      hosts.has(result.hostname)
    )
  } catch {
    return false
  }
}
