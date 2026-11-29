
import type { Project } from "../data/portfolioData";
import { Eye, CalendarDays } from "lucide-react";

type ProjectCardProps = {
  project: Project;
  onOpen: (project: Project) => void;
};

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <article className="project-card">
      {/* Project Image */}
      <div className="project-image-wrap">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
        />

        {/* Project Category & Year */}
        <div className="project-image-overlay">

          <span className="badge project-category">
            {project.category}
          </span>

          {project.year && (
            <span className="project-year">
              <CalendarDays
                size={16}
                strokeWidth={2}
                aria-hidden="true"
              />
              {project.year}
            </span>
          )}

          {project.duration && (
            <span className="project-duration">
              {project.duration}
            </span>
          )}

        </div>
      </div>

      {/* Project Information */}
      <div className="project-body">
        <div className="project-content">
          <h3 className="project-title">
            {project.title}
          </h3>

          <p className="project-description">
            {project.description}
          </p>
        </div>

        {/* Project Meta */}
        <div className="project-meta">
          <span className="project-role">
            {project.role}
          </span>

          {project.concept && (
            <span className="concept-label">
            </span>
          )}
        </div>

        {/* Project Action */}
        <div className="project-footer">
          <button
            className="text-link"
            onClick={() => onOpen(project)}
            type="button"
            aria-label={`Lihat detail proyek ${project.title}`}
          >
            <span className="project-action-icon" aria-hidden="true">
              <Eye size={16} strokeWidth={2} />
            </span>
            Detail Proyek
          </button>

          <span className="project-category-label">
            {project.category}
          </span>
        </div>
      </div>
    </article>
  );
}
