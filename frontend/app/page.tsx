import Link from "next/link";
import { ProjectCard, ServiceCard } from "@/components/Cards";
import { getCompany, getPortfolio, getServices } from "@/lib/api";

export default async function HomePage() {
  const [company, services, portfolio] = await Promise.all([
    getCompany(),
    getServices(),
    getPortfolio(),
  ]);

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="eyebrow">Софтверная компания</div>
          <h1>
            Создаём <span className="hero__gradient">программные продукты</span>,
            которые двигают бизнес вперёд
          </h1>
          <p className="lead" style={{ marginTop: 18 }}>
            {company.description}
          </p>
          <div className="hero__cta">
            <Link href="/contacts" className="btn btn--primary">
              Обсудить проект
            </Link>
            <Link href="/portfolio" className="btn btn--ghost">
              Смотреть портфолио
            </Link>
          </div>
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
            <div className="eyebrow">Что мы делаем</div>
            <h2>Услуги</h2>
            <p className="lead">
              Полный цикл разработки — от идеи и дизайна до запуска и поддержки.
            </p>
          </div>
          <div className="grid grid--3">
            {services.slice(0, 3).map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} />
            ))}
          </div>
          <div style={{ marginTop: 26 }}>
            <Link href="/services" className="btn btn--ghost">
              Все услуги
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <div className="eyebrow">Избранные работы</div>
            <h2>Портфолио</h2>
            <p className="lead">
              Несколько проектов, которыми мы гордимся.
            </p>
          </div>
          <div className="grid grid--3">
            {portfolio.items.slice(0, 3).map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
          <div style={{ marginTop: 26 }}>
            <Link href="/portfolio" className="btn btn--ghost">
              Весь список проектов
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container" style={{ textAlign: "center" }}>
          <h2>Готовы начать проект?</h2>
          <p className="lead" style={{ margin: "0 auto 24px" }}>
            Расскажите о задаче — предложим решение и оценку в течение двух дней.
          </p>
          <Link href="/contacts" className="btn btn--green">
            Связаться с нами
          </Link>
        </div>
      </section>
    </>
  );
}
