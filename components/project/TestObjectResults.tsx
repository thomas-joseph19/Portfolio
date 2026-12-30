import React from "react";
import { ProjectResultCard } from "@/content/projects/_schema";
import { MediaPlaceholder } from "@/components/media/MediaPlaceholder";

interface TestObjectResultsProps {
  cards: ProjectResultCard[];
}

export const TestObjectResults: React.FC<TestObjectResultsProps> = ({ cards }) => {
  return (
    <div className="space-y-6">
      {cards.map((card) => {
        const isWarning = card.badgeVariant === "warning";
        return (
          <div
            key={card.id}
            className="grid grid-cols-1 md:grid-cols-12 gap-6 p-5 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-[var(--accent)] transition-colors"
          >
            {/* Object photo slot */}
            <div className="md:col-span-5 flex flex-col justify-center">
              <MediaPlaceholder item={card.media} showCaption={true} />
            </div>

            {/* Readings & stats */}
            <div className="md:col-span-7 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                  <div>
                    <h4 className="text-base font-bold text-[var(--text-primary)] font-heading">
                      {card.title}
                    </h4>
                    {card.subtitle && (
                      <p className="text-xs font-mono text-[var(--text-secondary)] mt-0.5">
                        {card.subtitle}
                      </p>
                    )}
                  </div>
                  {card.badge && (
                    <span
                      className={`mono-label text-[10px] px-2 py-0.5 rounded border ${
                        isWarning
                          ? "bg-amber-500/15 text-amber-300 border-amber-500/50"
                          : "bg-[var(--surface-graphite)] text-[var(--accent)] border-[var(--border-subtle)]"
                      }`}
                    >
                      {card.badge}
                    </span>
                  )}
                </div>

                {/* Key Stats Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {card.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="p-2.5 rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--surface-graphite)]"
                    >
                      <span className="block text-[10px] font-mono text-[var(--text-muted)] uppercase tracking-wider">
                        {stat.label}
                      </span>
                      <span className="block text-xs font-mono font-bold text-[var(--text-primary)] mt-0.5">
                        {stat.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Raw readings strip */}
                <div className="space-y-1.5">
                  <div className="text-[10px] font-mono text-[var(--text-muted)] uppercase tracking-wider">
                    RAW READINGS (n = {card.readings.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {card.readings.map((reading, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--surface-graphite)] text-[11px] font-mono text-[var(--text-secondary)]"
                      >
                        <span className="text-[var(--text-muted)] mr-1">R{idx + 1}:</span>
                        <span className="text-[var(--text-primary)]">{reading}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {card.note && (
                <p className="text-xs font-mono text-[var(--text-secondary)] leading-relaxed border-l-2 border-[var(--accent)] pl-3">
                  {card.note}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
