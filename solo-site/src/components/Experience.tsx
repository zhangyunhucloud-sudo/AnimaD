import { Sparkles } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-28">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="relative overflow-hidden rounded-[32px] border border-orange-200/60 bg-white/70 p-7 sm:p-10">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-orange-200/35 via-white/0 to-rose-200/25" />
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-orange-200/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -right-28 h-80 w-80 rounded-full bg-rose-200/20 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200/60 bg-white/70 px-3 py-1 text-xs font-semibold text-zinc-800">
                <Sparkles className="h-4 w-4 text-orange-600" />
                体验区
              </div>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">从今天开始，记录一条就够</h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-700 sm:text-base">
                扫码进入次要独白，马上体验你的私人记忆管家。默认私密，数据绝对保密，可删内容，可注销账户。
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-orange-200/60 bg-white/70 px-4 py-3 text-xs text-zinc-800">
                  <div className="font-semibold text-zinc-900">先免费</div>
                  <div className="mt-1 text-zinc-600">默认 500MB 额度</div>
                </div>
                <div className="rounded-2xl border border-orange-200/60 bg-white/70 px-4 py-3 text-xs text-zinc-800">
                  <div className="font-semibold text-zinc-900">再沉淀</div>
                  <div className="mt-1 text-zinc-600">画像更清晰</div>
                </div>
                <div className="rounded-2xl border border-orange-200/60 bg-white/70 px-4 py-3 text-xs text-zinc-800">
                  <div className="font-semibold text-zinc-900">更长期</div>
                  <div className="mt-1 text-zinc-600">回忆录更完整</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-4">
              <div className="relative">
                <div className="pointer-events-none absolute inset-0 animate-breath rounded-3xl bg-orange-200/25 blur-2xl" />
                <div className="relative overflow-hidden rounded-3xl border border-orange-200/60 bg-white/70 p-4">
                  <img
                    src="/qrcode.jpg"
                    alt="微信扫码进入次要独白"
                    className="h-52 w-52 rounded-2xl object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="text-sm font-semibold text-zinc-900">微信扫码立即体验</div>
              <div className="text-xs text-zinc-600">建议在微信内打开</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
