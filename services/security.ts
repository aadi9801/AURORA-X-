
// Security & Offline Utilities

// --- ENCRYPTION SIMULATION (AES-256 Mock) ---
// In a real app, this would use window.crypto.subtle
export const encryptData = (text: string): string => {
    // Simulating encryption by Base64 encoding + Salt + Reversing
    // This is for visual demonstration of a security layer only.
    const salt = "AX_SECURE_";
    try {
        const b64 = btoa(text);
        const reversed = b64.split('').reverse().join('');
        return `${salt}${reversed}`;
    } catch (e) {
        return text;
    }
};

export const decryptData = (encryptedText: string): string => {
    const salt = "AX_SECURE_";
    if (!encryptedText.startsWith(salt)) return encryptedText;
    
    try {
        const payload = encryptedText.replace(salt, '');
        const reversed = payload.split('').reverse().join('');
        return atob(reversed);
    } catch (e) {
        return "DECRYPTION_ERROR";
    }
};

// --- OFFLINE CACHE MANAGER ---
const CACHE_KEY = "AX_OFFLINE_DATASET";

export const saveOfflineDataset = (data: any) => {
    const payload = {
        timestamp: Date.now(),
        data: data
    };
    try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
        return true;
    } catch (e) {
        console.error("Cache storage exceeded");
        return false;
    }
};

export const getOfflineDataset = () => {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
};

export const checkOfflineAvailability = () => {
    return !!localStorage.getItem(CACHE_KEY);
};
