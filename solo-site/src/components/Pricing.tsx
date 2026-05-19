import SectionShell from "@/components/SectionShell";
import { ArrowDownRight, Crown } from "lucide-react";

type Plan = {
  name: string;
  price: string;
  meta: string;
  badge?: string;
  accent?: "warm" | "neutral";
  perks: string[];
};

const plans: Plan[] = [
  {
    name: "月度会员",
    price: "¥19.9",
    meta: "适合：持续记录与轻度沉淀",
    perks: ["继续存储与沉淀", "更适合长期记录", "随时可升级/续费"],
    accent: "neutral",
  },
  {
    name: "年度会员",
    price: "¥199",
    meta: "适合：长期记录，更高性价比",
    badge: "推荐",
    perks: ["继续存储与沉淀", "长期使用更划算", "适合稳定记录习惯"],
    accent: "warm",
  },
  {
    name: "永久会员",
    price: "¥399",
    meta: "适合：把它当作人生资产的长期容器",
    badge: "限量发售",
    perks: ["继续存储与沉淀", "一次购买长期使用", "更适合深度沉淀"],
    accent: "neutral",
  },
];

export default function Pricing() {
  return (
    <SectionShell id="pricing" eyebrow="定价" title="定价与空间">
      <div className="rounded-3xl border border-orange-200/60 bg-white/70 p-6 sm:p-7">
        <div className="text-sm font-semibold text-zinc-900">每位用户默认拥有 500MB 免费额度</div>
        <div className="mt-1 text-sm text-zinc-700">使用完毕后升级会员即可继续沉淀与存储。</div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {plans.map((p) => {
          const warm = p.accent === "warm";
          return (
            <div
              key={p.name}
              className={`relative overflow-hidden rounded-3xl border p-6 ${
                warm ? "border-orange-300/40 bg-orange-200/35" : "border-orange-200/60 bg-white/70"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-zinc-900">{p.name}</div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <div className="text-3xl font-semibold tracking-tight text-zinc-900">{p.price}</div>
                    <div className="text-xs text-zinc-600">{p.name === "月度会员" ? "/ 月" : p.name === "年度会员" ? "/ 年" : ""}</div>
                  </div>
                  <div className="mt-2 text-sm text-zinc-700">{p.meta}</div>
                </div>
                {p.badge && (
                  <div
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                      warm ? "bg-white/70 text-orange-700" : "bg-orange-100/70 text-zinc-700"
                    }`}
                  >
                    <Crown className="h-4 w-4" />
                    {p.badge}
                  </div>
                )}
              </div>

              <ul className="mt-5 space-y-2 text-sm text-zinc-700">
                {p.perks.map((x) => (
                  <li key={x} className="flex items-start gap-2">
                    <span className={`mt-2 h-1.5 w-1.5 rounded-full ${warm ? "bg-orange-600/70" : "bg-orange-500/50"}`} />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#experience"
                className={`mt-6 inline-flex w-full items-center justify-center rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  warm ? "bg-orange-600 text-white hover:bg-orange-500" : "bg-orange-100/70 text-zinc-900 hover:bg-orange-100"
                }`}
              >
                微信扫码体验
                <ArrowDownRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          );
        })}
      </div>
    </SectionShell>
  );
}
