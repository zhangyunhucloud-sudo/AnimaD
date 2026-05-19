import { useState } from "react";
import SectionShell from "@/components/SectionShell";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "次要独白是什么？",
    a: "一款 AI 驱动的私人记忆管家，帮助你记录、理解、整理并长期守护你的生活与情绪。"
  },
  {
    q: "内容会被别人看到吗？",
    a: "不会。默认私密，你的内容只属于你。"
  },
  {
    q: "为什么需要会员？",
    a: "每位用户有 500MB 免费存储额度，使用完毕后升级会员即可继续沉淀与存储。"
  },
  {
    q: "支持哪些形式的记录？",
    a: "文字、图片、视频、语音。"
  },
  {
    q: "可以删除内容或注销账户吗？",
    a: "支持。你可以随时删除内容，也可以选择注销账户。"
  },
  {
    q: "AI 会不会不准确？",
    a: "AI 会尽力理解你的表达，你始终拥有最终解释权。记录本身永远属于你。"
  },
  {
    q: "会不会变成社交平台？",
    a: "不会。次要独白是你的私人空间，不做打扰式社交。"
  },
  {
    q: "我需要每天都记录吗？",
    a: "不需要。记录一条也算数。重要的是把你在乎的瞬间留住。"
  }
];

function Item({
  q,
  a,
  open,
  onToggle,
}: {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="w-full rounded-2xl border border-orange-200/60 bg-white/70 p-5 text-left transition hover:bg-white"
      aria-expanded={open}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="text-sm font-semibold text-zinc-900">{q}</div>
        <ChevronDown className={`mt-0.5 h-5 w-5 shrink-0 text-zinc-500 transition ${open ? "rotate-180" : ""}`} />
      </div>
      <div
        className={`grid transition-all ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden">
          <p className="mt-3 text-sm leading-relaxed text-zinc-700">{a}</p>
        </div>
      </div>
    </button>
  );
}

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <SectionShell id="faq" eyebrow="FAQ" title="常见问题">
      <div className="grid gap-3">
        {faqs.map((f, idx) => (
          <Item
            key={f.q}
            q={f.q}
            a={f.a}
            open={open === idx}
            onToggle={() => setOpen((v) => (v === idx ? null : idx))}
          />
        ))}
      </div>
    </SectionShell>
  );
}
