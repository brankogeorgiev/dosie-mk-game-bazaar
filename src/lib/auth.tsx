import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

type AuthCtx = { session: Session | null; loading: boolean; isStaff: boolean; isSuperadmin: boolean };
const Ctx = createContext<AuthCtx>({ session: null, loading: true, isStaff: false, isSuperadmin: false });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [isStaff, setIsStaff] = useState(false);
  const [isSuperadmin,setIsSuperadmin]=useState(false);

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    let active=true;
    setIsStaff(false);setIsSuperadmin(false);
    if (!session) return;
    supabase.from("user_roles").select("role").eq("user_id", session.user.id).then(({ data }) => {
      if(!active)return;
      setIsSuperadmin(!!data?.some(r=>r.role==="super_admin"));
      setIsStaff(!!data?.some((r) => r.role !== "customer"));
    });
    return ()=>{active=false;};
  }, [session]);

  return <Ctx.Provider value={{ session, loading, isStaff, isSuperadmin }}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);
