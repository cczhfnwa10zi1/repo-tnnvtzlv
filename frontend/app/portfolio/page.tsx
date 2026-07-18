import type { Metadata } from "next";
import { getPortfolio } from "@/lib/api";
import PortfolioList from "./PortfolioList";

export const metadata: Metadata = { title: "Портфолио" };

export default async function PortfolioPage() {
  const { items, categories } = await getPortfolio();

  return (
    <>
      <section className="page-head">
        <div className="container">
          <div className="eyebrow">Портфолио</div>
          <h1>Наши проекты</h1>
          <p className="lead">
            Подборка реализованных проектов в разных отраслях и технологиях.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <PortfolioList items={items} categories={categories} />
        </div>
      </section>
    </>
  );
}
