export default function LiveBadge({ label = "LIVE" }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-live-outline bg-live-surface px-2.5 py-1 font-label text-label-xs uppercase text-live">
      <span className="size-1.5 rounded-full bg-live" aria-hidden="true" />
      {label}
    </span>
  );
}
