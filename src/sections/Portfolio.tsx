
import { useEffect, useRef, useState } from "react";
import { ProjectCard } from "../components/ProjectCard";
import { SectionHeading } from "../components/SectionHeading";
import { portfolioData, type Project } from "../data/portfolioData";

export function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Open project detail modal
  useEffect(() => {
    const dialog = dialogRef.current;

    if (selectedProject && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedProject]);

  // Close modal
  const closeDialog = () => {
    dialogRef.current?.close();
  };

  return (
    <section
      aria-labelledby="portfolio-title"
      className="page-section portfolio-section"
      id="portfolio"
    >
      <div className="container">

        {/* Portfolio Heading */}
        <div className="portfolio-heading">
          <SectionHeading
            description="Kumpulan proyek dan karya yang mencerminkan pengalaman, keterampilan, serta eksplorasi saya dalam bidang desain digital."
            eyebrow="Portfolio"
            id="portfolio-title"
            title="Selected Works"
          />
        </div>

        {/* Project Grid */}
        <div className="project-grid">
          {portfolioData.projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              onOpen={setSelectedProject}
            />
          ))}
        </div>

        <p className="portfolio-note">
          
        </p>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <dialog
          ref={dialogRef}
          aria-labelledby="project-dialog-title"
          className="project-dialog"
          onClose={() => setSelectedProject(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeDialog();
            }
          }}
        >
          {/* Close Button */}
          <button
            aria-label="Tutup detail proyek"
            className="dialog-close"
            onClick={closeDialog}
            type="button"
          >
            ×
          </button>

          {/* Project Preview */}
          <div className="dialog-image-wrap">
            <img
              alt={selectedProject.imageAlt}
              className="dialog-image"
              src={selectedProject.image}
            />

            <span className="dialog-project-category">
              {selectedProject.category}
            </span>
          </div>

          {/* Project Content */}
          <div className="dialog-content">

            {/* Project Title */}
            <div className="dialog-intro">
              <h2 id="project-dialog-title">
                {selectedProject.title}
              </h2>

              <p className="dialog-description">
                {selectedProject.description}
              </p>
            </div>

            {/* Project Details */}
            <div className="case-section">

                          {/* Project Documentation */}
            {selectedProject.documentation &&
              selectedProject.documentation.length > 0 && (
                <div className="case-section documentation-section">
                  <h3 className="case-section-title">
                    Dokumentasi
                  </h3>

                  <div className="documentation-grid">
                    {selectedProject.documentation.map((item, index) => (
                      <img
                        key={`${index}-${item.image}`}
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                      />
                    ))}
                  </div>
                </div>
              )}
              <h3 className="case-section-title">
                Project Highlights
              </h3>

              <ul className="case-details">
                {selectedProject.details.map((detail, index) => (
                  <li key={`${index}-${detail}`}>
                    <span className="case-check" aria-hidden="true">
                      ✓
                    </span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Project Tools */}
            <div className="case-section">
              <h3 className="case-section-title">
                Tools & Design Process
              </h3>

              <div className="case-tools">
                {selectedProject.tools.map((tool) => (
                  <span className="case-tool-tag" key={tool}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="dialog-footer">
              <span className="dialog-footer-label">
                {selectedProject.category}
              </span>

              <button
                className="dialog-footer-close"
                onClick={closeDialog}
                type="button"
              >
                Tutup
              </button>
            </div>

          </div>
        </dialog>
      )}
    </section>
  );
}
