export const PERMISSIONS = {
  USERS: {
    CREATE: "users.create",
    READ: "users.read",
    UPDATE: "users.update",
    DELETE: "users.delete",
    ASSIGN_ROLES: "users.assign_roles",
  },

  PRODUCTS: {
    CREATE: "products.create",
    READ: "products.read",
    UPDATE: "products.update",
    DELETE: "products.delete",
    PUBLISH: "products.publish",
  },

  ROLES: {
    CREATE: "roles.create",
    READ: "roles.read",
    UPDATE: "roles.update",
    DELETE: "roles.delete",
    ASSIGN_PERMISSIONS: "roles.assign_permissions",
  },

  ADMIN: {
    READ: "admin.read"
  }
} as const;