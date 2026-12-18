import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/forms";

export const metadata: Metadata = { title: "Entrar" };

export default function LoginPage() {
  return (
    <div className="mx-auto w-full max-w-sm px-4 py-16 sm:py-24">
      <h1 className="font-display text-3xl text-cacau-950">Entrar no painel</h1>
      <p className="mt-3 text-cacau-600">Use o e-mail e a senha de administrador da loja.</p>
      <div className="mt-8">
        <LoginForm />
      </div>
    </div>
  );
}
