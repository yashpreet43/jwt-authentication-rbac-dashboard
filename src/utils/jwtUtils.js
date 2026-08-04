import { jwtDecode } from 'jwt-decode';

// Helper to base64url encode strings (browser compatible)
const base64UrlEncode = (str) => {
  try {
    return btoa(unescape(encodeURIComponent(str)))
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');
  } catch (e) {
    return '';
  }
};

// Generate mock JWT token
export const generateMockJWT = (user, expiresInSeconds = 300) => {
  const header = {
    alg: "HS256",
    typ: "JWT"
  };

  const now = Math.floor(Date.now() / 1000);
  const payload = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    iat: now,
    exp: now + expiresInSeconds
  };

  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  
  // Simulated signature using a mock secret
  const rawSignatureInput = `${encodedHeader}.${encodedPayload}.jwt_dashboard_secret_key_2026`;
  const signature = base64UrlEncode(rawSignatureInput).slice(0, 43);

  return `${encodedHeader}.${encodedPayload}.${signature}`;
};

// Decode token using jwt-decode package
export const decodeJWT = (token) => {
  if (!token) return null;
  try {
    return jwtDecode(token);
  } catch (error) {
    console.error("Token decode error:", error);
    return null;
  }
};

// Validate token structure and check expiration
export const isTokenValid = (token) => {
  if (!token) return false;
  try {
    const decoded = decodeJWT(token);
    if (!decoded || !decoded.exp) return false;
    const now = Math.floor(Date.now() / 1000);
    return decoded.exp > now;
  } catch (error) {
    return false;
  }
};
