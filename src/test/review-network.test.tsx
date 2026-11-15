import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import { afterEach, beforeEach, it, expect, vi } from "vitest";
import { StoreProvider } from "@/lib/storage/store";
import { emptyData } from "@/lib/domain/types";
import { makeDemoData } from "@/lib/demo";
import { STORAGE_KEY, serialize } from "@/lib/storage/persist";
import { validateContact } from "@/lib/domain/validate";
import { AccountReference } from "@/components/fs/AccountReference";
import { CheckInDialog } from "@/components/fs/CheckInDialog";
beforeEach(() => localStorage.clear()); afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
it("exige DDD e valida formato de ID sem afirmar vínculo confirmado", () => {
  const contact = makeDemoData(() => crypto.randomUUID()).contacts![0]!;
  expect(validateContact({ ...contact, phone: "123" }).phone).toBeDefined();
  expect(validateContact({ ...contact, phone: "17999999999", appAccountId: "FS-" + "A".repeat(24) })).toEqual({});
  expect(validateContact({ ...contact, appAccountId: "qualquer" }).appAccountId).toBeDefined();
});
it("mostra referência verificada pelo servidor apenas após consultar", async () => {
  const id = "FS-" + "A".repeat(24);
  const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ accountReference: id, linked: false }) });
  vi.stubGlobal("fetch", fetchMock);
  render(<AccountReference />);
  expect(fetchMock).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Mostrar meu ID" }));
  await screen.findByText(id);
  expect(screen.getByText(/um ID digitado não concede acesso/)).toBeDefined();
});
it("SOCORRO oferece SMS preenchido, sem envio ou falso registro de entrega", async () => {
  const contact = makeDemoData(() => crypto.randomUUID()).contacts![0]!;
  localStorage.setItem(STORAGE_KEY, serialize({ ...emptyData(), contacts: [contact] }));
  render(<StoreProvider><CheckInDialog kind="sos" open={true} onOpenChange={() => {}} /></StoreProvider>);
  const link = await screen.findByRole("link", { name: `Preparar SMS para ${contact.name}` });
  expect(link.getAttribute("href")).toContain("sms:11900000000?body=");
  expect(decodeURIComponent(link.getAttribute("href")!)).toContain("preciso de ajuda");
});
