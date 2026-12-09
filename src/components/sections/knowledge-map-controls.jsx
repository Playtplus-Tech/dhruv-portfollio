"use client";

import { useId, useState } from "react";
import ActionLink from "@/components/shared/action-link";
import { cn } from "@/lib/utils";

function MapNode({ label, selected, detailId, onSelect, positioned, style }) {
  return (
    <button
      type="button"
      aria-pressed={selected === label}
      aria-controls={detailId}
      onClick={() => onSelect(label)}
      style={style}
      className={cn(
        "rounded-full border px-2.5 font-body transition-colors duration-state-change hover:border-primary focus-visible:z-10",
        positioned
          ? "absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap py-1 text-[.6875rem]"
          : "min-h-11 py-2 text-body-sm",
        selected === label
          ? "border-primary bg-primary font-medium text-on-primary"
          : "border-outline-variant bg-surface-container text-on-surface-variant",
      )}
    >
      {label}
    </button>
  );
}

export default function KnowledgeMapControls({
  graph,
  product,
  productHref,
  evidence,
}) {
  const detailId = useId();
  const [selected, setSelected] = useState(product.area);
  const connected = graph.edges.flatMap(([from, to]) => {
    if (from === selected) return [to];
    if (to === selected) return [from];
    return [];
  });
  const positions = Object.fromEntries(
    graph.nodes.map(([label, x, y]) => [label, { x, y }]),
  );
  const selectedEvidence = evidence[selected];
  const isProduct = selected === product.area;

  return (
    <div className="grid min-w-0 items-stretch gap-4 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
      <div className="flex min-w-0 items-center rounded-lg border border-outline-variant bg-surface-container-low p-3 sm:p-5">
        <div
          role="group"
          aria-label="Knowledge areas"
          className="flex w-full flex-wrap gap-2 lg:hidden"
        >
          {graph.nodes.map(([label]) => (
            <MapNode
              key={label}
              label={label}
              selected={selected}
              detailId={detailId}
              onSelect={setSelected}
            />
          ))}
        </div>
        <div
          role="group"
          aria-label="Knowledge areas"
          className="relative hidden w-full lg:block"
        >
          <svg
            viewBox={"0 0 " + graph.width + " " + graph.height}
            aria-hidden="true"
            className="h-auto w-full"
          >
            {graph.edges.map(([from, to]) => (
              <line
                key={from + to}
                x1={positions[from].x}
                y1={positions[from].y}
                x2={positions[to].x}
                y2={positions[to].y}
                strokeWidth={from === selected || to === selected ? 1.6 : 1.2}
                className={cn(
                  "transition-colors duration-state-change",
                  from === selected || to === selected
                    ? "stroke-primary/80"
                    : "stroke-outline-variant",
                )}
              />
            ))}
          </svg>
          {graph.nodes.map(([label, x, y]) => (
            <MapNode
              key={label}
              label={label}
              selected={selected}
              detailId={detailId}
              onSelect={setSelected}
              positioned
              style={{
                left: (x * 100) / graph.width + "%",
                top: (y * 100) / graph.height + "%",
              }}
            />
          ))}
        </div>
      </div>

      <aside
        id={detailId}
        aria-live="polite"
        className="min-h-[22rem] min-w-0 rounded-lg border border-outline-variant bg-surface-container-low p-5 sm:p-6 lg:min-h-[25rem]"
      >
        <div
          key={selected}
          className="detail-entry flex flex-col items-start gap-4"
        >
          <header>
            <p className="font-label text-label-xs uppercase tracking-widest text-outline">
              Knowledge area
            </p>
            <h3 className="mt-1 font-headline text-headline-sm text-on-surface">
              {selected}
            </h3>
          </header>
          {isProduct ? (
            <dl className="flex flex-col gap-3">
              {[
                ["What sparked it", product.sparked],
                ["How it developed", product.developed],
                ["What it shaped", product.shaped],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="font-label text-label-xs uppercase tracking-wider text-outline">
                    {label}
                  </dt>
                  <dd className="mt-1 font-body text-body-sm text-secondary">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="font-body text-body-sm text-secondary">
              {selectedEvidence?.text ??
                "Detailed evidence is unavailable for this area."}
            </p>
          )}
          <div>
            <p className="font-label text-label-xs uppercase tracking-wider text-outline">
              Connects to
            </p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {(isProduct ? product.connectsTo : connected).map((label) => (
                <li
                  key={label}
                  className="rounded-full border border-outline-variant px-2.5 py-1 text-label-xs text-secondary"
                >
                  {label}
                </li>
              ))}
            </ul>
          </div>
          {isProduct ? (
            <ActionLink
              href={productHref}
              label={product.link.label}
              icon="arrow"
            />
          ) : (
            selectedEvidence?.text && (
              <ActionLink
                href={selectedEvidence.href}
                label={selectedEvidence.title}
                icon="arrow"
              />
            )
          )}
        </div>
      </aside>
    </div>
  );
}
