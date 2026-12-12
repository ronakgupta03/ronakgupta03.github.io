"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import styles from "./aboutWidgets.module.scss";

export interface AboutContactLink {
  label: string;
  href: string;
  external?: boolean;
}

export function AboutContactCard({
  email,
  links,
}: {
  email: string;
  links: AboutContactLink[];
}) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }

      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setCopied(false);
        timeoutRef.current = null;
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={styles.contactCard}>
      <div className={styles.contactHeader}>
        <p className={styles.contactEyebrow}>EMAIL</p>
        <div className={styles.emailRow}>
          <a href={`mailto:${email}`} className={styles.emailLink}>
            {email}
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className={
              copied
                ? `${styles.copyButton} ${styles.copyButtonCopied}`
                : styles.copyButton
            }
            aria-label={copied ? "Email copied to clipboard" : `Copy ${email}`}
          >
            <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>
      </div>

      {links.length > 0 && (
        <>
          <hr className={styles.contactDivider} />
          <div className={styles.contactLinks}>
            {links.map((link, index) => (
              <Fragment key={`${link.label}-${link.href}`}>
                {index > 0 && (
                  <span className={styles.contactDot} aria-hidden="true">
                    ·
                  </span>
                )}
                <a
                  href={link.href}
                  className={styles.contactLink}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                >
                  {link.label}
                </a>
              </Fragment>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
