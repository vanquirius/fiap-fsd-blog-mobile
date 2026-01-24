import { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type AuthState = {
    token: string | null;
    username: string | null;
    userType: string | null; // "teacher" | "student"
    loading: boolean;
};

type AuthContextType = AuthState & {
    login: (token: string, username: string, userType: string) => Promise<void>;
    logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [token, setToken] = useState<string | null>(null);
    const [username, setUsername] = useState<string | null>(null);
    const [userType, setUserType] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        (async () => {
            const storedToken = await AsyncStorage.getItem("token");
            const storedUsername = await AsyncStorage.getItem("username");
            const storedUserType = await AsyncStorage.getItem("userType");

            setToken(storedToken);
            setUsername(storedUsername);
            setUserType(storedUserType);
            setLoading(false);
        })();
    }, []);

    async function login(newToken: string, newUsername: string, newUserType: string) {
        await AsyncStorage.multiSet([
            ["token", newToken],
            ["username", newUsername],
            ["userType", newUserType],
        ]);

        setToken(newToken);
        setUsername(newUsername);
        setUserType(newUserType);
    }

    async function logout() {
        await AsyncStorage.multiRemove(["token", "username", "userType"]);
        setToken(null);
        setUsername(null);
        setUserType(null);
    }

    return (
        <AuthContext.Provider
            value={{ token, username, userType, loading, login, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
    return ctx;
}