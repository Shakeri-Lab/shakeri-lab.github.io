import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { news } from "@/data/news";
import type { NewsItem } from "@/types";

// Phones and tablets start with this many items. The desktop panel scrolls through all of them.
const INITIAL_ITEMS = 6;

function NewsEntry({ item, hidden }: { item: NewsItem; hidden: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);
  const contentRef = useRef<HTMLParagraphElement>(null);

  // Only offer "See more" when the copy is actually clipped (measured while collapsed).
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const measure = () => {
      if (!expanded) setOverflows(el.scrollHeight > el.clientHeight + 2);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [expanded]);

  const canToggle = overflows || expanded || Boolean(item.image);

  return (
    <div className={`border-b border-[var(--border)] pb-4 last:border-0 ${hidden ? "hidden xl:block" : ""}`}>
      <p className="text-xs text-[var(--muted)]">{item.date}</p>
      <h3 className="text-sm font-semibold text-[var(--muted-strong)]">{item.title}</h3>

      <p
        ref={contentRef}
        className={`text-sm text-[var(--muted)] ${expanded ? "" : "line-clamp-3"}`}
      >
        {item.content}
      </p>

      {canToggle && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="mt-1 rounded text-sm font-medium text-[var(--link)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]"
        >
          {expanded ? "See less" : "See more"}
        </button>
      )}

      {expanded && item.image && (
        <div className="mt-3 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] p-2">
          <Image
            src={item.image.src}
            alt={item.image.alt}
            width={item.image.width}
            height={item.image.height}
            className="mx-auto h-auto max-h-[360px] w-auto max-w-full rounded-md object-contain"
          />
        </div>
      )}

      {item.links && item.links.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
          {item.links.map((link, linkIndex) => (
            <Link
              key={linkIndex}
              href={link.url}
              className="inline-flex items-center gap-1 text-sm text-[var(--link)] hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.text} →
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function NewsCard() {
  const [showAll, setShowAll] = useState(false);

  return (
    <Card className="xl:absolute xl:inset-0 xl:flex xl:flex-col">
      <CardHeader>
        <CardTitle className="text-base">News</CardTitle>
      </CardHeader>
      <CardContent className="relative xl:flex xl:min-h-0 xl:flex-1 xl:flex-col">
        <div
          role="region"
          aria-label="Lab news"
          tabIndex={0}
          className="grid content-start gap-x-8 gap-y-4 rounded sm:grid-cols-2 xl:grid-cols-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] xl:min-h-0 xl:flex-1 xl:overflow-y-auto xl:pr-2 xl:pb-16 xl:scrollbar-thin"
        >
          {news.map((item, index) => (
            <NewsEntry key={index} item={item} hidden={!showAll && index >= INITIAL_ITEMS} />
          ))}
        </div>

        {news.length > INITIAL_ITEMS && (
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            aria-expanded={showAll}
            className="mt-4 min-h-11 w-full rounded-2xl border border-[var(--link)] px-4 text-sm font-semibold text-[var(--link)] transition-colors hover:bg-[var(--link)] hover:text-[var(--on-link)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)] xl:hidden"
          >
            {showAll ? "Show latest news only" : `Show all ${news.length} news items`}
          </button>
        )}

        {/* Scroll indicator */}
        <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 right-0 hidden h-20 items-end justify-center rounded-b-xl bg-gradient-to-t from-[var(--surface)] from-45% to-transparent pb-2 text-sm text-[var(--muted)] xl:flex">
          Scroll for more ↓
        </div>
      </CardContent>
    </Card>
  );
}
