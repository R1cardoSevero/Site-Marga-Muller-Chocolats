import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/*
 * Acesso ao painel: só usuários do Supabase Auth com app_metadata.role = "admin".
 * O app_metadata só muda com a chave secreta (scripts/criar-admin.ts), então
 * ninguém se promove a administrador pelo navegador.
 *
 * Toda página e toda Server Action do painel chamam requireAdmin(): não confiar
 * só no proxy nem no que a tela esconde.
 */

export interface Admin {
  email: string;
}

export async function getAdmin(): Promise<Admin | null> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (error || !claims) return null;
  if (claims.app_metadata?.role !== "admin") return null;
  return { email: typeof claims.email === "string" ? claims.email : "" };
}

export async function requireAdmin(): Promise<Admin> {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/entrar");
  return admin;
}
