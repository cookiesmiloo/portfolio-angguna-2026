
import { useState } from "react";
import { portfolioData } from "../data/portfolioData";

function EducationLogo() {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="education-logo">
      {!imageError ? (
        <img
          src="/assets/logo-polines.png"
          alt="Logo Politeknik Negeri Semarang"
          onError={() => setImageError(true)}
        />
      ) : (
        <span className="education-logo-fallback">
          POLINES
        </span>
      )}
    </div>
  );
}

function CalendarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </svg>
  );
}

function EducationIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="6" />
      <path d="m8.5 13-1 8 4.5-2.5 4.5 2.5-1-8" />
    </svg>
  );
}

export function Education() {
  const education = Array.isArray(portfolioData.education)
    ? portfolioData.education
    : [];

  return (
    <>
      <style>{`
        /* ==============================
           EDUCATION SECTION
        ============================== */

        .education-section {
          --edu-accent: var(--primary, #c45178);
          --edu-accent-soft: #fff0f5;
          --edu-background: #f5f5f5;
          --edu-card: #ffffff;
          --edu-border: #e1e4e9;
          --edu-text: #171d2b;
          --edu-muted: #727b8d;

          width: 100%;
          padding: 85px 24px;
          box-sizing: border-box;

          background: var(--edu-background);
          color: var(--edu-text);

          transition:
            background 0.3s ease,
            color 0.3s ease;
        }

        /* ==============================
           DARK MODE
        ============================== */

        html.dark .education-section,
        body.dark .education-section,
        html[data-theme="dark"] .education-section,
        body[data-theme="dark"] .education-section {
          --edu-accent: #e78aac;
          --edu-accent-soft: #493044;
          --edu-background: #211923;
          --edu-card: #2b202c;
          --edu-border: #483447;
          --edu-text: #f5eff5;
          --edu-muted: #c0b4c2;
        }

        /* ==============================
           CONTAINER
        ============================== */

        .education-container {
          width: 100%;
          max-width: 1460px;
          margin: 0 auto;
        }

        /* ==============================
           HEADING
        ============================== */

        .education-heading {
          text-align: center;
          max-width: 850px;
          margin: 0 auto 44px;
        }

        .education-heading h2 {
          color: var(--edu-text);
          font-size: clamp(32px, 4vw, 44px);
          font-weight: 800;
          letter-spacing: -1.5px;
          line-height: 1.2;
          margin: 0 0 18px;
        }

        .education-heading p {
          color: var(--edu-muted);
          font-size: 17px;
          line-height: 1.8;
          max-width: 800px;
          margin: 0 auto;
        }

        /* ==============================
           EDUCATION LIST
        ============================== */

        .education-list {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 24px;
        }

        /* ==============================
           EDUCATION CARD
        ============================== */

        .education-card {
          width: 100%;
          max-width: 700px;
          box-sizing: border-box;

          /* Paksa seluruh konten tersusun vertikal */
          display: flex;
          flex-direction: column;
          align-items: stretch;
          gap: 0;

          padding: 35px;

          background: var(--edu-card);
          border: 1px solid var(--edu-border);
          border-radius: 23px;

          box-shadow: 0 4px 8px rgba(20, 25, 35, 0.08);

          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease,
            background 0.3s ease;
        }

        /* ==============================
           CARD HEADER
        ============================== */

        .education-card-header {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 20px;
        }

        /* LOGO */

        .education-logo {
          width: 68px;
          height: 68px;
          min-width: 68px;

          display: flex;
          align-items: center;
          justify-content: center;

          padding: 8px;
          box-sizing: border-box;
          overflow: hidden;

          background: #f5f5f5;
          border: 1px solid #e3e5e9;
          border-radius: 16px;
        }

        .education-logo img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .education-logo-fallback {
          color: #c91f26;
          font-size: 12px;
          font-weight: 800;
          text-align: center;
        }

        /* HEADER INFORMATION */

        .education-header-info {
          flex: 1;
          min-width: 0;
        }

        /* PERIOD */

        .education-period {
          display: flex;
          align-items: center;
          gap: 9px;

          margin-bottom: 8px;

          color: var(--edu-accent);
          font-size: 15px;
          font-weight: 600;
        }

        .education-period svg {
          width: 17px;
          height: 17px;
          flex-shrink: 0;
        }

        /* INSTITUTION */

        .education-institution {
          margin: 0;

          color: var(--edu-text);
          font-size: 21px;
          font-weight: 750;
          line-height: 1.4;
        }

        /* ==============================
           DEGREE AND GPA
        ============================== */

        .education-academic {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;

          margin-bottom: 15px;
        }

        .education-major {
          display: flex;
          align-items: center;
          gap: 9px;

          color: var(--edu-accent);
          font-size: 17px;
          font-weight: 650;
          line-height: 1.5;
        }

        .education-major svg {
          width: 19px;
          height: 19px;
          flex-shrink: 0;
        }

        /* GPA */

        .education-gpa {
          display: inline-flex;
          align-items: center;
          justify-content: center;

          padding: 6px 13px;

          border: 1px solid var(--edu-accent);
          border-radius: 30px;

          background: var(--edu-accent-soft);
          color: var(--edu-accent);

          font-size: 14px;
          font-weight: 700;
          white-space: nowrap;
        }

        /* ==============================
           DESCRIPTION
        ============================== */

        .education-description {
          margin: 0;

          color: var(--edu-muted);
          font-size: 15.5px;
          line-height: 1.85;
        }

        /* ==============================
           EMPTY STATE
        ============================== */

        .education-empty {
          padding: 30px;
          text-align: center;
          color: var(--edu-muted);
        }

        /* ==============================
           RESPONSIVE TABLET
        ============================== */

        @media (max-width: 768px) {
          .education-section {
            padding: 70px 20px;
          }

          .education-card {
            max-width: 650px;
            padding: 30px;
          }

          .education-heading h2 {
            font-size: 36px;
          }

          .education-institution {
            font-size: 19px;
          }
        }

        /* ==============================
           RESPONSIVE MOBILE
        ============================== */

        @media (max-width: 600px) {
          .education-section {
            padding: 60px 18px;
          }

          .education-heading {
            margin-bottom: 32px;
          }

          .education-heading h2 {
            font-size: 30px;
          }

          .education-heading p {
            font-size: 14px;
          }

          .education-card {
            padding: 24px 20px;
            border-radius: 19px;
          }

          .education-card-header {
            gap: 14px;
            margin-bottom: 20px;
          }

          .education-logo {
            width: 56px;
            height: 56px;
            min-width: 56px;
            padding: 6px;
            border-radius: 13px;
          }

          .education-institution {
            font-size: 17px;
          }

          .education-period {
            font-size: 13px;
          }

          .education-major {
            font-size: 14px;
          }

          .education-major svg {
            width: 17px;
            height: 17px;
          }

          .education-gpa {
            font-size: 12px;
            padding: 5px 11px;
          }

          .education-description {
            font-size: 14px;
            line-height: 1.8;
          }
        }

        /* ==============================
           REDUCED MOTION
        ============================== */

        @media (prefers-reduced-motion: reduce) {
          .education-section,
          .education-card {
            transition: none;
          }

          .education-card:hover {
            transform: none;
          }
        }
      `}</style>

      <section
        id="education"
        aria-labelledby="education-title"
        className="education-section"
      >
        <div className="education-container">

          {/* HEADING */}
          <div className="education-heading">
            <h2 id="education-title">
              Riwayat Pendidikan
            </h2>

            <p>
            Perjalanan pendidikan vokasi diploma tiga yang menjadi landasan dalam mendalami UI/UX Design dan Pemrograman Game.
            </p>
          </div>

          {/* EDUCATION LIST */}
          {education.length > 0 ? (
            <div className="education-list">

              {education.map((item) => (
                <article
                  className="education-card"
                  key={`${item.institution}-${item.degree}`}
                >

                  {/* LOGO AND INSTITUTION */}
                  <div className="education-card-header">

                    <EducationLogo />

                    <div className="education-header-info">

                      <div className="education-period">
                        <CalendarIcon />

                        <span>
                          {item.period ?? "Pendidikan"}
                        </span>
                      </div>

                      <h3 className="education-institution">
                        {item.institution ||
                          "Politeknik Negeri Semarang (POLINES)"}
                      </h3>

                    </div>
                  </div>

                  {/* DEGREE AND GPA */}
                  <div className="education-academic">

                    <div className="education-major">
                      <EducationIcon />

                      <span>
                        {item.degree}
                        {item.major ? ` - ${item.major}` : ""}
                      </span>
                    </div>

                    {item.gpa && (
                      <span className="education-gpa">
                        IPK {String(item.gpa).replace(".", ",")}
                      </span>
                    )}

                  </div>

                  {/* DESCRIPTION */}
                  <p className="education-description">
                    {item.description ||
                      "Selama menempuh pendidikan vokasi diploma tiga fokus mendalam pada bidang UI/UX Design dan Pemrograman Game. Saya mempelajari perancangan antarmuka aplikasi mobile dan web menggunakan Figma, mulai dari wireframing, UI design, hingga prototyping dengan memperhatikan kebutuhan dan pengalaman pengguna. Selain itu, saya juga mengeksplorasi pengembangan game melalui pemrograman dan implementasi elemen interaktif untuk menciptakan pengalaman digital yang menarik."}
                  </p>

                </article>
              ))}

            </div>
          ) : (
            <div className="education-empty">
              <h3>Riwayat pendidikan belum tersedia.</h3>
              <p>
                Informasi pendidikan akan ditampilkan di sini.
              </p>
            </div>
          )}

        </div>
      </section>
    </>
  );
}
