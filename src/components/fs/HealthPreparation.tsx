import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Section, Note } from "./page";
const sources = [
  { name: "Ministério da Saúde — doenças diarreicas agudas", url: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/d/dda/" },
  { name: "Ministério da Saúde — cuidados em caso de dengue", url: "https://www.gov.br/saude/pt-br/assuntos/noticias/2024/abril/relembre-as-orientacoes-do-ministerio-da-saude-no-combate-a-dengue/" },
];
export const HEALTH_PREPARATION = [
  { title: "Febre e dor", items: ["Termômetro digital", "Paracetamol OU dipirona: escolha com orientação do médico/farmacêutico"], note: "A apresentação, contraindicações e dose dependem da pessoa e da concentração. Não alterne medicamentos por conta própria e confira se outros produtos já contêm o mesmo princípio ativo. Em suspeita de dengue, evite AAS e anti-inflamatórios como ibuprofeno e diclofenaco." },
  { title: "Diarreia e desidratação", items: ["Sais de reidratação oral (SRO), em sachês", "Água potável para preparo conforme a embalagem"], note: "A prioridade é prevenir a desidratação. Prepare exatamente no volume de água indicado pelo fabricante. Antibióticos e medicamentos para interromper a diarreia não entram na lista automática. Sangue nas fezes, vômitos repetidos, pouca urina, muita sede ou piora exigem atendimento. Crianças e idosos desidratam mais facilmente." },
  { title: "Alergias e necessidades individuais", items: ["Antialérgico previamente indicado para a pessoa, se necessário", "Medicamentos de uso contínuo e cópias das receitas"], note: "Não existe medicamento único para toda a família. Confirme com o profissional o que manter e a quantidade. Falta de ar ou inchaço de boca/língua: procure atendimento de urgência; um comprimido não substitui o socorro." },
  { title: "Materiais para pequenos cuidados", items: ["Gaze estéril", "Curativos adesivos e esparadrapo", "Luvas descartáveis", "Soro fisiológico 0,9% em apresentação adequada ao uso", "Tesoura sem ponta"], note: "Estes materiais não substituem avaliação de cortes profundos, sangramento intenso, queimaduras extensas ou sinais de infecção." },
  { title: "Crianças e animais", items: ["Seringa dosadora para medicamentos já prescritos", "Tratamentos veterinários já prescritos e receitas"], note: "Nunca use doses de adultos em crianças nem medicamentos humanos em animais por conta própria. O app não transforma peso ou idade em prescrição." },
];
export function HealthPreparation() {
  const [text, setText] = useState("");
  const copy = async () => {
    const value = ["KIT DE SAÚDE — CONFERIR COM PROFISSIONAL", "Quantidades e apresentações: confirmar para cada pessoa/animal. Não é receita.", ...HEALTH_PREPARATION.flatMap(g => ["", g.title.toUpperCase(), ...g.items.map(i => `- ${i}`)])].join("\n");
    try { await navigator.clipboard.writeText(value); toast.success("Lista de saúde copiada."); } catch { setText(value); }
  };
  return <Section title="Itens básicos de saúde para preparar em casa" description="Lista de referência para conversar com médico, farmacêutico ou veterinário. Não é recomendação individual de uso nem receita.">
    <Note tone="attention">Em caso de desmaio, falta de ar, sangramento importante ou confusão, procure atendimento. SAMU: 192. Medicamentos não são calculados pela quantidade de moradores.</Note>
    <div className="mt-4 grid gap-4 sm:grid-cols-2">{HEALTH_PREPARATION.map(g => <article key={g.title} className="rounded-xl border p-4"><h3 className="mb-2 font-bold text-lg">{g.title}</h3><ul className="list-disc space-y-1 pl-5">{g.items.map(i => <li key={i}>{i}</li>)}</ul><p className="mt-3 text-sm text-muted-foreground">{g.note}</p></article>)}</div>
    <Button className="mt-4" onClick={copy}>Copiar lista básica de saúde</Button>
    {text && <textarea aria-label="Lista de saúde para copiar" className="field-control mt-3 min-h-52" readOnly value={text} onFocus={e => e.target.select()} />}
    <p className="mt-4 text-sm">Fontes consultadas em 15/11/2026. Conteúdo educativo; revisão clínica completa do aplicativo ainda pendente.</p>
    {sources.map(source => <p key={source.url} className="mt-1 text-sm"><a className="underline" href={source.url} target="_blank" rel="noreferrer">{source.name}</a></p>)}
  </Section>;
}
