import { ArrowDownRight, Lock, Sparkles } from "lucide-react";

function HeroCard({
  title,
  subtitle,
  tone,
}: {
  title: string;
  subtitle: string;
  tone: "warm" | "violet" | "slate";
}) {
  const accent =
    tone === "warm"
      ? "from-orange-200/70 to-orange-100/20"
      : tone === "violet"
        ? "from-rose-200/55 to-rose-100/20"
        : "from-orange-100/50 to-transparent";

  return (
    <div className="relative overflow-hidden rounded-2xl border border-orange-200/60 bg-white/70 p-5 shadow-[0_0_0_1px_rgba(0,0,0,0.02)]">
      <div className={`absolute inset-0 bg-gradient-to-b ${accent}`} />
      <div className="relative">
        <div className="text-sm font-semibold tracking-wide text-zinc-900">{title}</div>
        <div className="mt-2 text-sm leading-relaxed text-zinc-700">{subtitle}</div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="positioning" className="relative overflow-hidden scroll-mt-28">
      <div className="mx-auto flex min-h-[100svh] max-w-7xl items-start px-6 pb-12 pt-28 sm:px-8 sm:pt-32 lg:items-center lg:pb-20">
        <div className="grid w-full items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200/60 bg-white/70 px-4 py-2 text-sm font-semibold text-zinc-800">
              <Sparkles className="h-4 w-4 text-orange-600" />
              AI 驱动的私人记忆管家
            </div>
            <h1 className="mt-6 text-[clamp(2.1rem,4.2vw,3.9rem)] font-semibold tracking-tight text-zinc-900 leading-[1.06]">
              次要独白：把日常记录，沉淀成可被温柔理解的长期记忆。
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-700 sm:text-lg lg:max-w-none">
              你可以随手写下、拍下、说下。它会帮你提炼情绪与重点，逐步形成专属于你的记忆画像与人生回忆录。
            </p>

            <div className="mt-7 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3 lg:max-w-none">
              <div className="rounded-2xl border border-orange-200/60 bg-white/70 px-5 py-4 text-sm text-zinc-800">
                <div className="font-semibold text-zinc-900">多模态记录</div>
                <div className="mt-1 text-zinc-600">文字 / 图片 / 视频 / 语音</div>
              </div>
              <div className="rounded-2xl border border-orange-200/60 bg-white/70 px-5 py-4 text-sm text-zinc-800">
                <div className="font-semibold text-zinc-900">AI 洞察</div>
                <div className="mt-1 text-zinc-600">情绪、标签、重点与回应</div>
              </div>
              <div className="rounded-2xl border border-orange-200/60 bg-white/70 px-5 py-4 text-sm text-zinc-800">
                <div className="font-semibold text-zinc-900">默认私密</div>
                <div className="mt-1 text-zinc-600">绝对保密 · 可删 · 可注销</div>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#features"
                className="inline-flex items-center justify-center rounded-full bg-orange-600 px-7 py-3.5 text-base font-semibold text-white hover:bg-orange-500"
              >
                了解功能
                <ArrowDownRight className="ml-2 h-4 w-4" />
              </a>
              <a
                href="#privacy"
                className="inline-flex items-center justify-center rounded-full border border-orange-200/60 bg-white/70 px-7 py-3.5 text-base font-semibold text-zinc-900 hover:bg-white"
              >
                我们如何保护隐私
                <Lock className="ml-2 h-4 w-4 text-zinc-700" />
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute -inset-6 rounded-[30px] bg-gradient-to-b from-orange-200/35 via-rose-200/10 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-[28px] border border-orange-200/60 bg-white/70 p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold tracking-wide text-zinc-800">记忆正在沉淀</div>
                <div className="h-3 w-36 overflow-hidden rounded-full bg-orange-100/80">
                  <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-orange-500/70 to-rose-400/60" />
                </div>
              </div>

              <div className="relative mt-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="animate-floaty">
                    <HeroCard title="今日记录" subtitle="“我想慢一点，听听自己。”" tone="warm" />
                  </div>
                  <div className="animate-floaty [animation-delay:-2s]">
                    <HeroCard title="情绪洞察" subtitle="平静 · 怀旧 · 轻微波动（重要性 7/10）" tone="violet" />
                  </div>
                  <div className="animate-floaty [animation-delay:-4s] sm:col-span-2">
                    <HeroCard
                      title="回忆录章节"
                      subtitle="把散落的瞬间整理成可回看的篇章，越用越完整。"
                      tone="slate"
                    />
                  </div>
                </div>

                <div className="pointer-events-none absolute -left-10 -top-10 h-44 w-44 rounded-full bg-orange-200/25 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-12 -right-12 h-56 w-56 rounded-full bg-rose-200/25 blur-3xl" />
              </div>

              <div className="mt-6 rounded-2xl border border-orange-200/60 bg-white/70 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-zinc-900">你的记忆画像</div>
                    <div className="mt-1 text-sm text-zinc-600">喜好 / 近况 / 习惯 / 关系 / 成就 / 信念</div>
                  </div>
                  <div className="text-sm font-semibold text-orange-700">逐步清晰</div>
                </div>
                <div className="mt-3 grid grid-cols-6 gap-2">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="h-2 rounded-full bg-orange-100/80">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-orange-500/60 to-rose-400/45"
                        style={{ width: `${28 + i * 10}%` }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
