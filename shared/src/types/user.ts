import type { Timestamp } from "./common";

export interface User {
    id: number;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    active: boolean;
    email: string;
    password: string;
    name: string;
    phone: string;
}

export type UserAuth = Pick<User, "id" | "email" | "name"> & {
    roles: Role[],
    permissions: string[]
}

export type RestorePasswordToken = {
    token: string;
    userId: number;
    expiresAt: Timestamp;
    createdAt: Timestamp;
};

export type UserRole = {
    userId: number;
    roleId: number;
};

export type Role = {
    id: number;
    name: string;
};

export type Permission = {
    id: number;
    name: "crud available products" | "generate order" | "manage orders";
};

export type RolePermission = {
    roleId: number;
    permissionId: number;
};
