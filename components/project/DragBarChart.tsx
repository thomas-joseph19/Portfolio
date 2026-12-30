"use client";

import React from "react";
import { ProjectBarChart } from "@/content/projects/_schema";

interface DragBarChartProps {
  chart: ProjectBarChart;
}

export const DragBarChart: React.FC<DragBarChartProps> = ({ chart }) => {
  const decimals = chart.decimals ?? 4;
  const maxDatum = Math.max(
    ...chart.data.map((d) => d.value + (d.error ?? 0))
  );
  const niceMax = chart.maxValue ?? Math.ceil((maxDatum * 1.15) * 1000) / 1000;

  // SVG coordinate system
  const width = 680;
  const height = 340;
  const padLeft = 86;
  const padRight = 32;
  const padTop = 36;
  const padBottom = 74;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const yTicks = 5;
  const tickValues = Array.from({ length: yTicks + 1 }, (_, i) => (niceMax / yTicks) * i);

  const slotW = plotW / chart.data.length;
  const barW = Math.min(92, slotW * 0.56);

  const yFor = (val: number) => padTop + plotH - (val / niceMax) * plotH;

  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b border-[var(--border-subtle)] bg-[var(--surface-graphite)]">
        <div>
          <h4 className="text-xs font-mono font-bold text-[var(--text-primary)] tracking-wider uppercase">
            {chart.title}
          </h4>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-[10px] font-mono text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-[1px] bg-[var(--accent)] inline-block" />
            MEAN ({chart.unit})
          </span>
          {chart.data.some((d) => d.highlight) && (
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-[1px] bg-amber-400/80 inline-block" />
              HIGH BLOCKAGE
            </span>
          )}
          {chart.errorLabel && (
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-[2px] bg-[var(--text-primary)] inline-block" />
              {chart.errorLabel}
            </span>
          )}
        </div>
      </div>

      <div className="p-4 sm:p-6 overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full min-w-[420px] max-w-[680px] mx-auto block"
          role="img"
          aria-label={chart.title}
        >
          {/* Horizontal gridlines + Y-axis labels */}
          {tickValues.map((tv, idx) => {
            const y = yFor(tv);
            return (
              <g key={idx}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke={idx === 0 ? "var(--text-muted)" : "var(--border-subtle)"}
                  strokeWidth={idx === 0 ? 1.2 : 1}
                  strokeDasharray={idx === 0 ? undefined : "3 3"}
                />
                <text
                  x={padLeft - 10}
                  y={y + 3.5}
                  textAnchor="end"
                  fill="var(--text-secondary)"
                  fontSize="11"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {tv.toFixed(decimals)}
                </text>
              </g>
            );
          })}

          {/* Y-axis title */}
          <text
            x={18}
            y={padTop + plotH / 2}
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="10.5"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            transform={`rotate(-90, 18, ${padTop + plotH / 2})`}
          >
            {chart.yAxisLabel}
          </text>

          {/* Bars + error bars */}
          {chart.data.map((d, idx) => {
            const cx = padLeft + slotW * idx + slotW / 2;
            const x = cx - barW / 2;
            const yTop = yFor(d.value);
            const barH = Math.max(0, padTop + plotH - yTop);
            const fillColor = d.highlight ? "rgba(251, 191, 36, 0.78)" : "var(--accent)";
            const strokeColor = d.highlight ? "rgb(251, 191, 36)" : "var(--accent)";

            const errTop = d.error !== undefined ? yFor(d.value + d.error) : null;
            const errBot = d.error !== undefined ? yFor(Math.max(0, d.value - d.error)) : null;
            const capW = 10;

            return (
              <g key={d.label}>
                {/* Bar */}
                <rect
                  x={x}
                  y={yTop}
                  width={barW}
                  height={barH}
                  rx="2"
                  fill={fillColor}
                  fillOpacity="0.85"
                  stroke={strokeColor}
                  strokeWidth="1"
                />

                {/* ±1 SD error bar */}
                {errTop !== null && errBot !== null && (
                  <g stroke="var(--text-primary)" strokeWidth="1.5">
                    <line x1={cx} y1={errTop} x2={cx} y2={errBot} />
                    <line x1={cx - capW / 2} y1={errTop} x2={cx + capW / 2} y2={errTop} />
                    <line x1={cx - capW / 2} y1={errBot} x2={cx + capW / 2} y2={errBot} />
                  </g>
                )}

                {/* Value label above bar / error bar */}
                <text
                  x={cx}
                  y={(errTop ?? yTop) - 10}
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {d.value.toFixed(decimals)} {chart.unit}
                </text>

                {/* X-axis label */}
                <text
                  x={cx}
                  y={padTop + plotH + 22}
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {d.label}
                </text>
                {d.subtitle && (
                  <text
                    x={cx}
                    y={padTop + plotH + 38}
                    textAnchor="middle"
                    fill="var(--text-secondary)"
                    fontSize="10"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    {d.subtitle}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {chart.caption && (
        <div className="px-5 py-2.5 border-t border-[var(--border-subtle)] text-[11px] text-[var(--text-muted)] font-mono italic">
          {chart.caption}
        </div>
      )}
    </div>
  );
};
