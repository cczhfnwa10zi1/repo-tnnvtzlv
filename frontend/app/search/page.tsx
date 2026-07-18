import type { Metadata } from "next";
import Link from "next/link";
import { search } from "@/lib/api";

export const metadata: Metadata = { title: "Поиск" };

export default async function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const q = (searchParams.q || "").trim();
  const data = q ? await search(q) : null;

  return (
    <>
      <section className="page-head">
        <div className="container">
          <div className="eyebrow">Поиск по сайту</div>
          <h1>Поиск</h1>
          <form className="nav__search" action="/search" method="get">
            <input
              type="search"
              name="q"
              defaultValue={q}
              placeholder="Введите запрос…"
              aria-label="Поисковый запрос"
              style={{ width: "100%", maxWidth: 420 }}
            />
          </form>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          {!q && (
            <p className="lead">
              Введите запрос выше, чтобы найти услуги, проекты и страницы.
            </p>
          )}

          {data && (
            <>
              <p className="lead">
                По запросу «{data.query}» найдено результатов: {data.count}
              </p>
              <div style={{ marginTop: 20 }}>
                {data.results.map((r) => (
                  <div key={`${r.type}-${r.id}`} className="search-result">
                    <div className="search-result__type">{r.type}</div>
                    <h3 style={{ margin: "4px 0" }}>
                      <Link href={r.url}>{r.title}</Link>
                    </h3>
                    <p style={{ color: "var(--muted)", margin: 0 }}>
                      {r.excerpt}
                    </p>
                  </div>
                ))}
                {data.count === 0 && (
                  <p style={{ color: "var(--muted)" }}>
                    Ничего не найдено. Попробуйте другой запрос.
                  </p>
                )}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
