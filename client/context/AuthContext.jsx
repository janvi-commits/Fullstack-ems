import { useEffect, useState, createContext, useContext } from "react";
import api from "../src/api/axios.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [loading, setLoading] = useState(true);

const refreshSession = async () => {
    const storedToken = localStorage.getItem("token");

    if (!storedToken) {
        setToken(null);
        setLoading(false);
        return;
    }

    try {        
        const { data } = await api.get("/auth/session", {
            headers: {
                Authorization: `Bearer ${storedToken}`
            }
        });
        setUser(data.user);
    } catch (error) {
           console.error("SESSION ERROR:", error.response?.status);
    console.error("SESSION DATA:", error.response?.data);
    } finally {
        setLoading(false);
    }
};

    useEffect(() => {
        refreshSession();
    }, []);

    const login = async (email, password) => {
        try {
            const { data } = await api.post("/auth/login", { email, password });
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));
            
            setToken(data.token);
            setUser(data.user);
            return data.user;
        } catch (error) {
            console.error("Login Error:", error);
            throw error;
        }
    };

    const logout = async () => {
        // 🟢 4. FIXED: Logout par sab saaf kar do
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setToken(null);
        setUser(null);
    };

    const value = { user, token, loading, login, logout, refreshSession };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within AuthProvider");
    return ctx;
}