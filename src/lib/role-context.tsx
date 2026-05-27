import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";

export type AppRole =
  | "district_admin"
  | "program_officer"
  | "phc_admin"
  | "data_entry"
  | "field_worker"
  | "viewer";

export const ROLE_LABELS: Record<AppRole, string> = {
  district_admin: "District Admin (DMHO)",
  program_officer: "Program Officer",
  phc_admin: "PHC Admin",
  data_entry: "Data Entry",
  field_worker: "Field Worker (ANM/ASHA)",
  viewer: "Viewer",
};

interface RoleCtx {
  role: AppRole;
  setRole: (r: AppRole) => void;
}

const Ctx = createContext<RoleCtx>({ role: "district_admin", setRole: () => {} });

const STORAGE_KEY = "dh.activeRole";

export function RoleProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [role, setRoleState] = useState<AppRole>(() => {
    if (typeof window === "undefined") return "district_admin";
    return (localStorage.getItem(STORAGE_KEY) as AppRole) || "district_admin";
  });

  useEffect(() => {
    if (!user) return;
    // Try to hydrate from user_roles; if none, keep current/default for demo.
    supabase.from("user_roles").select("role").eq("user_id", user.id).limit(1)
      .then(({ data }) => {
        const r = data?.[0]?.role as AppRole | undefined;
        if (r && !localStorage.getItem(STORAGE_KEY)) {
          setRoleState(r);
        }
      });
  }, [user]);

  const setRole = (r: AppRole) => {
    setRoleState(r);
    if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEY, r);
  };

  return <Ctx.Provider value={{ role, setRole }}>{children}</Ctx.Provider>;
}

export const useRole = () => useContext(Ctx);

// Visibility matrix: which roles can see which nav items
export const ROLE_NAV: Record<AppRole, Set<string>> = {
  district_admin: new Set([
    "/dashboard", "/ai", "/maternal", "/immunization", "/tb", "/child", "/ncd", "/vector",
    "/import", "/maps", "/workforce", "/reports", "/alerts", "/calculator",
  ]),
  program_officer: new Set([
    "/dashboard", "/ai", "/maternal", "/immunization", "/tb", "/child", "/ncd", "/vector",
    "/maps", "/reports", "/alerts", "/calculator",
  ]),
  phc_admin: new Set([
    "/dashboard", "/ai", "/maternal", "/immunization", "/tb", "/child",
    "/workforce", "/reports", "/alerts", "/calculator",
  ]),
  data_entry: new Set(["/dashboard", "/import", "/reports"]),
  field_worker: new Set(["/dashboard", "/maternal", "/child", "/immunization", "/alerts"]),
  viewer: new Set(["/dashboard", "/maps", "/reports", "/alerts"]),
};
