import SectionShell from "@/components/SectionShell";
import { ArrowRight, Sparkles } from "lucide-react";

const steps = [
  {
    title: "记录",
    desc: "把今天留住：写下、拍下、说下，都算数。",
  },
  {
    title: "理解",
    desc: "AI 帮你读懂情绪与主题，提炼重点与回应。",
  },
  {
    title: "沉淀",
    desc: "把碎片整理成长期记忆：画像更清晰，回忆录更完整。",
  },
];

export default function ThreeSteps() {
  return (
    <SectionShell id="solution" eyebrow="方案" title="让每一次表达，都成为可回看的成长">
      <div className="relative overflow-hidden rounded-3xl border border-orange-200/60 bg-white/70 p-6 sm:p-8">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-orange-200/35 via-transparent to-rose-200/25" />
        <div className="relative grid gap-5 md:grid-cols-3">
          {steps.map((s, idx) => (
            <div key={s.title} className="rounded-2xl border border-orange-200/60 bg-white/70 p-5">
              <div className="flex items-center justify-between">
                <div className="text-xs font-semibold tracking-[0.2em] text-zinc-500">STEP {idx + 1}</div>
                <Sparkles className="h-4 w-4 text-orange-600/80" />
              </div>
              <div className="mt-3 text-xl font-semibold tracking-tight text-zinc-900">{s.title}</div>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="relative mt-6 hidden items-center justify-center gap-2 text-xs text-zinc-500 md:flex">
          <span>记录</span>
          <ArrowRight className="h-4 w-4" />
          <span>理解</span>
          <ArrowRight className="h-4 w-4" />
          <span>沉淀</span>
        </div>
      </div>
    </SectionShell>
  );
}
