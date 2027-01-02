import { ImageResponse } from "next/og";
import { renderProjectSocialImage } from "@/lib/project-social-image";

export const alt = "Project Details";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function Image({ params }: Props): Promise<ImageResponse> {
  const { slug } = await params;
  return renderProjectSocialImage(slug, size);
}
