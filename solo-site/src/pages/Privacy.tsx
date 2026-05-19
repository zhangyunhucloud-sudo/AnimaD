import { Link } from "react-router-dom";

const SectionTitle = ({ children }: { children: string }) => {
  return <h2 className="text-xl font-semibold tracking-tight text-zinc-900">{children}</h2>;
};

const P = ({ children }: { children: React.ReactNode }) => {
  return <p className="text-sm leading-relaxed text-zinc-700">{children}</p>;
};

export default function Privacy() {
  return (
    <div className="solo-bg solo-noise min-h-screen text-zinc-900">
      <div className="mx-auto max-w-3xl px-6 py-10">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-sm font-semibold text-orange-700 hover:text-orange-600">
            返回官网
          </Link>
          <span className="text-xs text-zinc-600">次要独白 · 隐私与安全</span>
        </div>

        <div className="mt-8 space-y-8">
          <div className="rounded-2xl border border-orange-200/60 bg-white/70 p-6">
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">隐私与安全声明</h1>
            <p className="mt-2 text-sm text-zinc-700">
              次要独白是一款 AI 驱动的私人记忆管家。我们相信记录是私人的事，安全与尊重永远优先。
            </p>
          </div>

          <div className="space-y-3">
            <SectionTitle>默认私密</SectionTitle>
            <P>你的记录内容默认私密，仅你本人可见。</P>
          </div>

          <div className="space-y-3">
            <SectionTitle>数据绝对保密</SectionTitle>
            <P>我们对用户数据执行严格的访问控制，不对外泄露你的内容与身份信息。</P>
          </div>

          <div className="space-y-3">
            <SectionTitle>可控可删</SectionTitle>
            <P>你可以随时删除内容，也可以选择注销账户。删除与注销完成后，我们将按产品规则处理相关数据。</P>
          </div>

          <div className="space-y-3">
            <SectionTitle>会员与存储额度</SectionTitle>
            <P>每位用户默认拥有 500MB 免费存储额度。使用完毕后，可升级会员继续沉淀与存储。</P>
          </div>

          <div className="rounded-2xl border border-orange-200/60 bg-white/70 p-6">
            <SectionTitle>联系我们</SectionTitle>
            <P>
              如果你对隐私与数据有任何疑问，欢迎通过官方渠道联系我们。我们会尽快处理你的请求与反馈。
            </P>
          </div>
        </div>
      </div>
    </div>
  );
}
