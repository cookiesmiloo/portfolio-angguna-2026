
import { useEffect, useState } from "react";

export const sectionIds = [
  "home",
  "about",
  "portfolio",
  "experience",
  "education",
  "certifications",
  "contact",
] as const;

export type SectionId = (typeof sectionIds)[number];

function isSectionId(value: string): value is SectionId {
  return sectionIds.includes(value as SectionId);
}

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState<SectionId>(() => {
    const hash = window.location.hash.slice(1);
    return isSectionId(hash) ? hash : "home";
  });

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => b.intersectionRatio - a.intersectionRatio
          );

        const visibleId = visibleSections[0]?.target.id;

        if (!visibleId || !isSectionId(visibleId)) return;

        setActiveSection(visibleId);

        if (window.location.hash !== `#${visibleId}`) {
          window.history.replaceState(null, "", `#${visibleId}`);
        }
      },
      {
        rootMargin: "-18% 0px -65% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    const navigateToHash = () => {
      const hash = window.location.hash.slice(1);
      const target = isSectionId(hash) ? hash : "home";

      setActiveSection(target);

      document
        .getElementById(target)
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    };

    const initialHash = window.location.hash.slice(1);

    if (isSectionId(initialHash)) {
      requestAnimationFrame(() => {
        document
          .getElementById(initialHash)
          ?.scrollIntoView({
            block: "start",
          });
      });
    }

    window.addEventListener("hashchange", navigateToHash);
    window.addEventListener("popstate", navigateToHash);

    return () => {
      observer.disconnect();

      window.removeEventListener("hashchange", navigateToHash);
      window.removeEventListener("popstate", navigateToHash);
    };
  }, []);

  return { activeSection };
}

