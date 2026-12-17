
import type { UserRole } from "@/types/auth";

export function hasRole(
    currentRole: UserRole | undefined,
    allowedRoles: UserRole[],
): boolean {
    if (!currentRole) return false;

    return allowedRoles.includes(currentRole);
}

export function getDashboardPath(role: UserRole): string {
    switch (role) {
        case "admin":
            return "/admin";
        case "staff":
            return "/staff";
        case "student":
            return "/student";
        default:
            return "/";
    }
}
