"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/Cards";
import type { Project } from "@/lib/api";

export default function PortfolioList({
  items,
  categories,
}: {
  items: Project[];
  categories: string[];
}) {
  const [active, setActive] = useState<string>("Все");
  const filters = ["Все", ...categories];
  const visible =
    active === "Все" ? items : items.filter((p) => p.category === active);

  return (
    <>
      <div className="tags" style={{ marginBottom: 26 }}>
        {filters.map((f) => (
          <button
            key={f}
            className="btn btn--ghost"
            onClick={() => setActive(f)}
            style={{
              padding: "8px 16px",
              fontSize: "0.88rem",
              borderColor: active === f ? "var(--blue)" : "var(--border)",
              color: active === f ? "var(--blue)" : "var(--ink)",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid--3">
        {visible.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>
    </>
  );
}
