
import { useState, type ReactNode } from "react";
import { portfolioData } from "../data/portfolioData";

import {
  Mail,
  ArrowUpRight,
  PanelsTopLeft,
  Search,
  Workflow,
  Wrench,
  Code2,
} from "lucide-react";

import {
  FaLinkedin,
} from "react-icons/fa";

import {
  SiDribbble,
  SiWhatsapp,
  SiInstagram,
  SiGithub,
} from "react-icons/si";

// ==========================================
// SOCIAL MEDIA ICONS
// ==========================================

const socialIcons: Record<string, ReactNode> = {
  linkedin: <FaLinkedin aria-hidden="true" />,
  dribbble: <SiDribbble aria-hidden="true" />,
  whatsapp: <SiWhatsapp aria-hidden="true" />,
  email: <Mail aria-hidden="true" />,
  gmail: <Mail aria-hidden="true" />,
  instagram: <SiInstagram aria-hidden="true" />,
  github: <SiGithub aria-hidden="true" />,
};

// ==========================================
// SPECIALIZATION ICONS
// ==========================================

const specializationIcons: Record<string, ReactNode> = {
  design: <PanelsTopLeft aria-hidden="true" />,
  research: <Search aria-hidden="true" />,
  process: <Workflow aria-hidden="true" />,
  tools: <Wrench aria-hidden="true" />,
  code: <Code2 aria-hidden="true" />,
};

// ==========================================
// ABOUT SECTION
// ==========================================

export function About() {
  const [copied, setCopied] = useState(false);

  // PORTFOLIO DATA
  const email = portfolioData.email ?? "";

  const techStack = portfolioData.techStack ?? [];

  const contributions =
    portfolioData.professionalContributions ?? [];

  const socialLinks = portfolioData.socialLinks ?? [];

  // ==========================================
  // COPY EMAIL FUNCTION
  // ==========================================

  const handleCopyEmail = async () => {
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);

    } catch (error) {
      console.error("Gagal menyalin email:", error);
      setCopied(false);
    }
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <section
      className="portfolio-section page-section about-section"
      id="about"
    >
      <div className="container">

        {/* ======================================
            SECTION HEADING
        ====================================== */}

        <div className="about-heading">
          <span>TENTANG SAYA</span>
        </div>

        {/* ======================================
            PROFILE & CONTACT
        ====================================== */}

        <div className="about-grid">

          {/* PROFILE SUMMARY */}

          <article className="about-info-card">

            <h3 className="about-card-title">
              <span className="about-title-line" />
              Ringkasan Profil
            </h3>

            <p className="about-description">
              {portfolioData.about}
            </p>

          </article>

          {/* CONTACT INFORMATION */}

          <article className="about-info-card contact-info-card">

            <h3 className="about-card-title">
              <span className="about-title-line coral" />
              Mari Terkoneksi
            </h3>

            <p className="about-description">
              Saya terbuka untuk berdiskusi soal proyek desain,
              bertukar ide, atau membahas peluang kerja di bidang
              UI/UX. Kalau tertarik, silakan hubungi saya lewat
              salah satu kanal jaringan di bawah ini:
            </p>

            {/* SOCIAL MEDIA LINKS */}

            <div className="about-social-links">

              {socialLinks.map((social) => {
                const socialLabel = social.label
                  .trim()
                  .toLowerCase();

                const icon =
                  socialIcons[socialLabel] ?? (
                    <ArrowUpRight aria-hidden="true" />
                  );

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="about-social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                  >
                    {icon}
                  </a>
                );
              })}

            </div>

            {/* EMAIL BOX */}

            <div className="about-email-box">

              <div className="about-email-content">

                <span>EMAIL LANGSUNG</span>

                <strong>
                  {email || "Tambahkan alamat email"}
                </strong>

              </div>

              <button
                type="button"
                className="about-copy-button"
                onClick={handleCopyEmail}
                disabled={!email}
                aria-label={
                  copied
                    ? "Email berhasil disalin"
                    : "Salin alamat email"
                }
              >
                <span aria-hidden="true">
                  {copied ? "✓" : "▢"}
                </span>

                {copied ? "Tersalin" : "Salin"}
              </button>

            </div>

          </article>

        </div>

        {/* ======================================
            SPECIALIZATION & CONTRIBUTIONS
        ====================================== */}

        <section className="about-expertise-section">

          <div className="expertise-grid">

            {/* ==================================
                LEFT: SPECIALIZATION
            ================================== */}

            <article className="expertise-card">

              <h3 className="expertise-card-title">
                <span className="expertise-title-line" />
                Spesialisasi & Tech Stack Inti
              </h3>

              <div className="specialization-list">

                {techStack.map((category) => (

                  <div
                    className="specialization-item"
                    key={category.title}
                  >

                    <h4 className="specialization-heading">

                      <span className="specialization-icon">
                        {specializationIcons[category.icon] ?? (
                          <Code2 aria-hidden="true" />
                        )}
                      </span>

                      {category.title}

                    </h4>

                    <div className="skill-tags">

                      {category.skills.map((skill) => (

                        <span
                          className="skill-tag"
                          key={skill}
                        >
                          {skill}
                        </span>

                      ))}

                    </div>

                  </div>

                ))}

              </div>

            </article>

            {/* ==================================
                RIGHT: PROFESSIONAL CONTRIBUTIONS
            ================================== */}

            <article className="expertise-card contribution-card">

              <h3 className="expertise-card-title">
                <span className="expertise-title-line green" />
                Kontribusi Profesional
              </h3>

              <div className="contribution-list">

                {contributions.map((item) => (

                  <div
                    className="contribution-item"
                    key={item.title}
                  >

                    <span className="contribution-check">
                      ✓
                    </span>

                    <div className="contribution-content">

                      <h4>
                        {item.title}
                      </h4>

                      <p>
                        {item.description}
                      </p>

                    </div>

                  </div>

                ))}

              </div>

            </article>

          </div>

        </section>

      </div>
    </section>
  );
}
