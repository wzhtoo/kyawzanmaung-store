export const roles = ['visitor', 'editor', 'admin'] as const;
export type Role = (typeof roles)[number];
export const permissions = ['artworks:read', 'artworks:write', 'dashboard:read'] as const;
export type Permission = (typeof permissions)[number];

const rolePermissions: Record<Role, readonly Permission[]> = {
  visitor: ['artworks:read'],
  editor: ['artworks:read', 'artworks:write', 'dashboard:read'],
  admin: ['artworks:read', 'artworks:write', 'dashboard:read'],
};

export function hasPermission(role: Role, permission: Permission): boolean {
  return rolePermissions[role].includes(permission);
}
