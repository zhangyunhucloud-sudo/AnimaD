import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-orange-200/60 bg-white/40">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 overflow-hidden rounded-xl border border-orange-200/60 bg-white p-2">
                <img src="/logo.png" alt="次要独白" className="h-full w-full object-contain" />
              </div>
              <div>
                <div className="text-sm font-semibold text-zinc-900">次要独白</div>
                <div className="text-xs text-zinc-600">AI 驱动的私人记忆管家</div>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-700">
              把日常记录沉淀成可被温柔理解的长期记忆。默认私密，数据绝对保密，可删内容，可注销账户。
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
            <div>
              <div className="text-xs font-semibold text-zinc-900">导航</div>
              <div className="mt-3 space-y-2 text-sm text-zinc-700">
                <a href="/#features" className="block hover:text-zinc-900">
                  功能
                </a>
                <a href="/#pricing" className="block hover:text-zinc-900">
                  定价
                </a>
                <a href="/#faq" className="block hover:text-zinc-900">
                  FAQ
                </a>
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-zinc-900">隐私</div>
              <div className="mt-3 space-y-2 text-sm text-zinc-700">
                <Link to="/privacy" className="block hover:text-zinc-900">
                  隐私声明
                </Link>
                <a href="/#privacy" className="block hover:text-zinc-900">
                  安全承诺
                </a>
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <div className="text-xs font-semibold text-zinc-900">立即体验</div>
              <div className="mt-3 flex items-center gap-3">
                <div className="overflow-hidden rounded-xl border border-orange-200/60 bg-white p-2">
                  <img src="/qrcode.jpg" alt="小程序二维码" className="h-20 w-20 object-cover" />
                </div>
                <div className="text-sm text-zinc-700">
                  <div className="font-semibold text-zinc-900">微信扫码</div>
                  <div className="mt-1 text-xs text-zinc-600">进入次要独白</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-orange-200/60 pt-6 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} 次要独白</span>
          <span>让每一次表达，都成为可回看的成长</span>
        </div>
      </div>
    </footer>
  );
}
