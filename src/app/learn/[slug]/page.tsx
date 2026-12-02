import { PageIntro } from "@/components/brand/PageIntro";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  modules,
  getModuleBySlug,
} from "@/content/learn/modules";
import { ShareButton } from "@/components/ShareButton";
import { ModuleOutline } from "@/components/ModuleOutline";
import { LessonContent } from "@/components/LessonContent";
import { RelatedModules } from "@/components/RelatedModules";
import { JsonLd } from "@/components/JsonLd";
import { FestiveLights } from "@/components/FestiveStrip";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return modules.map((learningModule) => ({
    slug: learningModule.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const learningModule = getModuleBySlug(slug);
  if (!learningModule) return {};
  const url = `https://satoshisandrands.com/learn/${learningModule.slug}`;
  return {
    title: `${learningModule.title} | SatoshisAndRands Learn`,
    description: learningModule.description,
    alternates: { canonical: url },
    openGraph: {
      title: learningModule.title,
      description: learningModule.description,
      url,
      type: "article",
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: learningModule.title,
      description: learningModule.description,
      images: ["/og-image.png"],
    },
  };
}

const categoryColors: Record<string, string> = {
  Security: "#EF233C",
  "Crypto 101": "#06D6A0",
  Trading: "#F5A623",
  Tax: "#F5A623",
};

export default async function ModuleDetailPage({ params }: Props) {
  const { slug } = await params;
  const learningModule = getModuleBySlug(slug);

  if (!learningModule) {
    notFound();
  }

  const borderColor = categoryColors[learningModule.category];
  const formattedDate = learningModule.publishedAt.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: learningModule.title,
    description: learningModule.description,
    datePublished: learningModule.publishedAt.toISOString(),
    dateModified: (learningModule.updatedAt ?? learningModule.publishedAt).toISOString(),
    author: {
      "@type": "Organization",
      name: "SatoshisAndRands",
      url: "https://satoshisandrands.com",
    },
    publisher: {
      "@type": "Organization",
      name: "SatoshisAndRands",
      url: "https://satoshisandrands.com",
      logo: {
        "@type": "ImageObject",
        url: "https://satoshisandrands.com/satslogo.png",
      },
    },
    image: "https://satoshisandrands.com/og-image.png",
    articleSection: learningModule.category,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://satoshisandrands.com/learn/${learningModule.slug}`,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://satoshisandrands.com" },
      { "@type": "ListItem", position: 2, name: "Learn", item: "https://satoshisandrands.com/learn" },
      { "@type": "ListItem", position: 3, name: learningModule.title, item: `https://satoshisandrands.com/learn/${learningModule.slug}` },
    ],
  };

  return (
    <main
      style={{
        background: "var(--bg)",
        color: "var(--white)",
        minHeight: "100vh",
        paddingBottom: "80px",
      }}
    >
      <JsonLd id="learn-article-jsonld" data={articleJsonLd} />
      <JsonLd id="learn-breadcrumb-jsonld" data={breadcrumbJsonLd} />
      {/* Sticky Breadcrumb */}
      <div
        style={{
          position: "sticky",
          top: 0,
          background: "rgba(13, 13, 13, 0.95)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid var(--border)",
          zIndex: 50,
          padding: "12px 0",
        }}
      >
        <FestiveLights />
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 40px",
            fontSize: "13px",
            fontFamily: "'Nunito', sans-serif",
            color: "var(--muted)",
            display: "flex",
            gap: "8px",
          }}
        >
          <Link href="/" style={{ color: "var(--gold)", textDecoration: "none" }}>
            Home
          </Link>
          <span>›</span>
          <Link href="/learn" style={{ color: "var(--gold)", textDecoration: "none" }}>
            Learn
          </Link>
          <span>›</span>
          <span style={{ color: "var(--white)" }}>{learningModule.title}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="learn-detail-content"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "40px",
          display: "flex",
          gap: "40px",
        }}
      >
        {/* Sidebar */}
        <ModuleOutline module={learningModule} />

        {/* Main Content Area */}
        <div
          style={{
            flex: 1,
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Share Button (Top Right) */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: "24px",
            }}
          >
            <div>
              {/* Category Tag */}
              <div
                style={{
                  display: "inline-flex",
                  width: "fit-content",
                  fontSize: "11px",
                  fontFamily: "'Nunito', sans-serif",
                  fontWeight: 700,
                  letterSpacing: "0.5px",
                  color: borderColor,
                  textTransform: "uppercase",
                  marginBottom: "12px",
                }}
              >
                {learningModule.category}
              </div>

              {/* Title */}
              <PageIntro eyebrow="Learn / Go deeper"><h1
                style={{
                  margin: "0 0 12px 0",
                  fontSize: "36px",
                  fontFamily: "'Bebas Neue', sans-serif",
                  color: "var(--white)",
                  letterSpacing: "1px",
                  lineHeight: 1.2,
                }}
              >
                {learningModule.title}
              </h1></PageIntro>

              {/* Metadata */}
              <div
                style={{
                  display: "flex",
                  gap: "16px",
                  fontSize: "12px",
                  fontFamily: "'Space Mono', monospace",
                  color: "var(--muted)",
                  flexWrap: "wrap",
                }}
              >
                <span>{formattedDate}</span>
                <span>·</span>
                <span>{learningModule.estimatedTime} min read</span>
                <span>·</span>
                <span style={{ textTransform: "capitalize" }}>
                  {learningModule.difficulty}
                </span>
                <span>·</span>
                <span>{learningModule.lessons.length} lessons</span>
              </div>
            </div>

            {/* Share Button */}
            <ShareButton
              title={learningModule.title}
              url={`https://satoshisandrands.com/learn/${learningModule.slug}`}
            />
          </div>

          {/* Content Divider */}
          <div
            style={{
              height: "1px",
              background: "var(--border)",
              margin: "24px 0 32px 0",
            }}
          />

          {/* Lesson Content */}
          <LessonContent
            contentHTML={learningModule.contentHTML}
            title={learningModule.title}
            lessons={learningModule.lessons}
          />

          {learningModule.sources && <section className="info-card"><h2>Sources and scope</h2><p>Updated {(learningModule.updatedAt ?? learningModule.publishedAt).toISOString().slice(0, 10)} · Published by <Link href="/about">SatoshisAndRands</Link>. Educational source check; no independent professional tax review is claimed.</p><ul>{learningModule.sources.map(source => <li key={source.url}><a href={source.url}>{source.title}</a></li>)}</ul><Link href="/methodology">Editorial method →</Link></section>}
          {/* Related Modules */}
          <RelatedModules module={learningModule} allModules={modules} />

          {/* Navigation Footer */}
          <div
            style={{
              marginTop: "60px",
              paddingTop: "40px",
              borderTop: "1px solid var(--border)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Link
              href="/learn"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "14px",
                fontFamily: "'Nunito', sans-serif",
                color: "var(--gold)",
                textDecoration: "none",
                transition: "all 0.2s",
              }}
              className="back-link"
            >
              ← Back to Learning Hub
            </Link>

            {/* Next Module CTA (optional) */}
            <div
              style={{
                fontSize: "12px",
                fontFamily: "'Space Mono', monospace",
                color: "var(--muted)",
              }}
            >
              Module {modules.indexOf(learningModule) + 1} of {modules.length}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid var(--border)",
          padding: "40px",
          textAlign: "center",
          color: "var(--muted)",
          fontSize: "13px",
          fontFamily: "'Nunito', sans-serif",
        }}
      >
        <p style={{ margin: "0 0 12px 0" }}>
          © 2026 SatoshisAndRands. Education resources for South Africa.
        </p>
        <p style={{ margin: 0, fontSize: "12px" }}>
          Not financial advice. Always do your own research (DYOR) and consult
          professionals.
        </p>
      </footer>
    </main>
  );
}
