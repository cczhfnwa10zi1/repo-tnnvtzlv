import type { Metadata } from "next";
import Link from "next/link";

import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Услуги",
  description:
    "Услуги WS Test: корпоративные сайты, веб-приложения, интеграции и автоматизация, SEO и аналитика.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>Услуги</h1>
          <p className="lead">
            Комплексная веб-разработка под задачи вашего бизнеса.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className="grid">
            {services.map((s) => (
              <div className="card" key={s.title}>
                <div className="icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 36 }}>
            <Link href="/contacts" className="btn btn-primary">
              Обсудить проект
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
