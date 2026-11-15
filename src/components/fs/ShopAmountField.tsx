import { useEffect, useState } from "react";
import { FieldShell } from "./fields";
import { parseShopAmount, type ShopUnit } from "@/lib/domain/shopping";
export function ShopAmountField({ label, value, unit, packageSize, onChange, hint }: { label: string; value: number | null; unit: ShopUnit; packageSize?: number | undefined; onChange: (v: number | null) => void; hint?: string }) {
  const displayUnit = unit === "g" ? "kg" : unit === "mL" ? "L" : unit;
  const factor = unit === "g" || unit === "mL" ? 1000 : 1;
  const [text, setText] = useState(value === null ? "" : String(value / factor).replace(".", ","));
  const [error, setError] = useState("");
  useEffect(() => {
    try { if (parseShopAmount(text, unit, displayUnit, packageSize) === value) return; } catch { return; }
    setText(value === null ? "" : String(value / factor).replace(".", ","));
  }, [value, unit, packageSize]);
  return <FieldShell label={label} error={error} hint={`${hint ?? ""} Sem unidade, 1 significa 1 ${displayUnit}. Também aceita 500 g ou 250 mL, conforme o produto.`}>
    {({ id, describedBy }) => <div className="flex items-center gap-2"><input id={id} className="field-control" type="text" inputMode="text" value={text} aria-describedby={describedBy} aria-invalid={!!error} onChange={e => {
      setText(e.target.value);
      try { const amount = parseShopAmount(e.target.value, unit, displayUnit, packageSize); setError(""); onChange(amount); }
      catch (err) { setError((err as Error).message); }
    }} /><span>{displayUnit}</span></div>}
  </FieldShell>;
}
