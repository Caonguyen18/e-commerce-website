export function generateToken(length = 20) {
  const chars =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  return Array.from(
    { length },
    () => chars[Math.floor(Math.random() * chars.length)]
  ).join("");
}

export function setTokens(
  accessToken: string,
  refreshToken: string,
  accessExpiresIn: number,
  refreshExpiresIn: number
) {
  const now = Date.now();
  localStorage.setItem("accessToken", accessToken);
  localStorage.setItem("refreshToken", refreshToken);
  localStorage.setItem("accessTokenExpiry", (now + accessExpiresIn).toString());
  localStorage.setItem(
    "refreshTokenExpiry",
    (now + refreshExpiresIn).toString()
  );
}

export function getAccessToken() {
  return localStorage.getItem("accessToken");
}

export function getRefreshToken() {
  return localStorage.getItem("refreshToken");
}

export function clearTokens() {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("accessTokenExpiry");
  localStorage.removeItem("refreshTokenExpiry");
}

export function isAccessTokenExpired() {
  const expiry = localStorage.getItem("accessTokenExpiry");
  return expiry ? Date.now() > Number(expiry) : true;
}

export function isRefreshTokenExpired() {
  const expiry = localStorage.getItem("refreshTokenExpiry");
  return expiry ? Date.now() > Number(expiry) : true;
}

export function refreshAccessToken() {
  if (!isRefreshTokenExpired()) {
    const newAccessToken = generateToken(20);
    const accessExpiresIn = 1000 * 60 * 5; // 5 phút
    localStorage.setItem("accessToken", newAccessToken);
    localStorage.setItem(
      "accessTokenExpiry",
      (Date.now() + accessExpiresIn).toString()
    );
    return newAccessToken;
  }
  return null;
}
