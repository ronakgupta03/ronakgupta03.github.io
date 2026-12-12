import Link from "next/link";
import { Meta, Schema } from "@once-ui-system/core";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { HiArrowUpRight, HiEnvelope, HiOutlineDocument } from "react-icons/hi2";
import { about, baseURL, home, person, social } from "@/resources";
import { homeV2 } from "@/resources/content";
import { HomeHeroCompanionGate } from "@/components/HomeHeroCompanionGate";
import {
  BusinessCard3D,
  CodeforcesChart,
  CodeforcesHeatmap,
  CodolioCard,
  GitHubActivity,
  TerminalWindow,
} from "@/components/kryoton-features";
import styles from "./page.module.scss";

export async function generateMetadata() {
  return Meta.generate({
    title: home.title,
    description: home.description,
    baseURL: baseURL,
    path: home.path,
    image: home.image,
  });
}

export default function Home() {
  const githubLink = social.find((item) => item.icon === "github")?.link ?? "https://github.com/ronakgupta03";
  const linkedinLink = social.find((item) => item.icon === "linkedin")?.link ?? "https://www.linkedin.com/in/ronak-gupta-760563215/";
  const emailLink = social.find((item) => item.icon === "email")?.link ?? `mailto:${person.email}`;

  return (
    <div className={styles.page}>
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={home.path}
        title={home.title}
        description={home.description}
        image={home.image}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      {/* 1. Hero */}
      <section className={styles.hero} aria-label="Introduction">
        <HomeHeroCompanionGate />

        <div className={styles.heroLeft}>
          <h1 className={styles.greeting}>{homeV2.greeting}</h1>

          {homeV2.bioParagraphs.map((paragraph, pIdx) => (
            <p key={pIdx} className={styles.bio}>
              {paragraph.map((seg, sIdx) =>
                seg.hi ? (
                  <span key={sIdx} className={styles.hi}>
                    {seg.text}
                  </span>
                ) : (
                  <span key={sIdx}>{seg.text}</span>
                )
              )}
            </p>
          ))}

          <p className={styles.tagline}>{homeV2.tagline}</p>

          <nav className={styles.heroLinks} aria-label="Quick navigation">
            <a href="#work" className={styles.heroLink}>
              Projects
            </a>
            <a href="#stats" className={styles.heroLink}>
              Live CP
            </a>
            <a href="#terminal" className={styles.heroLink}>
              Terminal
            </a>
            <a
              href={homeV2.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.heroLink}
            >
              Resume
              <HiArrowUpRight aria-hidden="true" size={13} />
            </a>
            <Link href="/about" className={styles.heroLinkText}>
              About &rarr;
            </Link>
          </nav>
        </div>

        <aside className={styles.heroRight} aria-label="Profile summary">
          <div className={styles.avatarWrap}>
            <img
              src={person.avatar}
              alt={`${person.name} profile portrait`}
              className={styles.avatarImg}
              width={220}
              height={220}
            />
          </div>

          <h4 className={styles.profileName}>{person.name}</h4>

          <hr className={styles.hairline} />

          <div className={styles.socialRow} aria-label="Social links">
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIcon}
              aria-label="GitHub"
              title="GitHub"
            >
              <FaGithub aria-hidden="true" />
            </a>
            <a
              href={linkedinLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIcon}
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <FaLinkedin aria-hidden="true" />
            </a>
            <a
              href={emailLink}
              className={styles.socialIcon}
              aria-label="Email"
              title="Email"
            >
              <HiEnvelope aria-hidden="true" />
            </a>
            <a
              href={homeV2.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIcon}
              aria-label="Resume"
              title="Resume"
            >
              <HiOutlineDocument aria-hidden="true" />
            </a>
          </div>

          <div className={styles.focusBlock}>
            <p className={styles.focusHeading}>Current focus</p>
            {homeV2.currentFocus.map((item) => (
              <p key={item} className={styles.focusItem}>
                {item}
              </p>
            ))}
          </div>

          <hr className={styles.hairline} />

          <div className={styles.availability}>
            <div className={styles.availRow}>
              <span className={styles.availDot} aria-hidden="true" />
              <span>{homeV2.availability.status}</span>
            </div>
            <p className={styles.availSub}>{homeV2.availability.subline}</p>
          </div>
        </aside>
      </section>

      {/* 2. Currently Building */}
      <section id="work" className={styles.section} aria-labelledby="work-heading">
        <div className={styles.sectionHeader}>
          <h2 id="work-heading" className={styles.sectionTitle}>
            Currently Building
          </h2>
          <p className={styles.sectionSubtitle}>
            Active projects I am building right now on GitHub.
          </p>
        </div>

        <div className={styles.projList}>
          {homeV2.building.map((project) => (
            <article key={project.name} className={styles.hpProj}>
              <div className={styles.hpProjTop}>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.hpProjTitle}
                >
                  {project.name}
                </a>
                <div className={styles.hpProjMeta}>
                  <span className={styles.hpProjMetric}>{project.status}</span>
                  <span>{project.date}</span>
                </div>
              </div>

              <p className={styles.hpProjTags}>{project.stack}</p>

              <p className={styles.hpProjSummary}>{project.summary}</p>

              <div className={styles.hpProjLinks}>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.inlineLink}
                >
                  Source
                  <HiArrowUpRight aria-hidden="true" size={13} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.sectionFooter}>
          <Link href="/work" className={styles.inlineLink}>
            All projects &rarr;
          </Link>
        </div>
      </section>

      {/* 3. Live Competitive Programming & Codolio */}
      <section id="stats" className={styles.section} aria-labelledby="stats-heading">
        <div className={styles.sectionHeader}>
          <h2 id="stats-heading" className={styles.sectionTitle}>
            Live Competitive Programming &amp; Codolio
          </h2>
          <p className={styles.sectionSubtitle}>
            Real-time contest ratings, submission consistency, and GitHub engineering activity.
          </p>
        </div>

        <div className={styles.arenaStack}>
          <div className={styles.arenaGridTop}>
            <div className={styles.arenaCell}>
              <CodeforcesChart />
            </div>
            <div className={styles.arenaCell}>
              <CodolioCard />
            </div>
          </div>

          <div className={styles.arenaGridBottom}>
            <div className={styles.arenaCell}>
              <GitHubActivity />
            </div>
            <div className={styles.arenaCell}>
              <CodeforcesHeatmap />
            </div>
          </div>
        </div>
      </section>

      {/* 4a. Currently */}
      <section id="now" className={styles.section} aria-labelledby="now-heading">
        <div className={styles.sectionHeader}>
          <h2 id="now-heading" className={styles.sectionTitle}>
            Currently
          </h2>
          <p className={styles.sectionSubtitle}>
            What I&apos;m actively building, studying, and iterating on right now.
          </p>
        </div>

        <ul className={styles.nowList}>
          {homeV2.currently.map((item) => (
            <li key={item} className={styles.nowItem}>
              <span className={styles.nowMarker} aria-hidden="true">
                &#9656;
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 4b. Community & Leadership */}
      <section id="community" className={styles.section} aria-labelledby="community-heading">
        <div className={styles.sectionHeader}>
          <h2 id="community-heading" className={styles.sectionTitle}>
            Community &amp; Leadership
          </h2>
          <p className={styles.sectionSubtitle}>
            Student engineering communities, outreach, and peer mentorship.
          </p>
        </div>

        <div className={styles.commList}>
          {homeV2.community.map((entry) => (
            <article key={entry.organization} className={styles.hpComm}>
              <div className={styles.hpCommLeft}>
                <h3 className={styles.hpCommOrg}>{entry.organization}</h3>
                <p className={styles.hpCommRole}>{entry.role}</p>
                <span className={styles.hpCommTime}>{entry.timeframe}</span>
              </div>

              <div className={styles.hpCommRight}>
                <ul className={styles.hpCommBullets}>
                  {entry.highlights.map((bullet) => (
                    <li key={bullet} className={styles.hpCommBullet}>
                      <span className={styles.nowMarker} aria-hidden="true">
                        &#9656;
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.sectionFooter}>
          <Link href="/about" className={styles.inlineLink}>
            Full background &amp; education &rarr;
          </Link>
        </div>
      </section>

      {/* 5. Interactive Developer Terminal */}
      <section id="terminal" className={styles.section} aria-labelledby="terminal-heading">
        <div className={styles.sectionHeader}>
          <h2 id="terminal-heading" className={styles.sectionTitle}>
            Interactive Terminal
          </h2>
          <p className={styles.sectionSubtitle}>
            Explore my background, stack, and projects directly from a shell prompt.
          </p>
        </div>

        <div className={styles.widgetWrap}>
          <TerminalWindow />
        </div>
      </section>

      {/* 6. Business Card & Closing CTA */}
      <section id="business-card" className={styles.section} aria-labelledby="connect-heading">
        <div className={styles.sectionHeader}>
          <h2 id="connect-heading" className={styles.sectionTitle}>
            Connect
          </h2>
          <p className={styles.sectionSubtitle}>
            Interactive card with contact details and links.
          </p>
        </div>

        <div className={styles.businessCardWrap}>
          <BusinessCard3D />
        </div>
      </section>

      <div className={styles.closingCta}>
        Open to SWE &amp; Systems internships and technical collaborations &mdash; reach out at{" "}
        <a href={emailLink} className={styles.closingLink}>
          {person.email}
        </a>{" "}
        &rarr;
      </div>
    </div>
  );
}
