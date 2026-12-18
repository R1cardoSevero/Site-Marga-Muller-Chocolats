import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/*
 * Cliente do Supabase Auth no servidor (login do painel /admin). Guarda a
 * sessão em cookies. Usa a chave pública: quem decide o acesso é o papel
 * "admin" gravado no usuário (ver src/lib/admin-auth.ts e scripts/criar-admin.ts).
 */

export function supabaseAuthConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY precisam estar no .env para o login do painel.",
    );
  }
  return { url, key };
}

export async function createSupabaseServerClient() {
  const { url, key } = supabaseAuthConfig();
  const cookieStore = await cookies();

  return createServerClient(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Server Components não gravam cookies; o proxy (src/proxy.ts) renova a sessão.
        }
      },
    },
  });
}
