"use client";

import { linkGlossaryTerms } from "@/utils/linkGlossaryTerms";
import type { Lesson } from "@/content/learn/modules";

interface LessonContentProps {
  contentHTML: string;
  title: string;
  lessons?: Lesson[];
}

export function LessonContent({ contentHTML, lessons }: LessonContentProps) {
  const withAnchors=addAnchors(contentHTML,lessons);

  // Auto-link glossary terms in the content
  const linkedContent = linkGlossaryTerms(withAnchors);

  return (
    <article
      style={{
        flex: 1,
        color: "var(--white)",
      }}
    >
      {/* Article Content */}
      <div
        className="article-body"
        style={{
          fontSize: "15px",
          fontFamily: "'Nunito', sans-serif",
          lineHeight: 1.7,
          color: "var(--muted)",
        }}
        dangerouslySetInnerHTML={{ __html: linkedContent }}
      />
    </article>
  );
}


function addAnchors(contentHTML:string,lessons?:Lesson[]){
  // Give each section heading an id matching the corresponding lesson, so the
  // sidebar outline can anchor-link to it and scroll-spy can track it. Headings
  // are assigned in document order (verified 1:1 with lessons across all modules).
  let headingIndex = 0;
  return contentHTML.replace(/<h3(\s[^>]*)?>/g, (match, attrs = "") => {
    if (/\bid=/.test(attrs)) return match; // don't clobber an explicit id
    const id = lessons?.[headingIndex]?.id ?? `section-${headingIndex + 1}`;
    headingIndex += 1;
    return `<h3${attrs} id="${id}">`;
  });

}
