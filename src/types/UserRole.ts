// User role constants and types
export enum UserRole {
  USER = "USER",
  ADMIN = "ADMIN"
}

// Alternative: export as const object
export const USER_ROLES = {
  USER: "USER",
  ADMIN: "ADMIN"
} as const;

// Type for user roles
export type UserRoleType = keyof typeof USER_ROLES;

// Default role for new users
export const DEFAULT_USER_ROLE = UserRole.USER;

export default UserRole;