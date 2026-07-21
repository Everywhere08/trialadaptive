"use client";

import { Question } from "@/lib/types";
import { BookOpen, ImageIcon, Video } from "lucide-react";

/** Placeholder shown when a media slot exists but hasn't been filled in yet. */
function MediaPlaceholder({
  icon: Icon,
  label,
  hint,
}: {
  icon: typeof Video;
  label: string;
  hint: string;
}) {
  return (
    <div className="mb-6 flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border bg-secondary/40 px-6 py-10 text-center">
      <span className="grid size-12 place-items-center rounded-2xl bg-secondary">
        <Icon className="size-6 text-muted-foreground" />
      </span>
      <p className="text-sm font-medium">{label}</p>
      <p className="max-w-xs text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}

/** Renders the optional stimulus (video / image / reading) above a question. */
export function MediaStimulus({ question }: { question: Question }) {
  const media = question.media;
  if (!media) return null;

  if (media.type === "youtube") {
    if (!media.src.trim()) {
      return (
        <MediaPlaceholder
          icon={Video}
          label="Video coming soon"
          hint="A teacher will add the video here before the assessment goes live."
        />
      );
    }
    return (
      <figure className="mb-6 overflow-hidden rounded-2xl border border-border bg-black shadow-sm">
        <div className="relative aspect-video w-full">
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${media.src}`}
            title="Video stimulus"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </div>
        {media.caption && (
          <figcaption className="bg-card px-4 py-2 text-xs text-muted-foreground">
            {media.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  if (media.type === "image") {
    if (!media.src.trim()) {
      return (
        <MediaPlaceholder
          icon={ImageIcon}
          label="Image coming soon"
          hint="A teacher will add the image for this question."
        />
      );
    }
    return (
      <figure className="mb-6 overflow-hidden rounded-2xl border border-border shadow-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={media.src}
          alt={media.caption ?? "Question image"}
          className="max-h-80 w-full object-cover"
          loading="lazy"
        />
        {media.caption && (
          <figcaption className="bg-card px-4 py-2 text-xs text-muted-foreground">
            {media.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  // reading
  if (!media.src.trim()) {
    return (
      <MediaPlaceholder
        icon={BookOpen}
        label="Reading passage coming soon"
        hint="A teacher will add the explanation text for students to read here."
      />
    );
  }
  return (
    <figure className="mb-6 rounded-2xl border border-border bg-secondary/40 p-5">
      <figcaption className="mb-3 flex items-center gap-2 text-xs font-medium text-muted-foreground">
        <BookOpen className="size-4" /> Reading passage
      </figcaption>
      <div className="prose prose-sm max-w-none text-sm leading-relaxed text-foreground/90">
        {media.src.split("\n").map((p, i) => (
          <p key={i} className="mb-3 last:mb-0">
            {p}
          </p>
        ))}
      </div>
    </figure>
  );
}
