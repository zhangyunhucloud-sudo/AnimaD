import { useEffect, useMemo, useState } from "react";

export function useActiveSection(sectionIds: string[]) {
  const ids = useMemo(() => sectionIds.filter(Boolean), [sectionIds]);
  const [activeId, setActiveId] = useState(ids[0] || "");

  useEffect(() => {
    if (ids.length === 0) return;

    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);

    if (nodes.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0))[0];
        if (!visible || !visible.target) return;
        const id = (visible.target as HTMLElement).id;
        if (id) setActiveId(id);
      },
      { root: null, rootMargin: "-20% 0px -70% 0px", threshold: [0.12, 0.2, 0.35] }
    );

    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [ids]);

  return activeId;
}

