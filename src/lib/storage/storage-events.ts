
export const STORAGE_CHANGE_EVENT = "cat-storage-change";

export interface StorageChangeDetail {
    key: string;
}

export function dispatchStorageChange(key: string): void {
    if (typeof window === "undefined") return;

    window.dispatchEvent(
        new CustomEvent<StorageChangeDetail>(STORAGE_CHANGE_EVENT, {
            detail: { key },
        }),
    );
}
