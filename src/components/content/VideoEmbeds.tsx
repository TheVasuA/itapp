'use client';

// VideoEmbeds — renders up to 3 related videos in a single column, one by one.
// Only one video can play at a time — clicking a new video stops the previous.
// Renders nothing when there are no valid videos.

import { useState } from 'react';
import { Play } from 'lucide-react';
import type { VideoRef } from '@/lib/types';

const VIDEO_ID_RE = /^[A-Za-z0-9_-]{11}$/;

/** The YouTube API returns HTML-escaped titles (e.g. "&amp;"); decode them. */
const ENTITIES: Record<string, string> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&apos;': "'",
};
function decodeEntities(text: string) {
  return text.replace(/&(amp|lt|gt|quot|apos|#39);/g, (m) => ENTITIES[m] ?? m);
}

function VideoCard({
  video,
  isPlaying,
  onPlay,
}: {
  video: VideoRef;
  isPlaying: boolean;
  onPlay: () => void;
}) {
  const [broken, setBroken] = useState(false);

  if (broken) return null;

  const title = decodeEntities(video.title);
  const channel = video.channel ? decodeEntities(video.channel) : '';

  const thumb =
    video.thumbnail || `https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`;

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      <div className="relative aspect-video w-full bg-zinc-900">
        {isPlaying ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${video.videoId}?autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <button
            type="button"
            onClick={onPlay}
            aria-label={`Play video: ${title}`}
            className="group absolute inset-0 h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumb}
              alt=""
              loading="lazy"
              onError={() => setBroken(true)}
              className="h-full w-full object-cover"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-black/65 text-white shadow-lg ring-4 ring-white/10 backdrop-blur-sm motion-safe:transition-transform motion-safe:group-hover:scale-110">
                <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
              </span>
            </span>
          </button>
        )}
      </div>
      <div className="p-3">
        <p className="line-clamp-2 text-sm font-medium leading-snug">{title}</p>
        {channel ? (
          <p className="mt-1 truncate text-xs text-muted-foreground">{channel}</p>
        ) : null}
      </div>
    </div>
  );
}

export default function VideoEmbeds({ videos = [] }: { videos?: VideoRef[] }) {
  // Track which video is currently playing (by videoId). Only one at a time.
  const [activeId, setActiveId] = useState<string | null>(null);

  const valid = (videos || [])
    .filter((v) => v && VIDEO_ID_RE.test(v.videoId) && v.title)
    .slice(0, 3);

  if (valid.length === 0) return null;

  return (
    <section className="my-8">
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Suggested videos
      </h2>
      <div className="flex flex-col gap-4">
        {valid.map((video) => (
          <VideoCard
            key={video.videoId}
            video={video}
            isPlaying={activeId === video.videoId}
            onPlay={() => setActiveId(video.videoId)}
          />
        ))}
      </div>
    </section>
  );
}
