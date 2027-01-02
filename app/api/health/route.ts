import fs from "node:fs";
import path from "node:path";

const blogDirectory = path.join(process.cwd(), "content/blog");

export function GET(): Response {
  try {
    fs.accessSync(blogDirectory, fs.constants.R_OK);
    fs.readdirSync(blogDirectory);
    return Response.json({ status: "ok" });
  } catch {
    return Response.json({ status: "error", blog: "unreadable" }, { status: 503 });
  }
}
