"use client";

import { useActionState } from "react";
import { KeyRound } from "lucide-react";
import { verifyAccessCode, type AccessState } from "@/app/access/actions";

const INITIAL_STATE: AccessState = { error: null };

export function AccessForm() {
  const [state, formAction, pending] = useActionState(verifyAccessCode, INITIAL_STATE);

  return (
    <form action={formAction} className="mt-6 space-y-4">
      <label className="block">
        <span className="font-mono text-xs uppercase tracking-widest text-muted">Código de acceso</span>
        <input
          name="code"
          type="password"
          required
          autoComplete="off"
          maxLength={128}
          className="mt-2 w-full border border-line bg-bg px-3 py-2 font-mono text-ink outline-none focus:border-amber"
        />
      </label>
      {state.error ? (
        <p role="alert" className="font-mono text-sm text-red">
          {state.error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center gap-2 bg-amber px-4 py-2 font-mono text-sm font-semibold uppercase tracking-widest text-bg transition hover:bg-amber/90 disabled:opacity-60"
      >
        <KeyRound className="h-4 w-4" aria-hidden />
        {pending ? "Verificando…" : "Entrar"}
      </button>
    </form>
  );
}
