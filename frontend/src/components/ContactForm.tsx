"use client";

import { FormEvent, useState } from "react";

type Status = { type: "idle" | "loading" | "success" | "error"; message: string };

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ type: "idle", message: "" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      phone: String(data.get("phone") || ""),
      message: String(data.get("message") || ""),
    };

    setStatus({ type: "loading", message: "Отправляем заявку…" });

    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const json = await res.json();
      setStatus({ type: "success", message: json.detail || "Заявка отправлена!" });
      form.reset();
    } catch {
      setStatus({
        type: "error",
        message:
          "Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз.",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="name">Имя *</label>
        <input id="name" name="name" required minLength={2} placeholder="Как к вам обращаться" />
      </div>

      <div className="form-field">
        <label htmlFor="email">Email *</label>
        <input id="email" name="email" type="email" required placeholder="you@example.com" />
      </div>

      <div className="form-field">
        <label htmlFor="phone">Телефон</label>
        <input id="phone" name="phone" placeholder="+7 (___) ___-__-__" />
      </div>

      <div className="form-field">
        <label htmlFor="message">Сообщение *</label>
        <textarea
          id="message"
          name="message"
          required
          minLength={5}
          rows={5}
          placeholder="Расскажите о вашей задаче"
        />
      </div>

      <button className="btn btn-primary" type="submit" disabled={status.type === "loading"}>
        {status.type === "loading" ? "Отправка…" : "Отправить заявку"}
      </button>

      {status.type === "success" || status.type === "error" ? (
        <div className={`form-status ${status.type}`}>{status.message}</div>
      ) : null}
    </form>
  );
}
