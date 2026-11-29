
import { SectionHeading } from "../components/SectionHeading";

// Data Sertifikat
const certifications = [
  {
    title: "MikroTik Certified Network Associate (MTCNA)",
    organization: "MikroTik",
    issueDate: "2026",
    certificateNumber: "2602NA5678",
    validUntil: "25 Februari 2029",
    category: "SERTIFIKASI",
    credentialUrl: "/assets/sertifikat-mikrotik.pdf",
    image: "/assets/sertifikat-mikrotik.jpg",
  },

  {
    title: "UI UX Research and Design",
    organization: "MySkill",
    issueDate: "2026",
    certificateNumber: "MS-20261030-FdH39t5enfVNkfzDQYIn",
    validUntil: null,
    category: "PELATIHAN",
    credentialUrl: "/assets/User Experience Research.pdf",
    image: "/assets/User Experience Research.jpg",
  },

  {
    title: "UI/UX Design Intern",
    organization: "PT Nusantara Global Inovasi",
    issueDate: "2025",
    certificateNumber: null,
    validUntil: null,
    category: "MAGANG",
    credentialUrl: "/assets/Sertifikat Magang.pdf",
    image: "/assets/sertifikat-magang.png",
  },

  {
    title: "Staff Bidang Kaderisasi",
    organization: "Himpunan Mahasiswa Elektro POLINES",
    issueDate: "2024 - 2025",
    certificateNumber: null,
    validUntil: null,
    category: "ORGANISASI",
    credentialUrl: "/assets/Staff Bidang Kaderisasi.pdf",
    image: "/assets/Staff Bidang Kaderisasi.png",
  },
];

// Tambahkan sertifikat lainnya di sini

export function Certifications() {
  return (
    <section
      aria-labelledby="certifications-title"
      className="page-section certifications-section"
      id="certifications"
    >
      <div className="container">

        {/* Heading */}
        <div className="certifications-heading">
          <SectionHeading
            id="certifications-title"
            eyebrow="Sertifikasi & Pelatihan"
            title="Belajar adalah proses berkelanjutan."
            description="Sertifikasi dan pencapaian profesional yang mendukung perjalanan serta pengembangan kompetensi saya."
          />
        </div>

        {/* Certificate Cards */}
        {certifications.length > 0 ? (
          <div className="certificate-grid">

            {certifications.map((certificate) => (
              <article
                className="certificate-card"
                key={`${certificate.title}-${certificate.organization}`}
              >

                {/* Certificate Preview */}
                <div className="certificate-image-wrapper">

                  {certificate.image ? (
                    <img
                      src={certificate.image}
                      alt={`Sertifikat ${certificate.title}`}
                      loading="lazy"
                    />
                  ) : (
                    <div className="certificate-placeholder">
                      <span aria-hidden="true">✳</span>
                      <p>Preview Sertifikat</p>
                    </div>
                  )}

                  {/* Year Badge */}
                  {certificate.issueDate && (
                    <span className="certificate-year">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect
                          x="3"
                          y="5"
                          width="18"
                          height="16"
                          rx="2"
                        />
                        <path d="M16 3v4M8 3v4M3 11h18" />
                      </svg>

                      {certificate.issueDate}
                    </span>
                  )}

                </div>

                {/* Certificate Details */}
                <div className="certificate-body">

                  <h3>{certificate.title}</h3>

                  <p className="certificate-organization">
                    {certificate.organization}
                  </p>

                  {certificate.certificateNumber && (
                    <p className="certificate-detail">
                      No. Sertifikat: {certificate.certificateNumber}
                    </p>
                  )}

                  {certificate.validUntil && (
                    <p className="certificate-detail">
                      Berlaku hingga {certificate.validUntil}
                    </p>
                  )}

                  {/* Category */}
                  {certificate.category && (
                    <span className="certificate-category">
                      {certificate.category}
                    </span>
                  )}

                  {/* PDF Link */}
                  {certificate.credentialUrl && (
                    <div className="certificate-footer">
                      <a
                        href={certificate.credentialUrl}
                        className="certificate-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Lihat Sertifikat (PDF)
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  )}

                </div>
              </article>
            ))}

          </div>
        ) : (
          <div className="empty-state certificate-empty">
            <span aria-hidden="true">✳</span>

            <div>
              <h3>Belum ada sertifikasi yang ditampilkan.</h3>
              <p>
                Sertifikasi dan pencapaian profesional akan
                ditampilkan di bagian ini.
              </p>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
