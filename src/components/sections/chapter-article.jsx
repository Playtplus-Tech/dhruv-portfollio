import ActionLink from "@/components/shared/action-link";

export default function ChapterArticle({ chapter }) {
  return (
    <article
      id={chapter.id}
      className="chapter-section min-w-0 border-t border-outline-variant/60 pt-7 sm:pt-9"
    >
      <header
        data-reveal="heading"
        className="mb-7 flex flex-col items-start gap-4"
      >
        <span className="font-label text-label-xs text-outline uppercase tracking-widest">
          {chapter.eyebrow}
        </span>

        <h2
          tabIndex={-1}
          className="font-headline text-display-md-mobile lg:text-display-md text-on-surface"
        >
          {chapter.title}
        </h2>

        <p className="font-headline italic text-title-md text-secondary -mt-2">
          {chapter.subtitle}
        </p>
      </header>
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] xl:gap-8">
        <div className="flex min-w-0 flex-col gap-5">
          <div className="flex flex-col gap-4 max-w-[70ch]">
            {chapter.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="font-body text-body-lg text-secondary text-pretty"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {chapter.links.length > 0 && (
            <div className="pt-2 flex flex-wrap items-center gap-5">
              {chapter.links.map((link) => (
                <ActionLink
                  key={link.label}
                  href={link.href}
                  label={link.label}
                  icon={link.icon}
                  variant="inline"
                  isExternal={Boolean(link.isExternal)}
                  className="text-label-xs text-secondary hover:text-primary"
                />
              ))}
            </div>
          )}
        </div>
        <aside
          data-reveal="stagger"
          aria-label={chapter.title + " evidence"}
          className="grid min-w-0 gap-3 sm:grid-cols-2 xl:grid-cols-1"
        >
          <div className="rounded-md bg-surface-container-low border border-outline-variant p-4 flex flex-col gap-2.5">
            <h3 className="font-label text-label-xs text-outline uppercase tracking-widest">
              ACHIEVEMENTS
            </h3>
            <ul className="flex flex-col gap-1.5 font-body text-body-sm text-secondary">
              {chapter.achievements.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-md bg-surface-container-low border border-outline-variant p-4 flex flex-col gap-2.5">
            <h3 className="font-label text-label-xs text-outline uppercase tracking-widest">
              SKILLS LEARNED
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {chapter.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center rounded-full bg-surface-container border border-outline-variant px-2.5 py-1 font-body text-body-sm text-secondary"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {chapter.mastered && (
            <div className="rounded-md bg-surface-container-low border border-outline-variant p-4 flex flex-col gap-1.5">
              <h3 className="font-label text-label-xs text-outline uppercase tracking-widest">
                WHAT I MASTERED
              </h3>
              <p className="font-body text-body-sm text-secondary">
                {chapter.mastered}
              </p>
            </div>
          )}

          {chapter.carriedForward && (
            <div className="rounded-md bg-surface-variant border border-primary-container p-4 flex flex-col gap-1.5">
              <h3 className="font-label text-label-xs text-primary uppercase tracking-widest">
                CARRIED INTO THE NEXT CHAPTER
              </h3>
              <p className="font-body text-label-xs text-on-surface-variant">
                {chapter.carriedForward}
              </p>
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}
