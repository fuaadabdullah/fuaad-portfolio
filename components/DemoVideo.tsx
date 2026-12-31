import type { Project } from "@/data/projects";

/**
 * Self-hosted demo walkthrough. Native controls, preload="none" so the
 * video bytes only load on play, poster frame, no autoplay. The caption
 * describes the content for anyone who can't or doesn't want to play it.
 */
export default function DemoVideo({
  demoVideo,
}: {
  demoVideo: NonNullable<Project["demoVideo"]>;
}): React.JSX.Element {
  return (
    <figure id="demo-video" className="mb-8">
      <video
        controls
        preload="none"
        poster={demoVideo.poster}
        aria-label={demoVideo.label}
        className="aspect-video w-full rounded-xl border border-white/10 bg-black"
      >
        <source src={demoVideo.src} type="video/mp4" />
        Your browser does not support embedded video.{" "}
        <a href={demoVideo.src}>Download the demo video (MP4)</a> instead.
      </video>
      <figcaption className="mt-3 text-sm leading-relaxed text-white/60">
        {demoVideo.caption}
      </figcaption>
    </figure>
  );
}
