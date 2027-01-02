import "highlight.js/styles/github-dark.css";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllSlugs, getPostBySlug, formatDate } from "@/lib/blog";
import { MDXRemote } from "next-mdx-remote/rsc";
import { useMDXComponents as getMDXComponents } from "@/mdx-components";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { BlogCTA } from "@/components/BlogCTA";
import type { Metadata } from "next";

const categoryColors = {
  essay: "bg-[var(--color-accent-soft)] text-[var(--color-accent)] border-[var(--color-border)]",
  "release-note": "bg-[var(--color-accent-soft)] text-[var(--color-accent)] border-[var(--color-border)]",
  tutorial: "bg-[var(--color-accent-soft)] text-[var(--color-accent)] border-[var(--color-border)]",
};

export async function generateStaticParams(): Promise<{ slug: string; }[]> {
  const slugs = getAllSlugs();
  return slugs.map(slug => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: `${post.title} - Fuaad Abdullah`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      url: `/blog/${slug}`,
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: ["Fuaad Abdullah"],
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: ["/twitter-image"],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }): Promise<React.JSX.Element> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const components = getMDXComponents({});

  return (
    <article className="page-shell !max-w-3xl">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1 text-white/60 hover:text-[color:var(--color-accent)] transition-colors mb-8"
      >
        ← Back to blog
      </Link>

      <header className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <span className={`text-xs font-medium px-2 py-1 rounded border ${categoryColors[post.category]}`}>
            {post.category === "release-note" ? "Release Note" : post.category.charAt(0).toUpperCase() + post.category.slice(1)}
          </span>
          <time className="text-sm text-white/60">{formatDate(post.date)}</time>
        </div>

        <h1 className="page-heading mb-6">
          {post.title}
        </h1>

        {post.excerpt && (
          <p className="text-xl text-white/80 leading-relaxed">
            {post.excerpt}
          </p>
        )}

        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {post.tags.map(tag => (
              <span key={tag} className="text-xs text-white/50 bg-white/5 px-2 py-1 rounded">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </header>

      <div className="article-body">
        <MDXRemote
          source={post.content}
          components={components}
          options={{
            mdxOptions: {
              remarkPlugins: [remarkGfm],
              rehypePlugins: [rehypeHighlight],
            },
          }}
        />
      </div>

      {/* Strategic CTA based on post content */}
      <BlogCTA variant="services" />

      <footer className="mt-12 pt-8 border-t border-white/10">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-[color:var(--color-accent)] hover:underline font-medium"
        >
          ← Back to all posts
        </Link>
      </footer>
    </article>
  );
}
