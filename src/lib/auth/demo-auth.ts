
import type {
    DemoSession,
    LoginCredentials,
} from "@/types/auth";

import { STORAGE_KEYS } from "@/lib/storage/storage-keys";
import {
    getStorageItem,
    removeStorageItem,
    setStorageItem,
} from "@/lib/storage/local-storage";

import type { DemoUser } from "@/types/auth";

export type LoginResult =
    | { success: true; session: DemoSession }
    | {
        success: false;
        message: string;
    };

export function loginDemoUser(
    credentials: LoginCredentials,
): LoginResult {
    const email = credentials.email.trim().toLowerCase();
    const password = credentials.password;

    if (!email || !password) {
        return {
            success: false,
            message: "Please enter your email and password.",
        };
    }

    const users = getStorageItem<DemoUser[]>(
        STORAGE_KEYS.USERS,
        [],
    );

    const user = users.find(
        (item) =>
            item.email.toLowerCase() === email &&
            item.password === password,
    );

    if (!user) {
        return {
            success: false,
            message: "Invalid email or password.",
        };
    }

    if (!user.isActive) {
        return {
            success: false,
            message: "This demo account is currently inactive.",
        };
    }

    const session: DemoSession = {
        userId: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        linkedRecordId: user.linkedRecordId,
        loginAt: new Date().toISOString(),
    };

    const saved = setStorageItem(
        STORAGE_KEYS.SESSION,
        session,
    );

    if (!saved) {
        return {
            success: false,
            message: "Unable to save your demo session.",
        };
    }

    return {
        success: true,
        session,
    };
}

export function getCurrentSession(): DemoSession | null {
    return getStorageItem<DemoSession | null>(
        STORAGE_KEYS.SESSION,
        null,
    );
}

export function logoutDemoUser(): boolean {
    return removeStorageItem(STORAGE_KEYS.SESSION);
}
