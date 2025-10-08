export const config = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000",
  authUrl: import.meta.env.VITE_AUTH_URL || "api/auth",
  transferUrl: import.meta.env.VITE_TRANSFER_URL || "api/transfer",
  userUrl: import.meta.env.VITE_USER_URL || "api/user",
};
