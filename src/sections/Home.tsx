
import { portfolioData } from "../data/portfolioData";
import { Send, BriefcaseBusiness, ArrowRight } from "lucide-react";

export function Home() {
  return (
    <section
      aria-labelledby="home-title"
      className="hero page-section"
      id="home"
    >
      <div className="container hero-grid">

        {/* HERO INTRODUCTION */}
        <div className="hero-copy">
          <span className="role-badge">
            <span className="status-dot" />
            INFORMATICS & UI/UX DESIGN
          </span>

          <h1 id="home-title">
            {portfolioData.name}
          </h1>

          <p className="hero-intro">
            Halo, saya{" "}
            {portfolioData.introduction}
          </p>

          <div className="button-row">
            <a
              className="button button-primary"
              href="#portfolio"
            >
              <BriefcaseBusiness size={20} strokeWidth={2} />
              Lihat Portfolio
              <ArrowRight size={20} strokeWidth={2} />
            </a>
          </div>
        </div>

        {/* PROFILE PHOTO */}
        <figure className="profile-figure">
          <div className="portrait-frame">
            <img
              src={portfolioData.profileImage}
              alt={portfolioData.profileImageAlt}
              fetchPriority="high"
            />
          </div>
        </figure>

      </div>
    </section>
  );
}
