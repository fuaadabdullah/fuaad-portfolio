import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "content/blog");

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  category: "essay" | "release-note" | "tutorial";
  tags?: string[];
  content: string;
}

export interface BlogPostMetadata {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  category: "essay" | "release-note" | "tutorial";
  tags?: string[];
}

function asText(value: unknown, fallback: string): string {
  return typeof value === "string" && value !== "" ? value : fallback;
}

function asTags(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

function asDate(value: unknown): string {
  if (typeof value === "string" && value !== "") return value;
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value.toISOString();
  return new Date().toISOString();
}

function asCategory(value: unknown): BlogPostMetadata["category"] {
  return value === "release-note" || value === "tutorial" || value === "essay" ? value : "essay";
}

function getFallbackTitle(slug: string): string {
  const words = slug
    .split("-")
    .map(part => part.trim())
    .filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1));

  return words.join(" ") || "Post";
}

// Ensure blog directory exists
function ensureBlogDirectory(): void {
  if (!fs.existsSync(postsDirectory)) {
    fs.mkdirSync(postsDirectory, { recursive: true });
  }
}

export function getAllPosts(): BlogPostMetadata[] {
  ensureBlogDirectory();
  
  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames
    .filter(fileName => fileName.endsWith(".mdx"))
    .map(fileName => {
      const slug = fileName.replace(/\.mdx$/, "");
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data } = matter(fileContents);

      return {
        slug,
        title: asText(data.title, getFallbackTitle(slug)),
        date: asDate(data.date),
        excerpt: asText(data.excerpt, ""),
        category: asCategory(data.category),
        tags: asTags(data.tags),
      };
    });

  // Sort posts by date (newest first)
  return allPostsData.sort((a, b) => {
    if (a.date < b.date) {
      return 1;
    } else {
      return -1;
    }
  });
}

export function getPostBySlug(slug: string): BlogPost | null {
  ensureBlogDirectory();
  
  try {
    const fullPath = path.join(postsDirectory, `${slug}.mdx`);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);

    return {
      slug,
      title: asText(data.title, getFallbackTitle(slug)),
      date: asDate(data.date),
      excerpt: asText(data.excerpt, ""),
      category: asCategory(data.category),
      tags: asTags(data.tags),
      content,
    };
  } catch {
    return null;
  }
}

export function getAllSlugs(): string[] {
  ensureBlogDirectory();
  
  const fileNames = fs.readdirSync(postsDirectory);
  return fileNames
    .filter(fileName => fileName.endsWith(".mdx"))
    .map(fileName => fileName.replace(/\.mdx$/, ""));
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  // Date-only strings parse as UTC midnight; formatting in local time shows the previous day in US timezones
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
