"use client";

import type React from "react";
import { useEffect, useState } from "react";
import styles from "./aboutWidgets.module.scss";

export interface AboutTocSection {
  id: string;
  label: string;
}

export function AboutScrollSpyToc({
  sections,
}: {
  sections: AboutTocSection[];
}) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");

  useEffect(() => {
    if (sections.length === 0) return;

    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleIds = new Set<string>();
    const order = sections.map((s) => s.id);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) {
            visibleIds.add(id);
          } else {
            visibleIds.delete(id);
          }
        }

        if (visibleIds.size > 0) {
          const firstVisible = order.find((id) => visibleIds.has(id));
          if (firstVisible) {
            setActiveId(firstVisible);
          }
        }
      },
      {
        rootMargin: "-28% 0px -60% 0px",
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
    };
  }, [sections]);

  if (sections.length === 0) {
    return null;
  }

  const handleClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    setActiveId(id);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    target.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });

    if (window.history?.replaceState) {
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <nav className={styles.tocNav} aria-label="On this page">
      <p className={styles.tocEyebrow}>On this page</p>
      <ul className={styles.tocList}>
        {sections.map((section) => {
          const isActive = activeId === section.id;
          return (
            <li key={section.id} className={styles.tocItem}>
              <a
                href={`#${section.id}`}
                onClick={(event) => handleClick(event, section.id)}
                aria-current={isActive ? "location" : undefined}
                className={
                  isActive
                    ? `${styles.tocLink} ${styles.tocLinkActive}`
                    : styles.tocLink
                }
              >
                {section.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
