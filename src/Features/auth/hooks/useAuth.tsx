import { useEffect, useState  } from "react";
import type {AuthUser} from "../type";
import {getCurrentUser} from "../api/authApi"
import { AuthContext } from "./AuthContext";

export const AuthProvider = ({children}:{ children: React.ReactNode })=>{
        const [user , setUser] = useState<AuthUser|null>(null);
        const [accessToken , setAccessToken] = useState<string|null>(null);


        useEffect(()=>{
            const token =  localStorage.getItem("access_token");

            if(!token)
                return;

            (async () => {
            try {
                setAccessToken(token);
                const me = await getCurrentUser(token);
                setUser(me);
            } catch {
                localStorage.removeItem("access_token");
                localStorage.removeItem("refresh_token");
                setAccessToken(null);
                setUser(null);
            }
            })();

        },[])


        const login = async (token: string) => {
            localStorage.setItem("access_token", token);
            setAccessToken(token);
            const me = await getCurrentUser(token);
            setUser(me);
        };

        const logout = () => {
            localStorage.removeItem("access_token");
            localStorage.removeItem("refresh_token");
            setAccessToken(null);
            setUser(null);
         };

         return (
            <AuthContext.Provider value={{ user, accessToken, login, logout }}>
              {children}
            </AuthContext.Provider>
        );
};



