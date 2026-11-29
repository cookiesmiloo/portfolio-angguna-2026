
import { useState } from "react";

type ExperienceItem = {
  id: number;
  category: string;
  position: string;
  company: string;
  period: string;
  duration: string;
  location: string;
  logo: string;
  logoAlt: string;
  description: string;
  contributions: string[];
};

const experiences: ExperienceItem[] = [
  {
    id: 1,
    category: "Professional Experience",
    position: "UI/UX Design Intern",
    company: "PT Nusantara Global Inovasi (NGI)",
    period: "Agustus 2025 – Desember 2025",
    duration: "5 bulan",
    location: "Semarang, Jawa Tengah, Indonesia",
    logo: "/assets/logo-ngi.png",
    logoAlt: "Logo PT Nusantara Global Inovasi",
    description:
      "Berkontribusi dalam pengembangan desain UI/UX aplikasi eTicketing dan Passenger Information System (PIS) dengan memperhatikan kebutuhan pengguna serta mendukung peningkatan pengalaman digital produk.",
    contributions: [
      "Berkontribusi dalam desain dan perbaikan antarmuka aplikasi eTicketing dan Passenger Information System (PIS) untuk mendukung pengalaman digital yang berorientasi pada pengguna.",
      "Merancang banner aplikasi dan aset visual pendukung untuk mengomunikasikan fitur produk serta meningkatkan tampilan visual aplikasi.",
      "Mengembangkan dan menyempurnakan desain UI serta prototipe menggunakan Figma untuk mendukung eksplorasi desain dan pengembangan produk.",
    ],
  },

  {
    id: 2,
    category: "Organizational Experience",
    position: "Penasihat Bidang Kaderisasi",
    company: "Himpunan Mahasiswa Elektro POLINES",
    period: "Mei 2025 – Mei 2026",
    duration: "1 tahun 1 bulan",
    location: "Politeknik Negeri Semarang",
    logo: "/assets/logo-hme.png",
    logoAlt: "Logo Himpunan Mahasiswa Elektro POLINES",
    description:
      "Berperan sebagai penasihat bidang kaderisasi dengan tanggung jawab mengawasi, mengevaluasi, dan memberikan arahan terhadap kinerja sumber daya manusia serta keberlangsungan program kerja organisasi.",
    contributions: [
      "Mengawasi dan mengevaluasi kinerja 7 orang anggota bidang kaderisasi serta memberikan solusi untuk mendukung peningkatan kualitas organisasi.",
      "Berkoordinasi dengan 7 orang anggota bidang kaderisasi dalam pelaksanaan program kerja dan agenda kegiatan organisasi.",
      "Menjadi penghubung komunikasi dengan alumni dan demisioner, khususnya Jurusan Teknik Elektro, untuk menjaga hubungan organisasi yang berkelanjutan.",
    ],
  },

  {
    id: 3,
    category: "Organizational Experience",
    position: "Staff Bidang Kaderisasi",
    company: "Himpunan Mahasiswa Elektro POLINES",
    period: "Mei 2024 – Mei 2025",
    duration: "1 tahun 1 bulan",
    location: "Politeknik Negeri Semarang",
    logo: "/assets/logo-hme.png",
    logoAlt: "Logo Himpunan Mahasiswa Elektro POLINES",
    description:
      "Berperan dalam mendukung pelaksanaan kegiatan pengkaderan dan pengembangan anggota untuk meningkatkan kualitas, loyalitas, serta keaktifan kader dalam organisasi.",
    contributions: [
      "Mendukung perencanaan dan pelaksanaan kegiatan kaderisasi serta pengembangan anggota organisasi.",
      "Berkoordinasi dengan pengurus dan anggota untuk memastikan program kerja berjalan sesuai tujuan.",
      "Berkontribusi dalam menjaga keaktifan, motivasi, dan keterlibatan anggota serta mengikuti proses evaluasi dan pengembangan anggota.",
    ],
  },
];

// Logo instansi
function ExperienceLogo({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="experience-logo">
      {!imageError ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="experience-logo-fallback">
          {alt.includes("Nusantara") ? "NGI" : "HME"}
        </div>
      )}
    </div>
  );
}

// Ikon kalender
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

// Ikon lokasi
function LocationIcon() {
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
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

// Ikon checklist
function CheckIcon() {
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
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 2.5 2.5L16 9" />
    </svg>
  );
}

function ExperienceCard({
  experience,
}: {
  experience: ExperienceItem;
}) {
  return (
    <article className="experience-card">
      <div className="experience-card-header">
        <ExperienceLogo
          src={experience.logo}
          alt={experience.logoAlt}
        />

        <div className="experience-header-info">
          <div className="experience-meta">
            <span className="experience-period">
              <CalendarIcon />
              {experience.period}
            </span>

            <span className="experience-duration">
              {experience.duration}
            </span>
          </div>

          <div className="experience-location">
            <LocationIcon />
            <span>{experience.location}</span>
          </div>

          <h3 className="experience-position">
            {experience.position}
          </h3>

          <p className="experience-company">
            {experience.company}
          </p>
        </div>
      </div>

      <p className="experience-description">
        {experience.description}
      </p>

      <div className="experience-contributions">
        <h4>Kontribusi &amp; Tanggung Jawab:</h4>

        <ul>
          {experience.contributions.map((item, index) => (
            <li key={index}>
              <span className="experience-check">
                <CheckIcon />
              </span>

              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Experience() {
  const professionalExperiences = experiences.filter(
    (item) => item.category === "Professional Experience"
  );

  const organizationalExperiences = experiences.filter(
    (item) => item.category === "Organizational Experience"
  );

  return (
    <>
      <style>{`
        .experience-section {
          --exp-accent: #d94f83;
          --exp-accent-dark: #c83f73;
          --exp-accent-soft: #fceaf1;
          --exp-background: #ffffff;
          --exp-card: #ffffff;
          --exp-card-border: #f0dce5;
          --exp-text: #272e35;
          --exp-muted: #737b8c;
          --exp-inner: #fff8fb;
          --exp-inner-border: #f1e1e8;

          background: var(--exp-background);
          color: var(--exp-text);
          padding: 90px 24px;
          width: 100%;
          box-sizing: border-box;
          transition: background 0.3s ease, color 0.3s ease;
        }

        html.dark .experience-section,
        body.dark .experience-section,
        html[data-theme="dark"] .experience-section,
        body[data-theme="dark"] .experience-section {
          --exp-accent: #f28bb3;
          --exp-accent-dark: #ff9ec1;
          --exp-accent-soft: #493044;
          --exp-background: #211923;
          --exp-card: #2b202c;
          --exp-card-border: #483447;
          --exp-text: #f5eff5;
          --exp-muted: #c0b4c2;
          --exp-inner: #332635;
          --exp-inner-border: #493649;
        }

        .experience-container {
          max-width: 1460px;
          margin: 0 auto;
        }

        .experience-heading {
          text-align: center;
          margin-bottom: 48px;
        }

        .experience-heading h2 {
          color: var(--exp-text);
          font-size: clamp(30px, 4vw, 42px);
          font-weight: 750;
          margin: 0 0 12px;
          letter-spacing: -1px;
        }

        .experience-heading h2 span {
          color: var(--exp-accent);
        }

        .experience-heading p {
          color: var(--exp-muted);
          font-size: 16px;
          line-height: 1.7;
          margin: 0 auto;
          max-width: 650px;
        }

        .experience-category {
          margin-bottom: 52px;
        }

        .experience-category:last-child {
          margin-bottom: 0;
        }

        .experience-category-title {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
        }

        .experience-category-title h3 {
          font-size: 20px;
          font-weight: 700;
          color: var(--exp-text);
          margin: 0;
        }

        .experience-category-title::after {
          content: "";
          height: 1px;
          flex: 1;
          background: var(--exp-card-border);
        }

        .experience-category-dot {
          width: 9px;
          height: 9px;
          flex-shrink: 0;
          border-radius: 50%;
          background: var(--exp-accent);
          box-shadow: 0 0 0 5px var(--exp-accent-soft);
        }

        .experience-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 28px;
          align-items: stretch;
        }

        .experience-card {
          min-width: 0;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          padding: 30px 32px;
          border: 1px solid var(--exp-card-border);
          border-radius: 24px;
          background: var(--exp-card);
          box-shadow: 0 8px 24px rgba(35, 25, 35, 0.055);
          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease,
            background 0.3s ease,
            border-color 0.3s ease;
        }

        .experience-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 30px rgba(35, 25, 35, 0.09);
        }

        .experience-card-header {
          display: flex;
          align-items: flex-start;
          gap: 20px;
        }

        .experience-logo {
          width: 68px;
          height: 68px;
          min-width: 68px;
          border-radius: 15px;
          background: #ffffff;
          border: 1px solid #e5e5e9;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 8px;
          box-sizing: border-box;
          overflow: hidden;
        }

        .experience-logo img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .experience-logo-fallback {
          color: #d94f83;
          font-size: 15px;
          font-weight: 800;
        }

        .experience-header-info {
          flex: 1;
          min-width: 0;
        }

        .experience-meta {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 12px;
        }

        .experience-period {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--exp-accent-dark);
          font-size: 15px;
          font-weight: 600;
        }

        .experience-period svg,
        .experience-location svg {
          width: 17px;
          height: 17px;
          flex-shrink: 0;
        }

        .experience-duration {
          color: var(--exp-muted);
          font-size: 14px;
        }

        .experience-duration::before {
          content: "•";
          margin-right: 10px;
        }

        .experience-location {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--exp-muted);
          font-size: 14px;
          margin-bottom: 12px;
        }

        .experience-position {
          font-size: 22px;
          line-height: 1.35;
          font-weight: 750;
          letter-spacing: -0.4px;
          color: var(--exp-text);
          margin: 0 0 7px;
        }

        .experience-company {
          font-size: 17px;
          font-weight: 500;
          color: var(--exp-accent-dark);
          line-height: 1.5;
          margin: 0;
        }

        .experience-description {
          color: var(--exp-muted);
          font-size: 15.5px;
          line-height: 1.8;
          margin: 26px 0 22px;
        }

        .experience-contributions {
          background: var(--exp-inner);
          border: 1px solid var(--exp-inner-border);
          border-radius: 17px;
          padding: 22px 20px;
          margin-top: auto;
          transition: background 0.3s ease;
        }

        .experience-contributions h4 {
          color: var(--exp-text);
          font-size: 14px;
          font-weight: 750;
          margin: 0 0 16px;
          letter-spacing: 0.2px;
        }

        .experience-contributions ul {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 13px;
        }

        .experience-contributions li {
          display: flex;
          align-items: flex-start;
          gap: 11px;
          color: var(--exp-muted);
          font-size: 14.5px;
          line-height: 1.7;
        }

        .experience-check {
          color: var(--exp-accent-dark);
          flex-shrink: 0;
          display: flex;
          margin-top: 3px;
        }

        .experience-check svg {
          width: 18px;
          height: 18px;
        }

        @media (max-width: 900px) {
          .experience-grid {
            grid-template-columns: 1fr;
            gap: 22px;
          }

          .experience-section {
            padding: 70px 22px;
          }
        }

        @media (max-width: 520px) {
          .experience-section {
            padding: 60px 16px;
          }

          .experience-heading {
            margin-bottom: 36px;
          }

          .experience-heading h2 {
            font-size: 30px;
          }

          .experience-heading p {
            font-size: 14px;
          }

          .experience-category {
            margin-bottom: 38px;
          }

          .experience-category-title h3 {
            font-size: 17px;
          }

          .experience-card {
            padding: 22px 18px;
            border-radius: 19px;
          }

          .experience-card-header {
            gap: 13px;
          }

          .experience-logo {
            width: 54px;
            height: 54px;
            min-width: 54px;
            padding: 6px;
          }

          .experience-period {
            font-size: 12px;
          }

          .experience-duration {
            font-size: 12px;
          }

          .experience-location {
            font-size: 12px;
          }

          .experience-position {
            font-size: 18px;
          }

          .experience-company {
            font-size: 14px;
          }

          .experience-description {
            font-size: 14px;
            margin: 22px 0 18px;
          }

          .experience-contributions {
            padding: 18px 15px;
          }

          .experience-contributions h4 {
            font-size: 12px;
          }

          .experience-contributions li {
            font-size: 13px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .experience-card,
          .experience-section {
            transition: none;
          }

          .experience-card:hover {
            transform: none;
          }
        }
      `}</style>

      <section
        id="experience"
        className="experience-section"
      >
        <div className="experience-container">
          <div className="experience-heading">
            <h2>
              Pengalaman <span> &amp; Perjalanan</span>
            </h2>

            <p>
              Pengalaman profesional dan organisasi yang
              membentuk kemampuan, keterampilan, serta
              perjalanan pengembangan diri saya.
            </p>
          </div>

          {/* PROFESSIONAL EXPERIENCE - TAMPIL PERTAMA */}
          <div className="experience-category">
            <div className="experience-category-title">
              <span className="experience-category-dot" />
              <h3>Professional Experience</h3>
            </div>

            <div className="experience-grid">
              {professionalExperiences.map((experience) => (
                <ExperienceCard
                  key={experience.id}
                  experience={experience}
                />
              ))}
            </div>
          </div>

          {/* ORGANIZATIONAL EXPERIENCE - TAMPIL KEDUA */}
          <div className="experience-category">
            <div className="experience-category-title">
              <span className="experience-category-dot" />
              <h3>Organizational Experience</h3>
            </div>

            <div className="experience-grid">
              {organizationalExperiences.map((experience) => (
                <ExperienceCard
                  key={experience.id}
                  experience={experience}
                />
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
