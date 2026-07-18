import type { Metadata } from "next";
import Link from "next/link";

import { cases } from "@/lib/site";

export const metadata: Metadata = {
  title: "Портфолио",
  description:
    "Портфолио и кейсы WS Test: корпоративные сайты, веб-приложения и интеграции с измеримым результатом.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>Портфолио / Кейсы</h1>
          <p className="lead">
            Проекты, которые приносят клиентам измеримый результат.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className="grid">
            {cases.map((c) => (
              <div className="card" key={c.title}>
                <span className="badge">{c.category}</span>
                <h3>{c.title}</h3>
                <p>{c.result}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 36 }}>
            <Link href="/contacts" className="btn btn-primary">
              Хочу такой же результат
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
