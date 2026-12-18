'use client';

import { Auth } from "@el-arca/shared/types/auth";
import { createContext, useContext, useEffect, useState } from "react";

export type SessionContext = {
    session: Auth,
    saveSession(session: Auth) : void,
    deleteSession( ): void
}
const SessionContext = createContext<SessionContext | null>(null);

export default function SessionProvider({children, initialSession}: { children: React.ReactNode, initialSession: Auth }){
    const [session,setSession] = useState<Auth>(initialSession);

    function saveSession(session: Auth){
        setSession(session)
    }

    function deleteSession(){
        setSession({authenticated: false})
    }


    return (<SessionContext value={{session, saveSession, deleteSession}}> {children} </SessionContext>)


}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("SessionContext must be used inside SessionProvider");
  return ctx;
}