import type { Metadata } from "next";

import { advantages } from "@/lib/site";

export const metadata: Metadata = {
  title: "О компании",
  description:
    "WS Test — команда разработчиков с опытом более 8 лет. Создаём сайты и веб-приложения для бизнеса.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>О компании</h1>
          <p className="lead">
            WS Test — веб-студия, которая помогает компаниям расти в интернете.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <p style={{ maxWidth: 760, marginBottom: 20 }}>
            Мы разрабатываем современные сайты и веб-приложения, уделяя внимание
            скорости, удобству и результату для бизнеса. За плечами команды —
            десятки успешно запущенных проектов в разных сферах: от производства
            до сервисов доставки.
          </p>
          <p style={{ maxWidth: 760 }}>
            Наш подход прост: понять задачу клиента, предложить оптимальное
            решение и довести его до запуска в согласованные сроки. После запуска
            мы остаёмся на связи и сопровождаем проект.
          </p>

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
    </>
  );
}
