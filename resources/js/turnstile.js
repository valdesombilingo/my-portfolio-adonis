let loading

function loadTurnstile() {
  if (window.turnstile) {
    return Promise.resolve(window.turnstile)
  }

  if (!loading) {
    loading = new Promise((resolve, reject) => {
      const script = document.createElement('script')

      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

      script.async = true

      script.onload = () => resolve(window.turnstile)

      script.onerror = () => {
        loading = undefined
        script.remove()
        reject(new Error('Turnstile unavailable'))
      }

      document.head.appendChild(script)
    })
  }

  return loading
}

export function initTurnstile() {
  up.compiler('[data-contact-turnstile]', (element) => {
    const form = element.closest('form')
    const button = form.querySelector('button[type="submit"]')
    const status = form.querySelector('[data-contact-status]')

    let disposed = false
    let widget

    function update(message) {
      if (disposed) return

      button.disabled = Boolean(message)
      status.textContent = message
      status.hidden = !message
    }

    const failed = () =>
      update('Vérification indisponible. Actualisez la page ou utilisez LinkedIn.')

    update('Vérification en cours…')

    const timer = setTimeout(failed, 20000)

    loadTurnstile()
      .then((api) => {
        if (disposed) return

        clearTimeout(timer)

        widget = api.render(element, {
          'sitekey': element.dataset.sitekey,
          'action': 'contact',
          'language': 'fr',
          'size': element.clientWidth < 300 ? 'compact' : 'flexible',
          'theme': 'light',
          'appearance': 'interaction-only',

          'callback': () => update(''),

          'expired-callback': () => update('Renouvellement de la vérification…'),

          'timeout-callback': () => update('Veuillez refaire la vérification.'),

          'error-callback': failed,
        })
      })
      .catch(failed)

    return () => {
      disposed = true
      clearTimeout(timer)

      if (widget !== undefined) {
        window.turnstile.remove(widget)
      }
    }
  })
}
