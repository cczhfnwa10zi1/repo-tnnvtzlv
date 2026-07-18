import type { Metadata } from "next";

import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Свяжитесь с WS Test: оставьте заявку через форму обратной связи, напишите на почту или позвоните.",
};

export default function ContactsPage() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>Контакты</h1>
          <p className="lead">
            Оставьте заявку — мы свяжемся с вами в ближайшее время.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className="contact-layout">
            <div>
              <ContactForm />
            </div>

            <div>
              <ul className="info-list">
                <li>
                  <strong>Телефон</strong>
                  <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a>
                </li>
                <li>
                  <strong>Email</strong>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
                <li>
                  <strong>Адрес</strong>
                  {site.address}
                </li>
                <li>
                  <strong>Режим работы</strong>
                  Пн–Пт, 10:00–19:00
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
