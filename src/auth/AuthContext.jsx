import { createContext, useContext, useState } from "react";
import api from "../api";
const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);
export default function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    async function login(email, password) {
        const { data } = await api.post("/auth/login", { email, password });
        localStorage.setItem("token", data.token);
        setUser(data.user);
    }
    function logout() {
        localStorage.removeItem("token");
        setUser(null);
    }
    return (
        <AuthCtx.Provider value={{ user, login, logout }}>
            {children}
        </AuthCtx.Provider>
    );
}
