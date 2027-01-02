import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import Image from "next/image";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-8 mb-4 first:mt-0">
        {children}
      </h2>
    ),
    h2: ({ children }) => (
      <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mt-8 mb-4">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl md:text-2xl font-semibold tracking-tight mt-6 mb-3">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="text-lg md:text-xl font-semibold mt-6 mb-2">
        {children}
      </h4>
    ),
    p: ({ children }) => (
      <p className="text-white/90 leading-relaxed mb-4">
        {children}
      </p>
    ),
    a: ({ href, children }) => {
      const isExternal = href?.startsWith("http") === true;
      if (isExternal) {
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[color:var(--color-accent)] underline decoration-[var(--color-accent)]/50 hover:decoration-current transition-colors"
          >
            {children}
            <span className="sr-only">{" (opens in a new tab)"}</span>
          </a>
        );
      }
      return (
        <Link href={href !== undefined && href !== "" ? href : "#"} className="text-[color:var(--color-accent)] underline decoration-[var(--color-accent)]/50 hover:decoration-current transition-colors">
          {children}
        </Link>
      );
    },
    ul: ({ children }) => (
      <ul className="list-disc list-inside space-y-2 mb-4 text-white/90">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal list-inside space-y-2 mb-4 text-white/90">
        {children}
      </ol>
    ),
    li: ({ children }) => (
      <li className="leading-relaxed">
        {children}
      </li>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-[color:var(--color-accent)] pl-4 italic my-6 text-white/80">
        {children}
      </blockquote>
    ),
    code: ({ children, className }) => {
      const isInline = className === undefined || className === "";
      if (isInline) {
        return (
          <code className="bg-white/10 text-[color:var(--color-accent)] px-1.5 py-0.5 rounded text-sm font-mono">
            {children}
          </code>
        );
      }
      return (
        <code className={className}>
          {children}
        </code>
      );
    },
    pre: ({ children }) => (
      <pre tabIndex={0} className="bg-white/5 border border-white/10 rounded-lg p-4 overflow-x-auto mb-6 text-sm">
        {children}
      </pre>
    ),
    input: (props) => (
      <input {...props} aria-label={props.type === "checkbox" ? "Task list item" : undefined} />
    ),
    img: ({ src, alt }) => (
      <span className="block my-6">
        <Image
          src={typeof src === "string" && src !== "" ? src : ""}
          alt={typeof alt === "string" && alt !== "" ? alt : ""}
          width={800}
          height={400}
          className="rounded-lg border border-white/10"
        />
      </span>
    ),
    hr: () => (
      <hr className="border-white/10 my-8" />
    ),
    table: ({ children }) => (
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-white/10">
          {children}
        </table>
      </div>
    ),
    th: ({ children }) => (
      <th className="border border-white/10 bg-white/5 px-4 py-2 text-left font-semibold">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="border border-white/10 px-4 py-2 text-white/90">
        {children}
      </td>
    ),
    ...components,
  };
}
