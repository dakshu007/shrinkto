import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POSTS, POSTS_BY_SLUG, type Block } from "@/lib/content/blog";
import { TOOLS_BY_SLUG } from "@/lib/content/tools";
import { SITE, LANDING_PAGES } from "@/lib/content/seo-map";
import { Faq } from "@/components/Faq";
import { Toc } from "@/components/blog/Toc";
import { AiActions } from "@/components/blog/AiActions";
import { Button } from "@/components/ui/Button";
import { JsonLd, BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/JsonLd";
import { ChevronRight, ArrowRight } from "@/components/icons";
import styles from "../blog.module.css";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS_BY_SLUG[slug];
  if (!post) return {};
  const url = `${SITE.url}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url,
      publishedTime: post.date,
      authors: [SITE.author],
      images: [{ url: `${SITE.url}${post.image}`, width: 960, height: 504 }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [`${SITE.url}${post.image}`],
    },
  };
}

/** Stable anchor id for a heading (used by the table of contents). */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/**
 * Minimal inline markup: [label](href) links, **bold**, `code`.
 * Internal links (leading /) render as <Link>; external links open in a new
 * tab with nofollow.
 */
function renderInline(text: string): React.ReactNode {
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;
  const parts: React.ReactNode[] = [];
  let last = 0;
  let key = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      const href = m[2];
      parts.push(
        href.startsWith("/") ? (
          <Link key={key++} href={href}>
            {m[1]}
          </Link>
        ) : (
          <a key={key++} href={href} target="_blank" rel="nofollow noopener noreferrer">
            {m[1]}
          </a>
        ),
      );
    } else if (m[3] !== undefined) {
      parts.push(<strong key={key++}>{m[3]}</strong>);
    } else {
      parts.push(<code key={key++}>{m[4]}</code>);
    }
    last = m.index + m[0].length;
  }
  if (parts.length === 0) return text;
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function renderBlock(block: Block, i: number) {
  switch (block.type) {
    case "h2":
      return (
        <h2 key={i} id={slugify(block.text)}>
          {block.text}
        </h2>
      );
    case "h3":
      return <h3 key={i}>{block.text}</h3>;
    case "p":
      return <p key={i}>{renderInline(block.text)}</p>;
    case "ul":
      return (
        <ul key={i}>
          {block.items.map((it, j) => (
            <li key={j}>{renderInline(it)}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol key={i}>
          {block.items.map((it, j) => (
            <li key={j}>{renderInline(it)}</li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div key={i} className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                {block.headers.map((h, j) => (
                  <th key={j}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td key={c}>{renderInline(cell)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "cta":
      if (block.variant === "inline") {
        return (
          <aside key={i} className={styles.ctaInline}>
            <div>
              <p className={styles.ctaInlineTitle}>{block.title}</p>
              <p className={styles.ctaInlineText}>{renderInline(block.text)}</p>
            </div>
            <Link href={block.href} className={styles.ctaInlineBtn}>
              {block.label} <ArrowRight size={16} aria-hidden />
            </Link>
          </aside>
        );
      }
      return (
        <aside key={i} className={styles.ctaBox}>
          <p className={styles.ctaBoxTitle}>{block.title}</p>
          <p className={styles.ctaBoxText}>{renderInline(block.text)}</p>
          <Link href={block.href} className={styles.ctaBtn}>
            {block.label} <ArrowRight size={18} aria-hidden />
          </Link>
        </aside>
      );
  }
}

type Cta = Extract<Block, { type: "cta" }>;
const EXT_HREF = "/chrome-extension-shrinkto-pro";

/**
 * Every post gets exactly three calls to action: one after the intro (the
 * most relevant web tool), a compact one in the middle, and one at the end
 * (the Chrome extension). Authored CTA blocks are reused for top and bottom
 * so their wording is kept; anything missing is filled in from the post's
 * related tools.
 */
function withThreeCtas(
  body: Block[],
  tools: { slug: string; label: string }[],
  focus?: "extension",
): Block[] {
  const authored = body.filter((b): b is Cta => b.type === "cta");
  // Extension-focused posts lead with their own extension CTA at the top too.
  const extAuthored = authored.filter((c) => c.href === EXT_HREF);
  const content = body.filter((b) => b.type !== "cta");
  const primary = tools[0] ?? { slug: "compress-image", label: "Compress Image" };
  // Extension posts use the top slot for the extension, so the middle CTA gets the best web tool.
  const secondary = focus === "extension" ? primary : tools[1] ?? primary;

  const top: Cta =
    (focus === "extension" && extAuthored.length > 1 ? extAuthored[0] : undefined) ??
    authored.find((c) => c.href !== EXT_HREF) ?? {
      type: "cta",
      title: `Try ${primary.label}, free`,
      text: "Runs in your browser. No upload, no signup, no watermark.",
      href: `/${primary.slug}`,
      label: `Open ${primary.label}`,
    };
  const bottom: Cta =
    (focus === "extension" && extAuthored.length > 1 ? extAuthored[extAuthored.length - 1] : undefined) ??
    authored.find((c) => c.href === EXT_HREF) ?? {
      type: "cta",
      title: "Shrink images from any page with ShrinkTo for Chrome",
      text: "Right-click an image, pick a size like 50 KB, done. Free for 5 images a day, Pro is a one-time $4.99.",
      href: EXT_HREF,
      label: "Add to Chrome, free",
    };
  const middle: Cta = {
    type: "cta",
    variant: "inline",
    title:
      focus === "extension"
        ? `No install? Try ${primary.label} on the web, free`
        : secondary.slug === primary.slug
          ? "Ready to try it?"
          : `Try ${secondary.label}, free`,
    text: "Free, private and done in seconds. Your files never leave your device.",
    href: `/${secondary.slug}`,
    label: secondary.slug === primary.slug ? `Open ${primary.label}` : `Open ${secondary.label}`,
  };

  const h2s = content.map((b, i) => (b.type === "h2" ? i : -1)).filter((i) => i >= 0);
  const out: Block[] = [...content];
  // Middle: before the h2 nearest the halfway point (skip the first h2).
  if (h2s.length >= 3) {
    const half = content.length / 2;
    const mid = h2s.slice(1).reduce((a, b) => (Math.abs(b - half) < Math.abs(a - half) ? b : a));
    out.splice(mid, 0, middle);
  } else {
    out.splice(Math.ceil(out.length / 2), 0, middle);
  }
  // Top: right before the first h2, i.e. after the opening answer.
  const firstH2 = out.findIndex((b) => b.type === "h2");
  out.splice(firstH2 > 0 ? firstH2 : Math.min(1, out.length), 0, top);
  out.push(bottom);
  return out;
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = POSTS_BY_SLUG[slug];
  if (!post) notFound();

  const url = `${SITE.url}/blog/${post.slug}`;
  const related = post.relatedTools
    .map((s) => {
      const tool = TOOLS_BY_SLUG[s];
      if (tool) return tool;
      const landing = LANDING_PAGES.find((l) => l.slug === s);
      return { slug: s, label: landing?.h1 ?? s.replace(/-/g, " ") };
    })
    .filter(Boolean);

  const body = withThreeCtas(
    post.body,
    related.map((t) => ({ slug: t.slug, label: t.label })),
    post.focus,
  );
  const firstP = body.findIndex((b) => b.type === "p");

  const tocItems = post.body
    .filter((b): b is Extract<Block, { type: "h2" }> => b.type === "h2")
    .map((b) => ({ id: slugify(b.text), text: b.text }));

  const category = (post.tags[0] ?? "guide").replace(/-/g, " ");
  const ctaTool = related[0];
  const ctaHref = ctaTool ? `/${ctaTool.slug}` : "/compress-image";

  const dateLabel = new Date(post.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className={styles.postPage}>
      {/* Hero band */}
      <header className={styles.postHero}>
        <div className={styles.postHeroInner}>
          <span className={styles.categoryPill}>{category}</span>
          <h1 className={styles.postTitle}>{post.title}</h1>
          <p className={styles.byline}>
            By{" "}
            <a href={SITE.authorUrl} target="_blank" rel="noopener noreferrer">
              {SITE.author}
            </a>
            <span className={styles.bylineSep} aria-hidden>
              |
            </span>
            <time dateTime={post.date}>{dateLabel}</time>
            <span className={styles.bylineSep} aria-hidden>
              |
            </span>
            {post.readMins} Mins Read
          </p>
          <div className={styles.heroCta}>
            <Button href={ctaHref} size="lg">
              Start free
            </Button>
            <p className={styles.ctaNote}>
              <span aria-hidden>*</span> 100% free · no signup required
            </p>
          </div>
        </div>
      </header>

      {/* Content: article + sticky TOC, 1280px reading area */}
      <div className={styles.postLayout}>
        <article className={styles.postArticle}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={14} aria-hidden />
            <Link href="/blog">Blog</Link>
            <ChevronRight size={14} aria-hidden />
            <span aria-current="page">{post.title}</span>
          </nav>

          <p className={styles.articleDesc}>{post.description}</p>

          <Toc items={tocItems} variant="inline" />

          <div className={styles.body}>
            {body.map((b, i) =>
              i === firstP && b.type === "p" ? (
                <div key={i} className={styles.quickAnswer}>
                  <p className={styles.quickAnswerLabel}>Quick answer</p>
                  <p>{renderInline(b.text)}</p>
                </div>
              ) : (
                renderBlock(b, i)
              ),
            )}
          </div>

          {related.length > 0 && (
            <section className={styles.relatedTools}>
              <h2>Tools mentioned</h2>
              <div className={styles.relatedRow}>
                {related.map((t) => (
                  <Link key={t.slug} href={`/${t.slug}`} className={styles.toolChip}>
                    {t.label}
                  </Link>
                ))}
              </div>
            </section>
          )}

          {post.faqs && post.faqs.length > 0 && (
            <section style={{ marginTop: "var(--space-10)" }}>
              <Faq items={post.faqs} />
            </section>
          )}

          <div className={styles.authorBox}>
            <span className={styles.authorAvatar} aria-hidden>
              DB
            </span>
            <div>
              <p className={styles.authorName}>{SITE.author}</p>
              <p className={styles.authorBio}>
                Frontend web engineer building fast, accessible, privacy-first tools with React and
                Next.js.{" "}
                <a href={SITE.authorUrl} target="_blank" rel="noopener noreferrer">
                  Portfolio
                </a>
                .
              </p>
            </div>
          </div>
        </article>

        <aside className={styles.tocAside}>
          <div className={styles.asideSticky}>
            <Toc items={tocItems} />
            <AiActions url={url} />
          </div>
        </aside>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          image: `${SITE.url}${post.image}`,
          datePublished: post.date,
          dateModified: post.date,
          mainEntityOfPage: url,
          author: { "@type": "Person", name: SITE.author, url: SITE.authorUrl },
          publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
        }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE.url },
          { name: "Blog", url: `${SITE.url}/blog` },
          { name: post.title, url },
        ]}
      />
      {post.faqs && post.faqs.length > 0 && <FaqJsonLd items={post.faqs} />}
    </div>
  );
}
