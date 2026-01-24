import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const API_BASE_URL =
    process.env.EXPO_PUBLIC_API_BASE_URL ?? "";

export const PUBLIC_API_KEY =
    process.env.EXPO_PUBLIC_API_KEY ?? "";

/**
 * Public endpoints depend on BOTH path + method
 */
function isPublicRequest(url?: string, method?: string) {
    if (!url || !method) return false;

    const m = method.toUpperCase();

    // Public READ endpoints
    if (m === "GET") {
        if (url === "/posts") return true;
        if (url.startsWith("/posts/search")) return true;
        if (/^\/posts\/[^/]+$/.test(url)) return true;
    }

    // Public COMMENTS (read + write)
    if (/^\/posts\/[^/]+\/comments$/.test(url)) {
        return true;
    }

    return false;
}

export const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 15000,
});

api.interceptors.request.use(async (config) => {
    const jwt = await AsyncStorage.getItem("token");
    const url = config.url ?? "";
    const method = config.method ?? "get";

    if (isPublicRequest(url, method)) {
        // 🔓 Public → server secret
        config.headers.Authorization = `Bearer ${PUBLIC_API_KEY}`;
    } else if (jwt) {
        // 🔐 Private → JWT
        config.headers.Authorization = `Bearer ${jwt}`;
    }

    return config;
});