import { it, expect, vi } from "vitest";
import { webcrypto } from "node:crypto";
import { backupApi } from "../../hosting/backup";
it("referência da conta exige identidade confiável e é estável/isolada, sem aceitar ID do cliente", async () => {
  vi.stubGlobal("crypto", webcrypto);
  try {
    const request = (id?: string) => new Request("https://example.com/api/backup?identity=1&id=forjado", { headers: id ? { "oai-authenticated-user-id": id } : {} });
    expect((await backupApi(request(), {})).status).toBe(401);
    const first = await (await backupApi(request("account-a"), {})).json();
    const again = await (await backupApi(request("account-a"), {})).json();
    const second = await (await backupApi(request("account-b"), {})).json();
    expect(first.accountReference).toMatch(/^FS-[A-F0-9]{24}$/);
    expect(first).toEqual(again); expect(first.accountReference).not.toBe(second.accountReference);
    expect(first.linked).toBe(false); expect(JSON.stringify(first)).not.toContain("account-a");
  } finally { vi.unstubAllGlobals(); }
});
