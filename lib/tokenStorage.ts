const ACCESS_KEY = "padilearn-access-token";
const REFRESH_KEY = "padilearn-refresh-token";

const isBrowser = () => typeof window !== "undefined";

export const saveTokens = (accessToken: string, refreshToken: string) => {
  if (!isBrowser()) return;
  window.localStorage.setItem(ACCESS_KEY, accessToken);
  window.localStorage.setItem(REFRESH_KEY, refreshToken);
};

export const getAccessToken = () => (isBrowser() ? window.localStorage.getItem(ACCESS_KEY) : null);
export const getRefreshToken = () => (isBrowser() ? window.localStorage.getItem(REFRESH_KEY) : null);

export const clearTokens = () => {
  if (!isBrowser()) return;
  window.localStorage.removeItem(ACCESS_KEY);
  window.localStorage.removeItem(REFRESH_KEY);
};
