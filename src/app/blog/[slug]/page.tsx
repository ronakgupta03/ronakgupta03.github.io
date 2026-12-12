import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Meta, Schema } from "@once-ui-system/core";
import { CustomMDX, ScrollToHash } from "@/components";
import { ShareSection } from "@/components/blog/ShareSection";
import { about, baseURL, blog, person } from "@/resources";
import { getPosts } from "@/utils/utils";
import styles from "./post.module.scss";

const FALLBACK_OG_IMAGE = "/images/og/home.jpg";

function parseDate(dateStr: string): Date {
  const normalized = dateStr.includes("T") ? dateStr : `${dateStr}T00:00:00`;
  return new Date(normalized);
}

function formatFullDate(dateStr: string): string {
  return parseDate(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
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

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const posts = getPosts(["src", "app", "blog", "posts"]);
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}): Promise<Metadata> {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const posts = getPosts(["src", "app", "blog", "posts"]);
  const post = posts.find((item) => item.slug === slugPath);

  if (!post) return {};

  return Meta.generate({
    title: post.metadata.title,
    description: post.metadata.summary,
    baseURL: baseURL,
    image: post.metadata.image || FALLBACK_OG_IMAGE,
    path: `${blog.path}/${post.slug}`,
  });
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}) {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const allPosts = getPosts(["src", "app", "blog", "posts"]).sort(
    (a, b) =>
      parseDate(b.metadata.publishedAt).getTime() -
      parseDate(a.metadata.publishedAt).getTime(),
  );

  const post = allPosts.find((item) => item.slug === slugPath);

  if (!post) {
    notFound();
  }

  const readMinutes = getReadingTime(post.content);
  const fullDate = post.metadata.publishedAt
    ? formatFullDate(post.metadata.publishedAt)
    : "";
  const otherPosts = allPosts.filter((item) => item.slug !== post.slug);

  return (
    <div className={styles.soaPost}>
      <Schema
        as="blogPosting"
        baseURL={baseURL}
        path={`${blog.path}/${post.slug}`}
        title={post.metadata.title}
        description={post.metadata.summary}
        datePublished={post.metadata.publishedAt}
        dateModified={post.metadata.publishedAt}
        image={post.metadata.image || FALLBACK_OG_IMAGE}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <header className={styles.soaPostHead}>
        <Link href="/blog" className={styles.soaBackLink}>
          ← Writing
        </Link>

        <p className={styles.soaPostMeta}>
          {fullDate && (
            <>
              <time dateTime={post.metadata.publishedAt}>{fullDate}</time>
              {" · "}
            </>
          )}
          {readMinutes} min read
        </p>

        <h1 className={styles.soaPostTitle}>{post.metadata.title}</h1>

        {post.metadata.subtitle && (
          <p className={styles.soaPostDek}>{post.metadata.subtitle}</p>
        )}

        <p className={styles.soaPostByline}>
          <span>{person.name}</span>
          {post.metadata.link && (
            <>
              <span className={styles.soaSep} aria-hidden="true">
                ·
              </span>
              <a
                href={post.metadata.link}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.soaOriginalLink}
              >
                {post.metadata.linkText || "Read original"} ↗
              </a>
            </>
          )}
        </p>
      </header>

      {post.metadata.image && (
        <figure className={styles.soaPostHero}>
          <img
            src={post.metadata.image}
            alt={post.metadata.title}
            className={styles.soaPostHeroImg}
            loading="eager"
            decoding="async"
          />
        </figure>
      )}

      <article className={styles.soaPostBody}>
        <CustomMDX source={post.content} />
      </article>

      <div className={styles.soaPostShare}>
        <ShareSection
          title={post.metadata.title}
          url={`${baseURL}${blog.path}/${post.slug}`}
        />
      </div>

      {otherPosts.length > 0 && (
        <footer className={styles.soaPostEnd}>
          <h2 className={styles.soaMoreHeading}>More writing</h2>
          <ol className={styles.soaMoreList}>
            {otherPosts.map((other) => (
              <li key={other.slug} className={styles.soaMoreRow}>
                <time
                  dateTime={other.metadata.publishedAt}
                  className={styles.soaMoreDate}
                >
                  {formatShortDate(other.metadata.publishedAt)}
                </time>
                <div className={styles.soaMoreMain}>
                  <h3 className={styles.soaMoreTitle}>
                    <Link
                      href={`/blog/${other.slug}`}
                      className={styles.soaMoreLink}
                    >
                      {other.metadata.title}
                    </Link>
                  </h3>
                  {other.metadata.summary && (
                    <p className={styles.soaMoreSummary}>
                      {other.metadata.summary}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </footer>
      )}

      <ScrollToHash />
    </div>
  );
}
