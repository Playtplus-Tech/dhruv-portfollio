import EmblemImage from "@/components/shared/emblem-image";

export default function StatusChip({ prefix, venture, credential, emblem }) {
  return (
    <div className="inline-flex max-w-full flex-wrap items-center gap-x-2.5 gap-y-1.5 rounded-xl border border-outline-variant bg-surface-container-low/80 px-3 py-2 font-label text-label-xs uppercase sm:rounded-full">
      <span className="inline-flex min-w-0 items-center gap-2 text-secondary">
        <span
          className="size-2 shrink-0 rounded-full bg-primary"
          aria-hidden="true"
        />
        <span>{prefix}</span>
        {emblem && (
          <span aria-hidden="true">
            <EmblemImage
              src={emblem.logoSrc}
              alt=""
              fallbackText={emblem.fallbackText}
              size={16}
              className="size-4 rounded-[4px]"
              fallbackClassName="bg-primary-container text-[7px] text-primary"
            />
          </span>
        )}
        <span className="text-on-surface">{venture}</span>
      </span>
      <span className="hidden text-outline sm:inline" aria-hidden="true">
        |
      </span>
      <span className="min-w-0 text-secondary">{credential}</span>
    </div>
  );
}
