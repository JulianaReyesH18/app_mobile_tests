import {Buffer} from 'buffer';

interface TokenPayload {
  token_type: string;
  exp: number;
  iat: number;
  jti: string;
  user_id: string;
  permissions: string[];
  cid: string;
}

class AuthenticationUtils {
  static isTokenExpired(token: string): boolean {
    // Split the token into its parts
    const base64Url = token.split('.')[1]; // Gets the payload
    if (!base64Url) {
      throw new Error('Invalid token.');
    }

    // Decode the payload from base64 to string using Buffer
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const payload = JSON.parse(Buffer.from(base64, 'base64').toString());

    // Get the current date/time and the token's expiration date
    const now = Math.floor(Date.now() / 1000); // Current time in seconds
    const exp = payload.exp;

    // Compare the current date/time with the token's expiration date
    return now >= exp;
  }

  static getTokenPayload(token: string): TokenPayload | null {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) {
        throw new Error('Invalid JWT token format');
      }

      const base64Url = parts[1];
      if (!base64Url) {
        throw new Error('Invalid JWT payload');
      }

      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = Buffer.from(base64, 'base64').toString('utf8');
      const payload = JSON.parse(jsonPayload);

      return payload;
    } catch (error) {
      return null;
    }
  }
}

export default AuthenticationUtils;
