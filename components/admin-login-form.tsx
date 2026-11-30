"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setLoading(true);

    try {
      const supabase = createClient();
      const signInRequest = supabase.auth.signInWithPassword({ email: email.trim(), password });
      const timeout = new Promise<never>((_, reject) => {
        setTimeout(() => reject(new Error("timeout")), 15000);
      });

      const { error } = await Promise.race([signInRequest, timeout]);

      if (error) {
        setErrorMessage(error.message ? `${error.message}${error.code ? ` (código: ${error.code})` : ""}` : "O Supabase recusou a autenticação sem informar o motivo.");
        setLoading(false);
        return;
      }

      setLoading(false);
      router.replace("/admin");
      router.refresh();
    } catch {
      setErrorMessage(
        "A conexão com o serviço de autenticação demorou demais ou falhou. Atualize a página e tente novamente.",
      );
      setLoading(false);
    }
  }

  return (
    <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
      <label className="block text-sm font-semibold text-[#29465d]">
        E-mail administrativo
        <input
          autoComplete="username"
          className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#102b43] outline-none transition focus:border-[#20b8d2]"
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Seu e-mail"
          required
          type="email"
          value={email}
        />
      </label>
      <label className="block text-sm font-semibold text-[#29465d]">
        Senha
        <input
          autoComplete="current-password"
          className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#102b43] outline-none transition focus:border-[#20b8d2]"
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Sua senha"
          required
          type="password"
          value={password}
        />
      </label>
      {errorMessage ? (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {errorMessage}
        </p>
      ) : null}
      <button
        className="flex min-h-[52px] w-full items-center justify-center rounded-full bg-[#075b91] px-6 text-sm font-bold text-white transition hover:bg-[#0879a9] disabled:cursor-wait disabled:opacity-60"
        disabled={loading}
        type="submit"
      >
        {loading ? "Verificando acesso..." : "Entrar no painel"}
      </button>
    </form>
  );
}
