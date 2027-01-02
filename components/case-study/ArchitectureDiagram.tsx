export default function ArchitectureDiagram(): React.JSX.Element {
  const boxFill = "rgba(255,255,255,0.04)";
  const boxStroke = "rgba(255,255,255,0.16)";
  const chipFill = "rgba(52,211,153,0.08)";
  const chipStroke = "#34d399";
  const titleFill = "#e5e7eb";
  const subFill = "rgba(255,255,255,0.55)";
  const arrowStroke = "rgba(255,255,255,0.45)";

  return (
    <figure
      data-testid="architecture-diagram"
      className="rounded-xl border border-white/10 bg-black/20 p-2 md:p-4"
    >
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="System architecture diagram">
      <svg
        viewBox="0 0 960 720"
        role="img"
        aria-labelledby="architecture-arch-title architecture-arch-desc"
        className="h-auto min-w-[700px] w-full"
      >
        <title id="architecture-arch-title">Ayah Assistant deployment topology</title>
        <desc id="architecture-arch-desc">
          Browser traffic enters the Next.js app on Vercel whose route-handler proxy forwards
          requests to a Dockerized FastAPI gateway. The gateway owns routing strategy and provider
          health scoring, persists durable records to PostgreSQL, and calls the LLM provider pool.
          Telemetry flows back to the UI status panels.
        </desc>
        <defs>
          <marker
            id="architecture-arch-arrow"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="rgba(255,255,255,0.5)" />
          </marker>
          <marker
            id="architecture-arch-arrow-teal"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#34d399" />
          </marker>
        </defs>

        {/* Browser */}
        <rect x="390" y="24" width="180" height="54" rx="10" fill={boxFill} stroke={boxStroke} />
        <text x="480" y="48" textAnchor="middle" fontSize="14" fontWeight="600" fill={titleFill}>
          Browser
        </text>
        <text x="480" y="66" textAnchor="middle" fontSize="11" fill={subFill}>
          chat session
        </text>

        <line x1="480" y1="78" x2="480" y2="210" stroke={arrowStroke} strokeWidth="1.5" markerEnd="url(#architecture-arch-arrow)" />

        {/* Vercel / Next.js */}
        <rect x="250" y="212" width="460" height="104" rx="12" fill={boxFill} stroke={boxStroke} />
        <text x="480" y="238" textAnchor="middle" fontSize="14" fontWeight="600" fill={titleFill}>
          Vercel — Next.js · TypeScript
        </text>
        <rect x="270" y="252" width="200" height="48" rx="8" fill={chipFill} stroke={chipStroke} strokeOpacity="0.5" />
        <text x="370" y="272" textAnchor="middle" fontSize="12" fontWeight="600" fill={titleFill}>
          Chat UI
        </text>
        <text x="370" y="288" textAnchor="middle" fontSize="10" fill={subFill}>
          status panels
        </text>
        <rect x="490" y="252" width="200" height="48" rx="8" fill={chipFill} stroke={chipStroke} strokeOpacity="0.5" />
        <text x="590" y="272" textAnchor="middle" fontSize="12" fontWeight="600" fill={titleFill}>
          Route-handler proxy
        </text>
        <text x="590" y="288" textAnchor="middle" fontSize="10" fill={subFill}>
          typed contract
        </text>

        <line x1="480" y1="316" x2="480" y2="370" stroke={arrowStroke} strokeWidth="1.5" markerEnd="url(#architecture-arch-arrow)" />

        {/* FastAPI gateway */}
        <rect x="250" y="372" width="460" height="116" rx="12" fill={boxFill} stroke={boxStroke} />
        <text x="480" y="398" textAnchor="middle" fontSize="14" fontWeight="600" fill={titleFill}>
          Dockerized FastAPI backend
        </text>
        <rect x="270" y="412" width="200" height="56" rx="8" fill={chipFill} stroke={chipStroke} strokeOpacity="0.5" />
        <text x="370" y="434" textAnchor="middle" fontSize="12" fontWeight="600" fill={titleFill}>
          Routing engine
        </text>
        <text x="370" y="450" textAnchor="middle" fontSize="10" fill={subFill}>
          strategy + health scoring
        </text>
        <rect x="490" y="412" width="200" height="56" rx="8" fill={chipFill} stroke={chipStroke} strokeOpacity="0.5" />
        <text x="590" y="434" textAnchor="middle" fontSize="12" fontWeight="600" fill={titleFill}>
          Provider adapters
        </text>
        <text x="590" y="450" textAnchor="middle" fontSize="10" fill={subFill}>
          normalized contracts
        </text>

        {/* Postgres + Redis */}
        <rect x="36" y="386" width="170" height="52" rx="10" fill={boxFill} stroke={boxStroke} />
        <text x="121" y="408" textAnchor="middle" fontSize="13" fontWeight="600" fill={titleFill}>
          PostgreSQL
        </text>
        <text x="121" y="424" textAnchor="middle" fontSize="10" fill={subFill}>
          durable records
        </text>
        <rect x="36" y="452" width="170" height="52" rx="10" fill={boxFill} stroke={boxStroke} />
        <text x="121" y="474" textAnchor="middle" fontSize="13" fontWeight="600" fill={titleFill}>
          Redis
        </text>
        <text x="121" y="490" textAnchor="middle" fontSize="10" fill={subFill}>
          cache · worker state
        </text>
        <line x1="250" y1="412" x2="210" y2="412" stroke={arrowStroke} strokeWidth="1.5" markerEnd="url(#architecture-arch-arrow)" />
        <line x1="250" y1="478" x2="210" y2="478" stroke={arrowStroke} strokeWidth="1.5" markerEnd="url(#architecture-arch-arrow)" />

        {/* Provider pool */}
        <text x="480" y="548" textAnchor="middle" fontSize="11" fill={subFill} letterSpacing="1.5">
          LLM PROVIDER POOL
        </text>
        <line x1="380" y1="488" x2="182" y2="566" stroke={arrowStroke} strokeWidth="1.5" markerEnd="url(#architecture-arch-arrow)" />
        <line x1="480" y1="488" x2="480" y2="566" stroke={arrowStroke} strokeWidth="1.5" markerEnd="url(#architecture-arch-arrow)" />
        <line x1="580" y1="488" x2="778" y2="566" stroke={arrowStroke} strokeWidth="1.5" markerEnd="url(#architecture-arch-arrow)" />

        <rect x="70" y="568" width="220" height="64" rx="10" fill={boxFill} stroke={boxStroke} />
        <text x="180" y="594" textAnchor="middle" fontSize="13" fontWeight="600" fill={titleFill}>
          OpenAI
        </text>
        <text x="180" y="612" textAnchor="middle" fontSize="10" fill={subFill}>
          routing candidate · config
        </text>
        <rect x="370" y="568" width="220" height="64" rx="10" fill={boxFill} stroke={boxStroke} />
        <text x="480" y="594" textAnchor="middle" fontSize="13" fontWeight="600" fill={titleFill}>
          Anthropic
        </text>
        <text x="480" y="612" textAnchor="middle" fontSize="10" fill={subFill}>
          routing candidate · config
        </text>
        <rect x="670" y="568" width="220" height="64" rx="10" fill={boxFill} stroke={boxStroke} />
        <text x="780" y="594" textAnchor="middle" fontSize="13" fontWeight="600" fill={titleFill}>
          Local · Ollama
        </text>
        <text x="780" y="612" textAnchor="middle" fontSize="10" fill={subFill}>
          privacy-sensitive prompts
        </text>

        {/* Telemetry loop */}
        <path
          d="M 710 430 L 906 430 L 906 264 L 714 264"
          fill="none"
          stroke="#34d399"
          strokeWidth="1.5"
          strokeDasharray="6 5"
          markerEnd="url(#architecture-arch-arrow-teal)"
        />
        <text
          x="924"
          y="347"
          textAnchor="middle"
          fontSize="11"
          fill="#34d399"
          transform="rotate(-90 924 347)"
        >
          telemetry · health signals → status panels
        </text>

        {/* Footnote */}
        <text x="480" y="692" textAnchor="middle" fontSize="12" fill="rgba(255,255,255,0.45)">
          Docker keeps the backend runtime reproducible across environments.
        </text>
      </svg>
      </div>

      <p className="mb-2 mt-2 pl-2 text-[11px] text-white/50 md:hidden">← Swipe to explore the diagram →</p>

      <figcaption className="mt-3 border-t border-white/10 pt-3 text-sm text-white/70">
        <p className="font-medium text-white/85">How the system fits together</p>
        <ul className="mt-2 list-inside list-disc space-y-1 text-sm leading-relaxed">
          <li>Vercel hosts the Next.js UI, which proxies chat requests through route handlers.</li>
          <li>A Dockerized FastAPI backend owns routing strategy, provider health scoring, and response normalization.</li>
          <li>PostgreSQL keeps durable records; Redis backs cache, worker, and runtime coordination paths.</li>
          <li>A config-driven pool of LLM providers supplies inference; telemetry flows back to the UI status panels.</li>
        </ul>
      </figcaption>
    </figure>
  );
}
