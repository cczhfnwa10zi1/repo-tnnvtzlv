import Link from "next/link";

import { advantages, cases, services, site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>{site.tagline}</h1>
          <p>{site.description}</p>
          <div className="hero-actions">
            <Link href="/contacts" className="btn btn-primary">
              Оставить заявку
            </Link>
            <Link href="/services" className="btn btn-outline">
              Наши услуги
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Что мы делаем</h2>
          <p className="lead">
            Полный цикл разработки — от идеи и прототипа до запуска и поддержки.
          </p>
          <div className="grid">
            {services.map((s) => (
              <div className="card" key={s.title}>
                <div className="icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2>Почему выбирают нас</h2>
          <div className="grid">
            {advantages.map((a) => (
              <div className="card" key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Избранные кейсы</h2>
          <p className="lead">Результаты, которыми мы гордимся.</p>
          <div className="grid">
            {cases.map((c) => (
              <div className="card" key={c.title}>
                <span className="badge">{c.category}</span>
                <h3>{c.title}</h3>
                <p>{c.result}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 32 }}>
            <Link href="/portfolio" className="btn btn-primary">
              Все проекты
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
