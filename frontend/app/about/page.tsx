import type { Metadata } from "next";
import { getCompany } from "@/lib/api";

export const metadata: Metadata = { title: "О компании" };

export default async function AboutPage() {
  const company = await getCompany();

  return (
    <>
      <section className="page-head">
        <div className="container">
          <div className="eyebrow">О компании</div>
          <h1>Кто мы</h1>
          <p className="lead">{company.description}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid--4">
            {company.stats.map((s) => (
              <div key={s.label} className="stat">
                <div className="stat__value">{s.value}</div>
                <div className="stat__label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section__head">
            <div className="eyebrow">Наши принципы</div>
            <h2>Ценности</h2>
          </div>
          <div className="grid grid--3">
            {company.values.map((v) => (
              <article key={v.title} className="card">
                <h3>{v.title}</h3>
                <p style={{ color: "var(--muted)" }}>{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <div className="eyebrow">С {company.founded} года</div>
            <h2>Наша история</h2>
          </div>
          <p className="lead" style={{ maxWidth: 760 }}>
            Компания Test Doc основана в {company.founded} году небольшой
            командой инженеров. За это время мы выросли до {" "}
            {company.stats.find((s) => s.label.includes("команде"))?.value} {" "}
            специалистов и реализовали более 120 проектов для клиентов из разных
            отраслей — финтеха, логистики, здравоохранения и электронной
            коммерции.
          </p>
        </div>
      </section>
    </>
  );
}
