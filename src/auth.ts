import type { Middleware } from 'openapi-fetch'
import { useAuthStore } from './stores/auth'

export class AccessToken {
  token: string | null
  tokenType: string | null
  tokenExpiration: number | null

  constructor() {
    this.token = null
    this.tokenType = null
    this.tokenExpiration = null
  }

  async get() {
    if (!useAuthStore().clientId && !useAuthStore().clientSecret) {
      return;
    }
    if (!this.token || !this.tokenExpiration || this.tokenExpiration <= Date.now()) {
      await this.refresh()
    }
    if (!this.token) {
      return
    }
    return `${this.tokenType} ${this.token}`
  }

  async refresh() {
    this.token = null
    this.tokenType = null
    this.tokenExpiration = null

    const { sandboxURL, clientId, clientSecret } = useAuthStore()
    // RFC 6749 section 4.4.2: parameters go in a form-encoded body, not the query string
    const response = await fetch(`${sandboxURL.replace(/\/+$/, '')}/oauth/token`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'client_credentials',
        client_id: clientId,
        client_secret: clientSecret,
      }),
    })
    const data = await response.json()

    if (!data.access_token || !data.token_type || !data.expires_in) {
      console.error(
        `Token request failed (${response.status}): ${data.error_description ?? data.error ?? 'invalid token response'}`,
      )
      return
    }
    this.token = data.access_token
    this.tokenType = data.token_type
    // expires_in is in seconds
    this.tokenExpiration = Date.now() + data.expires_in * 1000
  }
}

export const AuthMiddleware: Middleware = {
  async onRequest({ request }) {
    // Check if accessToken is present
    if (useAuthStore().sandboxURL.length <= 0) {
        return request
    }

    const accessToken = await useAuthStore().accessToken.get();

    if (accessToken) {
      request.headers.set(
          'Authorization',
          accessToken
      )
    }

    return request
  },
}
