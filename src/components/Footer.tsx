import { portfolioData } from "../data/portfolioData";

export function Footer() {
  const skills = [
    {
      title: "UX Research & Strategy",
      items: [
        "UX Research",
        "User Flow",
        "Information Architecture",
      ],
    },
    {
      title: "UI Design",
      items: [
        "Wireframing",
        "UI Design",
        "Responsive Design",
        "Design Systems",
        "Interactive Prototyping",
      ],
    },
    {
      title: "Exploring AI-Assisted Design",
      items: [
        "Figma Agents",
        "Product Requirements",
        "Functional Prototype",
      ],
    },
  ];

  const navigation = [
    {
      label: "Beranda",
      href: "#home",
    },
    {
      label: "Tentang Saya",
      href: "#about",
    },
    {
      label: "Portfolio",
      href: "#portfolio",
    },
    {
      label: "Pengalaman",
      href: "#experience",
    },
    {
      label: "Pendidikan",
      href: "#education",
    },
    {
      label: "Sertifikasi",
      href: "#certifications",
    },
  ];

  return (
    <footer className="site-footer">
      <div className="container footer-grid">

        
{/* BRAND AND PROFILE */}
<div className="footer-brand">

  {/* Logo / Nama */}
  <a
    aria-label={`${portfolioData.name}, kembali ke beranda`}
    className="footer-wordmark"
    href="#home"
  >
    <span>{portfolioData.name}</span>
  </a>

  {/* Deskripsi */}
  <p className="footer-description">
    Merancang pengalaman digital yang intuitif, fungsional, dan berorientasi pada kebutuhan pengguna. Terbuka untuk peluang di bidang UI/UX Design.
  </p>

  {/* Informasi Kontak */}
  <div className="footer-contact-info">

    {/* Email */}
    <a
      href="mailto:anggunatafaida10@gmail.com"
      className="footer-contact-item"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>

      <span>anggunatafaida10@gmail.com</span>
    </a>

    {/* Domisili */}
    <div className="footer-contact-item">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>

      <span>Semarang, Jawa Tengah, Indonesia</span>
    </div>
  </div>
</div>


        {/* SKILL CATEGORIES */}
        <div className="footer-skills">
          <h3 className="footer-column-title">
            Kategori Keahlian
          </h3>

          <div className="footer-skill-groups">
            {skills.map((group) => (
              <div
                className="footer-skill-group"
                key={group.title}
              >
                <h4>{group.title}</h4>

                <ul>
                  {group.items.map((skill) => (
                    <li key={skill}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* PAGE NAVIGATION */}
        <div className="footer-navigation">
          <h3 className="footer-column-title">
            Navigasi Halaman
          </h3>

          <nav aria-label="Navigasi footer">
            <ul className="footer-nav-list">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} {portfolioData.name}
        </p>

        <p>

        </p>
      </div>
    </footer>
  );
}
