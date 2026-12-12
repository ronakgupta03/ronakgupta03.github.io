"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { workSections, type WorkProject } from "@/resources/workProjects";
import styles from "./WorkCatalog.module.scss";

export function WorkCatalog() {
  const allProjectIds = useMemo(
    () => workSections.flatMap((section) => section.projects.map((p) => p.id)),
    [],
  );

  const [activeId, setActiveId] = useState<string>(allProjectIds[0] ?? "");
  const [openCards, setOpenCards] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const elements = allProjectIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleMap = new Map<string, IntersectionObserverEntry>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry);
          } else {
            visibleMap.delete(entry.target.id);
          }
        }

        if (visibleMap.size > 0) {
          const ordered = allProjectIds.filter((id) => visibleMap.has(id));
          if (ordered.length > 0) {
            setActiveId(ordered[0]);
          }
        }
      },
      {
        rootMargin: "-96px 0px -55% 0px",
        threshold: [0, 0.25],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [allProjectIds]);

  const toggleDetails = (id: string) => {
    setOpenCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderThumb = (project: WorkProject, eager: boolean) => {
    const imgEl = (
      <img
        src={project.image}
        alt={`${project.title} preview`}
        width={448}
        height={252}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    );

    if (project.slug) {
      return (
        <Link
          href={`/work/${project.slug}`}
          className={styles.pjThumb}
          aria-label={`Read ${project.title} case study`}
        >
          {imgEl}
        </Link>
      );
    }

    const externalHref = project.liveUrl ?? project.sourceUrl;
    if (externalHref) {
      return (
        <a
          href={externalHref}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.pjThumb}
          aria-label={`Open ${project.title}`}
        >
          {imgEl}
        </a>
      );
    }

    return <div className={styles.pjThumb}>{imgEl}</div>;
  };

  let projectCounter = 0;

  return (
    <div className={styles.pjPage}>
      <div className={styles.pjInner}>
        <header className={styles.pjHeader}>
          <h1 className={styles.pjHeading}>Projects</h1>
          <p className={styles.pjLead}>
            Systems, local AI tooling, networking utilities, and hardware experiments built from
            first principles to understand what happens beneath the abstractions.
          </p>
        </header>

        <div className={styles.pjLayout}>
          {/* Left Sticky Sidebar Nav */}
          <nav className={styles.pjNav} aria-label="Projects directory">
            <p className={styles.pjNavLabel}>On this page</p>
            <div className={styles.pjNavGroups}>
              {workSections.map((section) => (
                <div key={section.id} className={styles.pjNavGroup}>
                  <a href={`#${section.id}`} className={styles.pjNavHead}>
                    {section.title}
                  </a>
                  <ul className={styles.pjNavList}>
                    {section.projects.map((project) => {
                      const isActive = activeId === project.id;
                      return (
                        <li key={project.id}>
                          <a
                            href={`#${project.id}`}
                            onClick={() => setActiveId(project.id)}
                            aria-current={isActive ? "location" : undefined}
                            className={`${styles.pjNavLink} ${
                              isActive ? styles.pjNavLinkActive : ""
                            }`}
                          >
                            {project.shortTitle ?? project.title}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </nav>

          {/* Main 760px Content Column */}
          <div className={styles.pjContent}>
            {workSections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className={styles.pjSection}
                aria-labelledby={`section-${section.id}`}
              >
                <div className={styles.pjSectionHeader}>
                  <h2 id={`section-${section.id}`} className={styles.pjSectionTitle}>
                    {section.title}
                  </h2>
                  <p className={styles.pjSectionSub}>{section.subtitle}</p>
                </div>

                <div className={styles.pjCards}>
                  {section.projects.map((project) => {
                    const isOpen = Boolean(openCards[project.id]);
                    const isEager = projectCounter < 2;
                    projectCounter += 1;

                    return (
                      <article
                        key={project.id}
                        id={project.id}
                        className={`${styles.pjCard} ${isOpen ? styles.pjCardOpen : ""}`}
                      >
                        <div className={styles.pjTop}>
                          {renderThumb(project, isEager)}

                          <div className={styles.pjInfo}>
                            <p className={styles.pjMeta}>
                              <span>{project.date}</span>
                              {project.status && (
                                <>
                                  <span className={styles.pjMetaSep} aria-hidden="true">
                                    ·
                                  </span>
                                  <span className={styles.pjStatus}>{project.status}</span>
                                </>
                              )}
                              <span className={styles.pjMetaSep} aria-hidden="true">
                                ·
                              </span>
                              <span>{project.stack}</span>
                            </p>

                            <h3 className={styles.pjTitle}>
                              {project.slug ? (
                                <Link href={`/work/${project.slug}`} className={styles.pjTitleLink}>
                                  {project.title}
                                </Link>
                              ) : (
                                project.title
                              )}
                            </h3>

                            <p className={styles.pjSummary}>{project.summary}</p>

                            {project.result && (
                              <p className={styles.pjResult}>
                                <span className={styles.pjResultLabel}>Outcome</span>
                                {project.result}
                              </p>
                            )}

                            <div className={styles.pjLinks}>
                              {project.sourceUrl && (
                                <a
                                  href={project.sourceUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={styles.pjActionLink}
                                >
                                  Source <span aria-hidden="true">↗</span>
                                </a>
                              )}

                              {project.slug && (
                                <Link href={`/work/${project.slug}`} className={styles.pjActionLink}>
                                  Case study <span aria-hidden="true">→</span>
                                </Link>
                              )}

                              {project.liveUrl && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={styles.pjActionLink}
                                >
                                  {project.liveLabel ?? "Visit website"}{" "}
                                  <span aria-hidden="true">↗</span>
                                </a>
                              )}

                              {project.details.length > 0 && (
                                <button
                                  type="button"
                                  onClick={() => toggleDetails(project.id)}
                                  aria-expanded={isOpen}
                                  aria-controls={`details-${project.id}`}
                                  className={`${styles.pjToggle} ${
                                    isOpen ? styles.pjToggleOpen : ""
                                  }`}
                                >
                                  <span>{isOpen ? "Hide details" : "Details"}</span>
                                  <span
                                    aria-hidden="true"
                                    className={`${styles.pjChev} ${
                                      isOpen ? styles.pjChevOpen : ""
                                    }`}
                                  />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>

                        {project.details.length > 0 && (
                          <div
                            id={`details-${project.id}`}
                            className={`${styles.pjCollapse} ${
                              isOpen ? styles.pjCollapseOpen : ""
                            }`}
                          >
                            <div className={styles.pjCollapseInner}>
                              <div className={styles.pjBody}>
                                <h4 className={styles.pjBodyHeading}>Architecture &amp; highlights</h4>
                                <ul className={styles.pjDetailsList}>
                                  {project.details.map((item) => (
                                    <li key={item} className={styles.pjDetailsItem}>
                                      <span className={styles.pjBullet} aria-hidden="true">
                                        ▸
                                      </span>
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          {/* Right spacer column keeps main 760px column optically centered */}
          <div aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
