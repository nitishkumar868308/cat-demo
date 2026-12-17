
export type UserRole = "admin" | "staff" | "student";

export interface DemoUser {
    id: string;
    name: string;
    email: string;
    password: string;
    role: UserRole;
    avatar?: string;
    isActive: boolean;
    linkedRecordId?: string;
}

export interface DemoSession {
    userId: string;
    name: string;
    email: string;
    role: UserRole;
    linkedRecordId?: string;
    loginAt: string;
}

export interface LoginCredentials {
    email: string;
    password: string;
}
