"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function EmblemImage({
  src,
  alt,
  fallbackText,
  size = 64,
  className,
  fallbackClassName,
}) {
  const [failedSrc, setFailedSrc] = useState(null);

  if (!src || failedSrc === src) {
    return (
      <div
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        className={cn(
          "flex items-center justify-center font-headline font-semibold select-none shrink-0",
          fallbackClassName,
          className,
        )}
      >
        {fallbackText}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={cn("object-contain shrink-0", className)}
      onError={() => setFailedSrc(src)}
    />
  );
}
