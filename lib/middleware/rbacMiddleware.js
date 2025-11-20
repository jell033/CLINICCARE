// lib/middleware/rbacMiddleware.js

// ✅ RBAC middleware supporting multiple roles
export function requireRole(allowedRoles = []) {
  return (handler) => async (req, res) => {
    // assume req.user exists from requireAuth middleware
    const roleId = req.user?.roleId;
    if (!roleId) return res.status(403).json({ error: "Forbidden" });

    // Role mapping (can be from DB or constants)
    const roleMap = {
      1: "Admin",
      2: "Doctor",
      3: "Staff",
      4: "Patient",
    };

    const roleName = roleMap[roleId] || "Unknown";

    // Check permissions
    if (!allowedRoles.includes(roleName)) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    // Continue to handler
    return handler(req, res);
  };
}
