import Link from "next/link";
import { Meta, Schema } from "@once-ui-system/core";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { HiArrowUpRight, HiEnvelope, HiOutlineDocument } from "react-icons/hi2";
import { SiCodeforces } from "react-icons/si";
import { about, baseURL, home, person, social } from "@/resources";
import { aboutV2, homeV2 } from "@/resources/content";
import { AboutScrollSpyToc } from "@/components/about/AboutScrollSpyToc";
import { AboutContactCard } from "@/components/about/AboutContactCard";
import { AboutBackToTop } from "@/components/about/AboutBackToTop";
import styles from "./about.module.scss";

const ogImage = about.image ?? home.image;

export async function generateMetadata() {
  return Meta.generate({
    title: about.title,
    description: about.description,
    baseURL: baseURL,
    image: ogImage,
    path: about.path,
  });
}

const tocSections = [
  { id: "about", label: "About me" },
  { id: "work", label: "Work & approach" },
  { id: "education", label: "Education" },
  { id: "leadership", label: "Leadership" },
  { id: "skills", label: "Skills & stack" },
  { id: "contact", label: "Contact" },
];

export default function About() {
  const githubLink =
    social.find((item) => item.icon === "github")?.link ?? "https://github.com/ronakgupta03";
  const linkedinLink =
    social.find((item) => item.icon === "linkedin")?.link ??
    "https://www.linkedin.com/in/ronak-gupta-760563215/";
  const emailLink =
    social.find((item) => item.icon === "email")?.link ?? `mailto:${person.email}`;

  const contactLinks = [
    { label: "GitHub", href: githubLink, external: true },
    { label: "LinkedIn", href: linkedinLink, external: true },
    { label: "Codeforces", href: aboutV2.codeforcesUrl, external: true },
    { label: "Resume (PDF)", href: homeV2.resumeUrl, external: true },
  ];

  return (
    <div className={styles.apPage}>
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={about.title}
        description={about.description}
        path={about.path}
        image={ogImage}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      {/* Left Sticky Sidebar */}
      <aside className={styles.apSide} aria-label="Profile and navigation">
        <img
          src={person.avatar}
          alt={`${person.name} portrait`}
          className={styles.portrait}
          width={280}
          height={336}
        />

        <div className={styles.apOpen}>
          <div className={styles.apOpenRow}>
            <span className={styles.apOpenDot} aria-hidden="true" />
            <span>{homeV2.availability.status}</span>
          </div>
          <p className={styles.apOpenSub}>{homeV2.availability.subline}</p>
        </div>

        <div className={styles.tocWrap}>
          <AboutScrollSpyToc sections={tocSections} />
        </div>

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
            href={aboutV2.codeforcesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialIcon}
            aria-label="Codeforces"
            title="Codeforces"
          >
            <SiCodeforces aria-hidden="true" />
          </a>
        </div>

        <a
          href={homeV2.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.resumeBtn}
        >
          <HiOutlineDocument aria-hidden="true" size={15} />
          <span>Resume (PDF)</span>
          <HiArrowUpRight aria-hidden="true" size={13} />
        </a>
      </aside>

      {/* Right Main Column */}
      <div className={styles.apMain}>
        {/* 1. About me */}
        <section id="about" className={styles.section} aria-labelledby="about-heading">
          <p className={styles.eyebrow}>{person.name} · {person.role}</p>
          <h1 id="about-heading" className={styles.pageTitle}>
            About me
          </h1>

          <div className={styles.proseStack}>
            {aboutV2.introParagraphs.map((paragraph, pIdx) => (
              <p key={pIdx} className={styles.prose}>
                {paragraph.map((seg, sIdx) =>
                  seg.hi ? (
                    <span key={sIdx} className={styles.hi}>
                      {seg.text}
                    </span>
                  ) : (
                    <span key={sIdx}>{seg.text}</span>
                  ),
                )}
              </p>
            ))}
          </div>
        </section>

        {/* 2. What I build, and how I work */}
        <section id="work" className={styles.section} aria-labelledby="work-heading">
          <h2 id="work-heading" className={styles.sectionTitle}>
            What I build, and how I work
          </h2>

          <div className={styles.proseStack}>
            {aboutV2.workPhilosophy.map((paragraph, pIdx) => (
              <p key={pIdx} className={styles.prose}>
                {paragraph.map((seg, sIdx) =>
                  seg.hi ? (
                    <span key={sIdx} className={styles.hi}>
                      {seg.text}
                    </span>
                  ) : (
                    <span key={sIdx}>{seg.text}</span>
                  ),
                )}
              </p>
            ))}
          </div>

          <div className={styles.apCards}>
            {aboutV2.selectedWork.map((item) =>
              item.external ? (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.apCard}
                >
                  <div className={styles.apCardBody}>
                    <span className={styles.apCardChip}>{item.chip}</span>
                    <h3 className={styles.apCardTitle}>{item.title}</h3>
                    <p className={styles.apCardSummary}>{item.summary}</p>
                  </div>
                  <span className={styles.apCardCta}>
                    {item.cta}
                    <HiArrowUpRight aria-hidden="true" size={13} />
                  </span>
                </a>
              ) : (
                <Link key={item.title} href={item.href} className={styles.apCard}>
                  <div className={styles.apCardBody}>
                    <span className={styles.apCardChip}>{item.chip}</span>
                    <h3 className={styles.apCardTitle}>{item.title}</h3>
                    <p className={styles.apCardSummary}>{item.summary}</p>
                  </div>
                  <span className={styles.apCardCta}>{item.cta} &rarr;</span>
                </Link>
              ),
            )}
          </div>

          <div className={styles.sectionLinks}>
            <Link href="/work" className={styles.inlineLink}>
              All projects &rarr;
            </Link>
            <Link href="/#stats" className={styles.inlineLink}>
              Live competitive programming &amp; GitHub stats &rarr;
            </Link>
          </div>
        </section>

        {/* 3. Education & Certifications */}
        <section id="education" className={styles.section} aria-labelledby="education-heading">
          <h2 id="education-heading" className={styles.sectionTitle}>
            Education &amp; Certifications
          </h2>

          <div className={styles.eduList}>
            {aboutV2.education.map((entry, idx) => (
              <article key={`${entry.institution}-${idx}`} className={styles.eduItem}>
                <div className={styles.eduTop}>
                  <h3 className={styles.eduInst}>{entry.institution}</h3>
                  <span className={styles.eduTime}>{entry.timeframe}</span>
                </div>
                <div className={styles.eduProgramRow}>
                  <p className={styles.eduProgram}>{entry.program}</p>
                  {entry.note && <span className={styles.eduBadge}>{entry.note}</span>}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4. Activities & Leadership */}
        <section id="leadership" className={styles.section} aria-labelledby="leadership-heading">
          <h2 id="leadership-heading" className={styles.sectionTitle}>
            Activities &amp; Leadership
          </h2>

          <div className={styles.leadList}>
            {aboutV2.leadership.map((entry) => (
              <article key={entry.organization} className={styles.leadItem}>
                <div className={styles.leadTop}>
                  <h3 className={styles.leadOrg}>{entry.organization}</h3>
                  <span
                    className={`${styles.leadTime} ${
                      entry.timeframe === "Present" ? styles.leadTimePresent : ""
                    }`}
                  >
                    {entry.timeframe}
                  </span>
                </div>
                <p className={styles.leadRole}>{entry.role}</p>
                {entry.highlights.length > 0 && (
                  <ul className={styles.leadBullets}>
                    {entry.highlights.map((bullet) => (
                      <li key={bullet} className={styles.leadBullet}>
                        <span className={styles.bulletMarker} aria-hidden="true">
                          &#9656;
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* 5. Technical Skills & Stack */}
        <section id="skills" className={styles.section} aria-labelledby="skills-heading">
          <h2 id="skills-heading" className={styles.sectionTitle}>
            Technical Skills &amp; Stack
          </h2>

          <div className={styles.skillsStack}>
            {aboutV2.skillGroups.map((group) => (
              <div key={group.label} className={styles.skillGroup}>
                <h3 className={styles.skillLabel}>{group.label}</h3>
                <div className={styles.skillChips}>
                  {group.items.map((item) => (
                    <span key={item} className={styles.skillChip}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            <div className={styles.cpCallout}>
              <p className={styles.cpText}>
                Live Codeforces ratings, contest history, and submission heatmaps are tracked on the home page.
              </p>
              <div className={styles.cpLinks}>
                <Link href="/#stats" className={styles.inlineLink}>
                  Live stats &rarr;
                </Link>
                <a
                  href={aboutV2.codeforcesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.inlineLink}
                >
                  Codeforces
                  <HiArrowUpRight aria-hidden="true" size={13} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 6. What I'm looking for */}
        <section id="contact" className={styles.section} aria-labelledby="contact-heading">
          <h2 id="contact-heading" className={styles.sectionTitle}>
            What I&apos;m looking for
          </h2>

          <div className={styles.proseStack}>
            {aboutV2.lookingFor.map((paragraph, pIdx) => (
              <p key={pIdx} className={styles.prose}>
                {paragraph.map((seg, sIdx) =>
                  seg.hi ? (
                    <span key={sIdx} className={styles.hi}>
                      {seg.text}
                    </span>
                  ) : (
                    <span key={sIdx}>{seg.text}</span>
                  ),
                )}
              </p>
            ))}
          </div>

          <div className={styles.contactCardWrap}>
            <AboutContactCard email={person.email} links={contactLinks} />
          </div>

          <p className={styles.lastUpdated}>Last updated {aboutV2.lastUpdated}</p>
        </section>
      </div>

      <AboutBackToTop />
    </div>
  );
}
