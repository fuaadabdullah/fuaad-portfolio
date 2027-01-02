// app/lore/page.tsx
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { aboutPhotos } from "@/data/aboutPhotos";
import { loreChapters, loreFolders, loreQuotes } from "@/data/lore";

export const metadata = {
  alternates: { canonical: "/lore" },
  openGraph: { url: "/lore", images: ["/opengraph-image"] },
  title: "Lore - Fuaad Abdullah",
  description:
    "The story so far: Jeddah to Atlanta, markets to building, economics toward actuarial science. Fuaad Abdullah in chapters.",
};

export default function LorePage(): React.JSX.Element {
  return (
    <div className="page-shell">
      <PageHeader label="The lore" title="Previously, on Fuaad…">
        <p>
          Jeddah → Atlanta. Charts → code. Economics → actuarial. The story
          so far, in chapters — swipe energy, no swiping required.
        </p>
      </PageHeader>

      {/* Photo dump */}
      <section aria-label="Photo dump" className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {aboutPhotos.map((photo, index) => (
          <div
            key={photo.src}
            className={`relative overflow-hidden rounded-lg bg-[color:var(--color-coal)] ring-1 ring-white/10 ${
              index === 0 ? "col-span-2 h-56 md:col-span-1 md:h-64" : "h-40 md:h-64"
            }`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-cover object-center"
              sizes="(min-width: 1024px) 20vw, (min-width: 768px) 30vw, 45vw"
              priority
              loading="eager"
              fetchPriority="high"
            />
          </div>
        ))}
      </section>

      {/* Chapters */}
      <section aria-label="Story chapters" className="section-space">
        <h2 className="section-title">The chapters</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-2">
          {loreChapters.map((chapter) => (
            <li
              key={chapter.era}
              className="rounded-2xl border border-[var(--color-border)] bg-[color:var(--color-coal)] p-6 shadow-[inset_0_1px_0_#ffffff0d,0_12px_32px_#00000026]"
            >
              <p className="eyebrow">{chapter.era}</p>
              <h3 className="mt-3 text-2xl font-semibold">{chapter.title}</h3>
              {chapter.body.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className="mt-4 leading-relaxed text-[var(--color-muted)]"
                >
                  {paragraph}
                </p>
              ))}
              <ul aria-label="Chapter tags" className="mt-5 flex flex-wrap gap-2">
                {chapter.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-[var(--color-border)] px-3 py-1 text-xs text-[var(--color-muted)]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {/* Quote cards */}
      <section aria-label="House rules" className="section-space">
        <h2 className="section-title">House rules</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {loreQuotes.map((quote) => (
            <blockquote
              key={quote}
              className="rounded-2xl border border-[var(--color-border)] bg-[color:var(--color-coal)] p-8 text-center shadow-[inset_0_1px_0_#ffffff0d,0_12px_32px_#00000026]"
            >
              <p className="text-xl font-medium leading-snug">“{quote}”</p>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Saved folders */}
      <section aria-label="What I collect" className="section-space">
        <h2 className="section-title">The saved folder</h2>
        <p className="intro-text mt-4">
          You can tell a lot about a person by what they save. Mine runs on
          six themes:
        </p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loreFolders.map((folder) => (
            <li
              key={folder.name}
              className="rounded-2xl border border-[var(--color-border)] bg-[color:var(--color-coal)] p-6 shadow-[inset_0_1px_0_#ffffff0d,0_12px_32px_#00000026]"
            >
              <h3 className="text-lg font-semibold">{folder.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                {folder.note}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Next chapter CTA */}
      <section aria-label="Next chapter" className="section-space">
        <h2 className="section-title">Next chapter?</h2>
        <p className="intro-text mt-4">
          Part-time tax and bookkeeping, fintech and AI internships, select
          contract builds — remote or Atlanta-hybrid. If your team belongs in
          the next chapter, say the word.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/contact" className="button button-primary">
            Start a conversation
          </Link>
          <Link href="/portfolio" className="button button-secondary">
            See the work
          </Link>
        </div>
      </section>
    </div>
  );
}
