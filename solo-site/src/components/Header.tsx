import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useActiveSection } from "@/hooks/useActiveSection";

type NavItem = { id: string; label: string };

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
}

export default function Header() {
  const items: NavItem[] = useMemo(
    () => [
      { id: "positioning", label: "定位" },
      { id: "features", label: "功能" },
      { id: "privacy", label: "隐私" },
      { id: "pricing", label: "定价" },
      { id: "faq", label: "FAQ" },
      { id: "experience", label: "体验" }
    ],
    []
  );

  const active = useActiveSection(items.map((i) => i.id));
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-6 pt-5">
        <div className="relative rounded-2xl border border-orange-200/60 bg-white/70 backdrop-blur-xl">
          <div className="absolute inset-0 rounded-2xl ring-1 ring-orange-200/40" />
          <div className="relative flex items-center justify-between px-5 py-4 sm:px-6">
            <Link to="/" className="flex items-center gap-3">
              <div className="h-11 w-11 overflow-hidden rounded-2xl border border-orange-200/60 bg-white">
                <img src="/logo.png" alt="次要独白" className="h-full w-full object-contain" />
              </div>
              <div className="leading-tight">
                <div className="text-base font-semibold tracking-wide text-zinc-900">次要独白</div>
                <div className="text-xs text-zinc-500">AI 驱动的私人记忆管家</div>
              </div>
            </Link>

            <nav className="hidden items-center gap-1 md:flex">
              {items.map((it) => {
                const isActive = active === it.id;
                return (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => scrollToId(it.id)}
                    className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                      isActive
                        ? "bg-orange-100/70 text-zinc-900"
                        : "text-zinc-700 hover:bg-orange-100/70 hover:text-zinc-900"
                    }`}
                  >
                    {it.label}
                  </button>
                );
              })}
              <Link
                to="/privacy"
                className="ml-1 rounded-full px-4 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-orange-100/70 hover:text-zinc-900"
              >
                隐私声明
              </Link>
              <button
                type="button"
                onClick={() => scrollToId("experience")}
                className="ml-2 rounded-full bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-500"
              >
                立即体验
              </button>
            </nav>

            <div className="flex items-center gap-2 md:hidden">
              <button
                type="button"
                onClick={() => scrollToId("experience")}
                className="rounded-full bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white"
              >
                体验
              </button>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-orange-200/60 bg-white text-zinc-900"
                aria-label="打开菜单"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {open && (
            <div className="relative border-t border-orange-200/60 px-4 py-3">
              <div className="grid grid-cols-3 gap-2">
                {items.map((it) => (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      scrollToId(it.id);
                    }}
                    className="rounded-xl border border-orange-200/60 bg-white px-3 py-2 text-xs font-semibold text-zinc-900"
                  >
                    {it.label}
                  </button>
                ))}
                <Link
                  to="/privacy"
                  onClick={() => setOpen(false)}
                  className="col-span-3 rounded-xl border border-orange-200/60 bg-white px-3 py-2 text-center text-xs font-semibold text-zinc-900"
                >
                  隐私声明
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
