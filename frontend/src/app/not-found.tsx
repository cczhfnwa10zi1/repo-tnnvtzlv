import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section" style={{ textAlign: "center", padding: "120px 0" }}>
      <div className="container">
        <h1>404</h1>
        <p className="lead" style={{ margin: "12px auto 28px" }}>
          Страница не найдена.
        </p>
        <Link href="/" className="btn btn-primary">
          На главную
        </Link>
      </div>
    </section>
  );
}
