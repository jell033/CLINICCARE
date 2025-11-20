// lib/middleware/authMiddleware.js
import { verify } from "jsonwebtoken";

export function requireAuth(handler) {
  return async (req, res) => {
    try {
      // Check token from headers or cookies
      const authHeader = req.headers.authorization;
      let token = null;

      if (authHeader && authHeader.startsWith("Bearer ")) {
        token = authHeader.split(" ")[1];
      } else if (req.cookies && req.cookies.token) {
        token = req.cookies.token;
      }

      if (!token) {
        return res.status(401).json({ error: "Not authenticated" });
      }

      const decoded = verify(token, process.env.JWT_SECRET);
      req.user = decoded; // { userId, roleId, iat, exp }

      return handler(req, res);
    } catch (err) {
      console.error("Auth error:", err.message);
      return res.status(401).json({ error: "Invalid or expired token" });
    }
  };
}
