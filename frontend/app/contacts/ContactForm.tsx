"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "ok" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function update(field: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(
          data?.detail?.[0]?.msg || "Не удалось отправить сообщение"
        );
      }
      setStatus("ok");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Ошибка отправки");
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div>
        <label htmlFor="name">Имя</label>
        <input
          id="name"
          required
          minLength={2}
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          placeholder="Как вас зовут?"
        />
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          required
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label htmlFor="message">Сообщение</label>
        <textarea
          id="message"
          required
          minLength={10}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          placeholder="Опишите вашу задачу…"
        />
      </div>

      <button
        type="submit"
        className="btn btn--primary"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Отправка…" : "Отправить"}
      </button>

      {status === "ok" && (
        <div className="notice notice--ok">
          Спасибо! Сообщение отправлено, мы скоро свяжемся с вами.
        </div>
      )}
      {status === "error" && (
        <div className="notice notice--err">{error}</div>
      )}
    </form>
  );
}
