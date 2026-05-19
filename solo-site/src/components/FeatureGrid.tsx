import SectionShell from "@/components/SectionShell";
import { BookOpen, Brain, HardDrive, Lock, MessageCircle, Sparkles } from "lucide-react";

type Feature = {
  title: string;
  desc: string;
  bullets: string[];
  Icon: React.ComponentType<{ className?: string }>;
};

const features: Feature[] = [
  {
    title: "多模态动态记录",
    desc: "文字、图片、视频、语音统一沉淀。",
    bullets: ["重要时刻不再散落", "回看更清晰", "记录更轻，随手就行"],
    Icon: Sparkles,
  },
  {
    title: "AI 洞察与温柔回应",
    desc: "情绪标签、主题标签、重点提炼与回应。",
    bullets: ["不是冷冰冰总结", "更像被理解的反馈", "让记录成为陪伴"],
    Icon: MessageCircle,
  },
  {
    title: "记忆画像（你是谁）",
    desc: "喜好 / 近况 / 习惯 / 关系 / 成就 / 信念逐步清晰。",
    bullets: ["不是贴标签，而是看见变化", "越记录越懂你", "用于更好地回看与整理"],
    Icon: Brain,
  },
  {
    title: "人生回忆录（章节化沉淀）",
    desc: "把碎片写成篇章，把经历串成脉络。",
    bullets: ["让人生更可回看", "让成长有迹可循", "给未来的你一份礼物"],
    Icon: BookOpen,
  },
  {
    title: "500MB 免费额度",
    desc: "每位用户默认 500MB 免费空间。",
    bullets: ["先体验再升级", "空间用完再成为会员", "更适合长期沉淀"],
    Icon: HardDrive,
  },
  {
    title: "隐私与可控",
    desc: "默认私密，数据绝对保密，可删内容，可注销账户。",
    bullets: ["记录是私人的事", "安全与尊重永远优先", "你始终拥有控制权"],
    Icon: Lock,
  },
];

export default function FeatureGrid() {
  return (
    <SectionShell id="features" eyebrow="功能" title="它会为你做什么？">
      <div className="grid gap-4 md:grid-cols-2">
        {features.map((f) => (
          <div
            key={f.title}
            className="group relative overflow-hidden rounded-3xl border border-orange-200/60 bg-white/70 p-6 transition hover:bg-white"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-orange-200/35 blur-3xl opacity-0 transition group-hover:opacity-100" />
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-lg font-semibold tracking-tight text-zinc-900">{f.title}</div>
                <div className="mt-1 text-sm text-zinc-700">{f.desc}</div>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-orange-200/60 bg-white text-orange-600">
                <f.Icon className="h-5 w-5" />
              </div>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-zinc-700">
              {f.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500/70" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-orange-200/60 to-transparent" />
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
