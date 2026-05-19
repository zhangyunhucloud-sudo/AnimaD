import SectionShell from "@/components/SectionShell";
import { Link } from "react-router-dom";
import { Lock, ShieldCheck, Trash2 } from "lucide-react";

const items = [
  {
    title: "默认私密",
    desc: "你的记录内容默认私密，仅你本人可见。",
    Icon: Lock,
  },
  {
    title: "数据绝对保密",
    desc: "严格权限与访问控制，不对外泄露你的内容与身份信息。",
    Icon: ShieldCheck,
  },
  {
    title: "可控可删",
    desc: "支持删除内容与账户注销，你始终拥有最终控制权。",
    Icon: Trash2,
  },
];

export default function PrivacyBlock() {
  return (
    <SectionShell id="privacy" eyebrow="隐私" title="你的内容，只属于你">
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((it) => (
          <div key={it.title} className="rounded-3xl border border-orange-200/60 bg-white/70 p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-orange-200/60 bg-white text-orange-600">
              <it.Icon className="h-5 w-5" />
            </div>
            <div className="mt-4 text-base font-semibold text-zinc-900">{it.title}</div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-700">{it.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl border border-orange-200/60 bg-gradient-to-br from-orange-200/35 to-white/70 p-6 sm:flex-row sm:items-center">
        <div>
          <div className="text-sm font-semibold text-zinc-900">我们相信：记录是私人的事，安全与尊重永远优先。</div>
          <div className="mt-1 text-xs text-zinc-600">想了解更完整的隐私与安全说明？</div>
        </div>
        <Link
          to="/privacy"
          className="rounded-full border border-orange-200/60 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 hover:bg-orange-50"
        >
          查看隐私声明
        </Link>
      </div>
    </SectionShell>
  );
}
