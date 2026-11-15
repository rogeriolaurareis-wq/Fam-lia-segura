import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Section } from "./page";
export function AccountReference() {
  const [id, setId] = useState(""); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  return <Section title="ID da sua residência no app" description="Referência da conta, igual em aparelhos que entram na mesma conta. Não é senha nem chave de acesso.">
    {id && <p className="my-3 break-all font-mono font-bold">{id}</p>}
    <Button disabled={busy} variant="outline" onClick={async () => { setBusy(true); setError(""); try { const response = await fetch("/api/backup?identity=1", { cache: "no-store" }); if (!response.ok) throw new Error(); const value = await response.json(); if (!/^FS-[A-F0-9]{24}$/.test(value.accountReference)) throw new Error(); setId(value.accountReference); } catch { setError("Entre na versão publicada com a sua conta para consultar o ID. Não foi possível verificar agora."); } finally { setBusy(false); } }}>{busy ? "Consultando…" : "Mostrar meu ID"}</Button>
    {error && <p role="alert" className="mt-3">{error}</p>}
    <p className="mt-3 text-sm text-muted-foreground">Você já pode registrar o ID de outra residência nos contatos. A vinculação entre contas, convites aceitos e envio automático ainda precisam ser conectados; um ID digitado não concede acesso a nenhuma conta.</p>
  </Section>;
}
