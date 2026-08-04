// Define the list of permissions for roles
export const ROLE_PERMISSIONS = {
  Admin: ["dashboard", "manage_users", "settings", "reports", "edit", "delete"],
  Editor: ["dashboard", "edit_posts", "reports", "edit"],
  Viewer: ["dashboard", "view_reports"]
};

// Matrix structure to display in the PermissionTable component
export const PERMISSION_MATRIX = [
  {
    role: "Admin",
    permissions: {
      Dashboard: true,
      Edit: true,
      Delete: true,
      Settings: true,
      Reports: true
    }
  },
  {
    role: "Editor",
    permissions: {
      Dashboard: true,
      Edit: true,
      Delete: false,
      Settings: false,
      Reports: true
    }
  },
  {
    role: "Viewer",
    permissions: {
      Dashboard: true,
      Edit: false,
      Delete: false,
      Settings: false,
      Reports: true // Only view reports
    }
  }
];

// Helper to check if a role has a specific permission key
export const hasPermission = (role, permission) => {
  if (!role) return false;
  const perms = ROLE_PERMISSIONS[role] || [];
  return perms.includes(permission);
};
