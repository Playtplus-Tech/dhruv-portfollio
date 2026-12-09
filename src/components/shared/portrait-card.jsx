"use client";

import { useState } from "react";
import Image from "next/image";

export default function PortraitCard({ portrait, preload = false }) {
  const [failedSrc, setFailedSrc] = useState(null);

  return (
    <figure className="relative w-full overflow-hidden rounded-[1.65rem] border border-outline-variant bg-surface-container-low">
      <div
        className="relative"
        style={{ aspectRatio: portrait.width + " / " + portrait.height }}
      >
        {failedSrc === portrait.src ? (
          <div
            role="img"
            aria-label={portrait.alt + " (image unavailable)"}
            className="absolute inset-0 grid place-content-center gap-2 bg-linear-to-b from-surface-container to-surface px-4 text-center"
          >
            <span
              aria-hidden="true"
              className="font-headline text-display-md text-on-surface"
            >
              DRP<span className="text-primary">.</span>
            </span>
            <span
              aria-hidden="true"
              className="font-label text-label-xs uppercase text-outline"
            >
              Portrait unavailable
            </span>
          </div>
        ) : (
          <Image
            src={portrait.src}
            alt={portrait.alt}
            fill
            preload={preload}
            sizes="(max-width: 384px) calc(100vw - 32px), 352px"
            className="object-contain"
            onError={() => setFailedSrc(portrait.src)}
          />
        )}

        <div
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-surface/95 via-transparent to-transparent"
          aria-hidden="true"
        />

        {portrait.badge && (
          <span className="absolute top-4 left-4 inline-flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-full bg-surface/80 px-3 py-1.5 font-label text-label-xs uppercase tracking-wider text-on-surface">
            <span
              className="size-1.5 shrink-0 rounded-full bg-primary"
              aria-hidden="true"
            />
            {portrait.badge}
          </span>
        )}

        {portrait.caption && (
          <figcaption className="absolute inset-x-4 bottom-4 font-label text-label-xs uppercase text-on-surface">
            {portrait.caption}
          </figcaption>
        )}
      </div>

      {portrait.stats?.length > 0 && (
        <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 bg-surface/90 p-4 sm:absolute sm:inset-x-6 sm:bottom-0 sm:border-t sm:border-outline/40 sm:bg-transparent sm:px-0 sm:py-5">
          {portrait.stats.map((stat) => (
            <div
              key={stat.label}
              className="min-w-0 font-label text-label-xs uppercase"
            >
              <dt className="mb-1 text-secondary">{stat.label}</dt>
              <dd className="wrap-anywhere text-on-surface">{stat.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </figure>
  );
}
