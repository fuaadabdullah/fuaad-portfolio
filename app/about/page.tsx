// app/about/page.tsx
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import Link from "next/link";
import { aboutPhotos } from "../../data/aboutPhotos";

export const metadata = {
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", images: ["/opengraph-image"] },
  title: "About - Fuaad Abdullah",
  description:
    "Economics student working toward actuarial science, trader, and builder connecting disciplined decision-making with real-world software systems and problem-solving.",
};

export default function AboutPage(): React.JSX.Element {
  return (
    <div className="page-shell space-y-12">
      {/* Intro */}
      <section className="space-y-4">
        <PageHeader
          label="The person behind the work"
          title="Economics student. Trader. Builder."
        >
          <p>Saudi raised. Atlanta based. Curious about how things work. For the full story in chapters, see <Link href="/lore" className="text-link">the lore</Link>.</p>
        </PageHeader>
        <div className="max-w-[65ch] space-y-5 text-[var(--color-muted)] text-lg leading-relaxed">
          <p>
            I'm Fuaad. Saudi raised, Atlanta based. I grew up playing a lot of
            soccer, recently got interested in tennis, and I'll happily sit and
            watch basketball for hours. When I'm not on some finance or code
            thing, I'm probably gaming, checking scores, or zoning out while I
            build little ecosystems in tanks.
          </p>
          <p>
            I'm Muslim and that's a big part of how I move, what I care about,
            and how I try to treat people. I came to the US to keep studying and
            stretch my world a bit, but at my core I'm a pretty chill, observant
            person who likes simple things: good people, good food, good vibes,
            and a life that feels honest to who I am.
          </p>
          <p>
            Finance is not a side note in my story. I trade, review risk, and
            live in numbers-heavy decisions, so when I build for traders or
            other operators who care about precision, I'm building from my own
            workflow instead of guessing what the job feels like.
          </p>
          <p>
            The reason I keep building is that software gives me a way to turn
            abstract economics ideas into something testable. Studying economics
            taught me to think about incentives, uncertainty, and downside.
            Trading made those ideas immediate. Building tools is how I close
            the gap between theory and behavior, whether that means making risk
            clearer, reducing workflow friction, or turning messy decisions into
            processes you can actually learn from.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-3 gap-4" aria-label="Photos">
        {aboutPhotos.map((p) => (
          <div
            key={p.src}
            className="relative h-40 md:h-56 lg:h-64 rounded-lg overflow-hidden bg-[color:var(--color-coal)] ring-1 ring-white/10"
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              className="object-cover object-center"
              sizes="(min-width: 1024px) 20vw, (min-width: 768px) 30vw, 45vw"
            />
          </div>
        ))}
      </section>

      {/* Short "stats" row */}
      <section className="grid gap-6 md:grid-cols-3 text-sm text-white/70">
        <div>
          <p className="font-semibold text-white">Now</p>
          <p>
            GSU economics (60 of 120 credits, target May 2028), working toward actuarial science and studying for SOA Exam P · building risk tools, AyahOS, and client projects.
          </p>
        </div>
        <div>
          <p className="font-semibold text-white">Next 1–2 years</p>
          <p>
            Day trading stack, gold import/export groundwork, stronger brand.
          </p>
        </div>
        <div>
          <p className="font-semibold text-white">How I work</p>
          <p>Low noise, high clarity, data first, ego last.</p>
        </div>
      </section>
    </div>
  );
}
