import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = { title: "Контакты" };

const COMPANY = {
  email: "hello@testdoc.dev",
  phone: "+7 (999) 123-45-67",
  address: "Москва, ул. Программистов, 42",
};

export default function ContactsPage() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <div className="eyebrow">Контакты</div>
          <h1>Свяжитесь с нами</h1>
          <p className="lead">
            Расскажите о вашей задаче — мы ответим в течение одного рабочего дня.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid--2">
            <div>
              <h2>Форма обратной связи</h2>
              <ContactForm />
            </div>

            <div>
              <h2>Реквизиты</h2>
              <div className="contact-info">
                <div className="contact-info__item">
                  <span className="contact-info__label">Email</span>
                  <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                </div>
                <div className="contact-info__item">
                  <span className="contact-info__label">Телефон</span>
                  <a href={`tel:${COMPANY.phone.replace(/[^+\d]/g, "")}`}>
                    {COMPANY.phone}
                  </a>
                </div>
                <div className="contact-info__item">
                  <span className="contact-info__label">Адрес</span>
                  <span>{COMPANY.address}</span>
                </div>
              </div>

              <div
                className="card"
                style={{ marginTop: 24, background: "var(--bg-soft)" }}
              >
                <h3>Режим работы</h3>
                <p style={{ color: "var(--muted)", margin: 0 }}>
                  Пн–Пт, 10:00–19:00 (МСК)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
