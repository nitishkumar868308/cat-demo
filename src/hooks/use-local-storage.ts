
"use client";

import {
    useCallback,
    useEffect,
    useRef,
    useState,
    type SetStateAction,
} from "react";

import {
    getStorageItem,
    setStorageItem,
} from "@/lib/storage/local-storage";

import {
    STORAGE_CHANGE_EVENT,
    type StorageChangeDetail,
} from "@/lib/storage/storage-events";

export function useLocalStorage<T>(
    key: string,
    initialValue: T,
) {
    const [value, setValueState] = useState<T>(initialValue);
    const [isReady, setIsReady] = useState(false);

    const valueRef = useRef<T>(initialValue);

    useEffect(() => {
        const storedValue = getStorageItem<T>(key, initialValue);

        valueRef.current = storedValue;
        setValueState(storedValue);
        setIsReady(true);

        const updateFromStorage = () => {
            const updatedValue = getStorageItem<T>(key, initialValue);

            valueRef.current = updatedValue;
            setValueState(updatedValue);
        };

        const handleStorageChange = (event: Event) => {
            const customEvent = event as CustomEvent<StorageChangeDetail>;

            if (customEvent.detail?.key === key) {
                updateFromStorage();
            }
        };

        const handleReset = () => {
            valueRef.current = initialValue;
            setValueState(initialValue);
        };

        const handleBrowserStorage = (event: StorageEvent) => {
            if (event.key === key || event.key === null) {
                updateFromStorage();
            }
        };

        window.addEventListener(
            STORAGE_CHANGE_EVENT,
            handleStorageChange,
        );

        window.addEventListener("cat-storage-reset", handleReset);
        window.addEventListener("storage", handleBrowserStorage);

        return () => {
            window.removeEventListener(
                STORAGE_CHANGE_EVENT,
                handleStorageChange,
            );

            window.removeEventListener("cat-storage-reset", handleReset);
            window.removeEventListener("storage", handleBrowserStorage);
        };
    }, [key, initialValue]);

    const setValue = useCallback(
        (newValue: SetStateAction<T>) => {
            const updatedValue =
                typeof newValue === "function"
                    ? (newValue as (previous: T) => T)(valueRef.current)
                    : newValue;

            valueRef.current = updatedValue;
            setValueState(updatedValue);
            setStorageItem(key, updatedValue);
        },
        [key],
    );

    return {
        value,
        setValue,
        isReady,
    };
}
