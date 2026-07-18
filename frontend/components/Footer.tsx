import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="brand">
              <span className="brand__dot" aria-hidden />
              Test Doc
            </div>
            <p className="lead" style={{ fontSize: "0.95rem", marginTop: 12 }}>
              Разработка программного обеспечения под ключ: веб, мобайл, backend
              и облачная инфраструктура.
            </p>
          </div>

          <div>
            <h4>Навигация</h4>
            <div className="footer__links">
              <Link href="/">Главная</Link>
              <Link href="/about">О компании</Link>
              <Link href="/services">Услуги</Link>
              <Link href="/portfolio">Портфолио</Link>
              <Link href="/contacts">Контакты</Link>
            </div>
          </div>

          <div>
            <h4>Ресурсы</h4>
            <div className="footer__links">
              <Link href="/search?q=react">Поиск по сайту</Link>
              <a href="/sitemap.xml" target="_blank" rel="noreferrer">
                Карта сайта (sitemap.xml)
              </a>
              <a href="mailto:hello@testdoc.dev">hello@testdoc.dev</a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} Test Doc. Все права защищены.</span>
          <span>Сделано на Next.js и FastAPI</span>
        </div>
      </div>
    </footer>
  );
}
