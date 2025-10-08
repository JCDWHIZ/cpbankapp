/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
  readonly VITE_AUTH_URL: string
  readonly VITE_TRANSFER_URL: string
  readonly VITE_USER_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
