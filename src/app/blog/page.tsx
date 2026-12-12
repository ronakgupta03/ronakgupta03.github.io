import Link from "next/link";
import { Meta, Schema } from "@once-ui-system/core";
import { baseURL, blog, person } from "@/resources";
import { getPosts } from "@/utils/utils";
import styles from "./blog.module.scss";

const OG_IMAGE = "/images/og/home.jpg";

function parseDate(dateStr: string): Date {
  const normalized = dateStr.includes("T") ? dateStr : `${dateStr}T00:00:00`;
  return new Date(normalized);
}

function formatShortDate(dateStr: string): string {
  return parseDate(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

function getReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export async function generateMetadata() {
  return Meta.generate({
    title: blog.title,
    description: blog.description,
    baseURL: baseURL,
    image: OG_IMAGE,
    path: blog.path,
  });
}

export default function Blog() {
  const allPosts = getPosts(["src", "app", "blog", "posts"]).sort(
    (a, b) =>
      parseDate(b.metadata.publishedAt).getTime() -
      parseDate(a.metadata.publishedAt).getTime(),
  );

  const featuredPosts = allPosts.slice(0, 2);

  let lastYear: number | null = null;
  let isFirstYear = true;

  return (
    <section className={styles.soaPage}>
      <Schema
        as="blogPosting"
        baseURL={baseURL}
        title={blog.title}
        description={blog.description}
        path={blog.path}
        image={OG_IMAGE}
        author={{
          name: person.name,
          url: `${baseURL}/blog`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <header className={styles.soaHead}>
        <div className={styles.soaHeadCopy}>
          <h1 className={styles.soaTitle}>Writing</h1>
          <p className={styles.soaIntro}>
            Writing about systems, algorithms, AI, and things I&apos;m learning along the way.
          </p>
        </div>
        <div className={styles.soaHeadLinks}>
          <a
            href="https://www.tuxpages.tech/profile/its_rg"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.soaHeadLink}
          >
            TuxPages ↗
          </a>
          <span className={styles.soaSep} aria-hidden="true">
            ·
          </span>
          <Link href="/api/rss" className={styles.soaHeadLink}>
            RSS
          </Link>
        </div>
      </header>

      {allPosts.length > 0 ? (
        <>
          <section className={styles.soaFeatured} aria-labelledby="start-here-heading">
            <h2 id="start-here-heading" className={styles.soaFeaturedHeading}>
              Start here
            </h2>
            <div className={styles.soaFeaturedGrid}>
              {featuredPosts.map((post) => {
                const shortDate = formatShortDate(post.metadata.publishedAt);
                const readMinutes = getReadingTime(post.content);
                const postHref = `/blog/${post.slug}`;

                return (
                  <article key={post.slug} className={styles.soaFeature}>
                    {post.metadata.image && (
                      <Link
                        href={postHref}
                        className={styles.soaFeatureThumb}
                        tabIndex={-1}
                        aria-hidden="true"
                      >
                        <img
                          src={post.metadata.image}
                          alt={post.metadata.title}
                          className={styles.soaFeatureImg}
                          loading="eager"
                          decoding="async"
                        />
                      </Link>
                    )}
                    <p className={styles.soaFeatureMeta}>
                      {shortDate} · {readMinutes} min read
                    </p>
                    <h3 className={styles.soaFeatureTitle}>
                      <Link href={postHref} className={styles.soaTitleLink}>
                        {post.metadata.title}
                      </Link>
                    </h3>
                    {post.metadata.summary && (
                      <p className={styles.soaFeatureSummary}>{post.metadata.summary}</p>
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          <ol className={styles.soaRows}>
            {allPosts.map((post) => {
              const year = parseDate(post.metadata.publishedAt).getFullYear();
              const showYear = year !== lastYear;
              const yearIsFirst = showYear && isFirstYear;
              if (showYear) {
                lastYear = year;
                isFirstYear = false;
              }

              const shortDate = formatShortDate(post.metadata.publishedAt);
              const readMinutes = getReadingTime(post.content);
              const postHref = `/blog/${post.slug}`;

              return (
                <li key={post.slug} className={styles.soaRowWrap}>
                  {showYear && (
                    <p
                      className={
                        yearIsFirst
                          ? `${styles.soaYear} ${styles.soaYearFirst}`
                          : styles.soaYear
                      }
                    >
                      {year}
                    </p>
                  )}
                  <article className={styles.soaRow}>
                    <time
                      dateTime={post.metadata.publishedAt}
                      className={styles.soaRowDate}
                    >
                      {shortDate}
                    </time>
                    <div className={styles.soaRowMain}>
                      <p className={styles.soaRowMetaMobile}>
                        {shortDate} · {readMinutes} min read
                      </p>
                      <h3 className={styles.soaRowTitle}>
                        <Link href={postHref} className={styles.soaTitleLink}>
                          {post.metadata.title}
                        </Link>
                      </h3>
                      {post.metadata.summary && (
                        <p className={styles.soaRowSummary}>{post.metadata.summary}</p>
                      )}
                    </div>
                    <span className={styles.soaRowAside}>{readMinutes} min read</span>
                  </article>
                </li>
              );
            })}
          </ol>
        </>
      ) : (
        <p className={styles.soaEmpty}>
          Articles, notes, and research will appear here as I publish them.
        </p>
      )}
    </section>
  );
}
