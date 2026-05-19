import SectionShell from "@/components/SectionShell";

const items = [
  "写下的东西太散，时间久了就找不到",
  "情绪来临时，不想打扰任何人，却也不想独自消化",
  "生活很快，重要的瞬间被冲走，回头只剩模糊",
  "你想更了解自己，但缺一面长期的“镜子”",
];

export default function PainPoints() {
  return (
    <SectionShell id="pain" eyebrow="共鸣" title="我们不是为了记录而记录">
      <div className="grid gap-3 md:grid-cols-2">
        {items.map((t) => (
          <div
            key={t}
            className="rounded-2xl border border-orange-200/60 bg-white/70 p-5 text-sm leading-relaxed text-zinc-700"
          >
            {t}
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
