"use client";

import React from "react";
import { ProjectLineChart } from "@/content/projects/_schema";

interface RawReadingsChartProps {
  chart: ProjectLineChart;
}

const EXCEL_FONT = 'Calibri, "Segoe UI", Arial, sans-serif';
const EXCEL_COLORS = ["#4472C4", "#A5A5A5", "#ED7D31"];
const EXCEL_GRID = "#D9D9D9";
const EXCEL_TEXT = "#595959";
const EXCEL_DARK = "#262626";

export const RawReadingsChart: React.FC<RawReadingsChartProps> = ({ chart }) => {
  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] overflow-hidden">
      <div className="p-3 sm:p-5 bg-[#f2f2f2] space-y-3">
        <div className="text-center text-sm font-semibold text-[#595959]" style={{ fontFamily: EXCEL_FONT }}>
          {chart.title}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          {chart.series.map((s, sIdx) => {
            const color = s.color ?? EXCEL_COLORS[sIdx % EXCEL_COLORS.length];
            const decimals = s.decimals ?? 4;
            const minVal = s.yMin ?? Math.min(...s.values);
            const maxVal = s.yMax ?? Math.max(...s.values);
            const span = Math.max(1e-6, maxVal - minVal);
            const mean = s.values.reduce((a, b) => a + b, 0) / s.values.length;

            const width = 320;
            const height = 220;
            const padLeft = 58;
            const padRight = 18;
            const padTop = 38;
            const padBottom = 42;
            const plotW = width - padLeft - padRight;
            const plotH = height - padTop - padBottom;

            const yTicks = 4;
            const ticks = Array.from({ length: yTicks + 1 }, (_, i) => minVal + (span / yTicks) * i);
            const xFor = (i: number) =>
              padLeft + (chart.xLabels.length > 1 ? (plotW / (chart.xLabels.length - 1)) * i : plotW / 2);
            const yFor = (v: number) => padTop + plotH - ((v - minVal) / span) * plotH;

            const polylinePts = s.values.map((v, i) => `${xFor(i)},${yFor(v)}`).join(" ");
            const yMean = yFor(mean);

            return (
              <div key={s.label} className="bg-white border border-[#d9d9d9] p-2">
                <svg
                  viewBox={`0 0 ${width} ${height}`}
                  className="w-full block"
                  role="img"
                  aria-label={`${s.label} raw readings`}
                >
                  {/* Panel Title */}
                  <text
                    x={width / 2}
                    y={18}
                    textAnchor="middle"
                    fill={EXCEL_TEXT}
                    fontSize="13"
                    fontWeight="600"
                    fontFamily={EXCEL_FONT}
                  >
                    {s.label}
                  </text>
                  {s.subtitle && (
                    <text
                      x={width / 2}
                      y={31}
                      textAnchor="middle"
                      fill="#7f7f7f"
                      fontSize="9.5"
                      fontFamily={EXCEL_FONT}
                    >
                      {s.subtitle}
                    </text>
                  )}

                  {/* Horizontal gridlines + Y labels */}
                  {ticks.map((tv, i) => {
                    const y = yFor(tv);
                    return (
                      <g key={i}>
                        <line
                          x1={padLeft}
                          y1={y}
                          x2={width - padRight}
                          y2={y}
                          stroke={i === 0 ? "#bfbfbf" : EXCEL_GRID}
                          strokeWidth={1}
                        />
                        <text
                          x={padLeft - 6}
                          y={y + 3.5}
                          textAnchor="end"
                          fill={EXCEL_TEXT}
                          fontSize="9.5"
                          fontFamily={EXCEL_FONT}
                        >
                          {tv.toFixed(decimals)}
                        </text>
                      </g>
                    );
                  })}

                  {/* Dashed mean reference line */}
                  <line
                    x1={padLeft}
                    y1={yMean}
                    x2={width - padRight}
                    y2={yMean}
                    stroke="#7f7f7f"
                    strokeWidth={1}
                    strokeDasharray="4 3"
                  />

                  {/* Connecting line */}
                  <polyline
                    points={polylinePts}
                    fill="none"
                    stroke={color}
                    strokeWidth={2}
                  />

                  {/* Circular Excel-style markers + labels */}
                  {s.values.map((v, i) => {
                    const cx = xFor(i);
                    const cy = yFor(v);
                    const isBelow = v < mean;
                    return (
                      <g key={i}>
                        <circle
                          cx={cx}
                          cy={cy}
                          r={3.8}
                          fill={color}
                          stroke="#ffffff"
                          strokeWidth={1}
                        />
                        <text
                          x={cx}
                          y={isBelow ? cy + 14 : cy - 8}
                          textAnchor="middle"
                          fill={EXCEL_DARK}
                          fontSize="9"
                          fontWeight="600"
                          fontFamily={EXCEL_FONT}
                        >
                          {v.toFixed(decimals)}
                        </text>
                        <text
                          x={cx}
                          y={padTop + plotH + 16}
                          textAnchor="middle"
                          fill={EXCEL_TEXT}
                          fontSize="10"
                          fontFamily={EXCEL_FONT}
                        >
                          {chart.xLabels[i]}
                        </text>
                      </g>
                    );
                  })}

                  {/* Mini legend */}
                  <g transform={`translate(${width / 2 - 58}, ${height - 10})`}>
                    <line x1="0" y1="0" x2="14" y2="0" stroke={color} strokeWidth="2" />
                    <circle cx="7" cy="0" r="2.8" fill={color} />
                    <text x="18" y="3" fill={EXCEL_TEXT} fontSize="9" fontFamily={EXCEL_FONT}>
                      Reading ({s.unit})
                    </text>
                    <line x1="76" y1="0" x2="90" y2="0" stroke="#7f7f7f" strokeWidth="1" strokeDasharray="3 2" />
                    <text x="94" y="3" fill={EXCEL_TEXT} fontSize="9" fontFamily={EXCEL_FONT}>
                      Mean
                    </text>
                  </g>
                </svg>
              </div>
            );
          })}
        </div>
      </div>

      {chart.caption && (
        <div className="px-5 py-2.5 border-t border-[var(--border-subtle)] text-[11px] text-[var(--text-muted)] font-mono italic">
          {chart.caption}
        </div>
      )}
    </div>
  );
};
