import type { Metadata } from "next";
import { ServiceCard } from "@/components/Cards";
import { getServices } from "@/lib/api";

export const metadata: Metadata = { title: "Услуги" };

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <>
      <section className="page-head">
        <div className="container">
          <div className="eyebrow">Услуги</div>
          <h1>Что мы умеем</h1>
          <p className="lead">
            Полный цикл разработки программного обеспечения — от исследования и
            дизайна до запуска и сопровождения.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid--3">
            {services.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
