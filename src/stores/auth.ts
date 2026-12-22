import { AccessToken } from '@/auth'
import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: (): {
    sandboxURL: string,
    clientSecret: string,
    clientId: string,
    requestor: string,
    accessToken: AccessToken
  } => ({
    sandboxURL: localStorage.getItem("sandboxURL") ?? '',
    clientSecret: localStorage.getItem("clientSecret") ?? '',
    clientId: localStorage.getItem("clientId") ?? '',
    requestor: localStorage.getItem("requestor") ?? '',
    accessToken: new AccessToken(),
  }),
  actions: {
    setAccessDetails(sandboxURL: string, clientId: string, clientSecret: string, requestor: string) {
      this.sandboxURL = sandboxURL
      this.clientSecret = clientSecret
      this.clientId = clientId
      this.requestor = requestor
      // Drop any token issued for the previous connection
      this.accessToken = new AccessToken()
      localStorage.setItem("sandboxURL", sandboxURL);
      localStorage.setItem("clientSecret", clientSecret);
      localStorage.setItem("clientId", clientId);
      localStorage.setItem("requestor", requestor);
    },
  },
})
