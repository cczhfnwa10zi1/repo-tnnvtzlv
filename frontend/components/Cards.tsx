import type { Project, Service } from "@/lib/api";

const PALETTE = ["#3498db", "#2ecc71", "#9b59b6"];

function colorFor(index: number): string {
  return PALETTE[index % PALETTE.length];
}

export function ServiceCard({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  return (
    <article className="card" id={service.id}>
      <div className="card__icon" style={{ background: colorFor(index) }}>
        {service.title.charAt(0)}
      </div>
      <h3>{service.title}</h3>
      <p style={{ color: "var(--muted)" }}>{service.description}</p>
      <div className="tags">
        {service.tags.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
    </article>
  );
}

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <article className="card" id={project.id}>
      <div
        style={{
          height: 6,
          width: 54,
          borderRadius: 999,
          background: colorFor(index),
          marginBottom: 14,
        }}
      />
      <div className="search-result__type">{project.category}</div>
      <h3 style={{ marginTop: 6 }}>{project.title}</h3>
      <p style={{ color: "var(--muted)" }}>{project.description}</p>
      <div className="tags">
        {project.tags.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
        <span className="tag">{project.year}</span>
      </div>
    </article>
  );
}
