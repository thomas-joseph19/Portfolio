"use client";

import React from "react";
import { ProjectBarChart } from "@/content/projects/_schema";

interface DragBarChartProps {
  chart: ProjectBarChart;
}

const EXCEL_FONT = 'Calibri, "Segoe UI", Arial, sans-serif';
const EXCEL_BLUE = "#4472C4";
const EXCEL_ORANGE = "#ED7D31";
const EXCEL_GRID = "#D9D9D9";
const EXCEL_TEXT = "#595959";
const EXCEL_DARK = "#262626";

export const DragBarChart: React.FC<DragBarChartProps> = ({ chart }) => {
  const decimals = chart.decimals ?? 4;
  const maxDatum = Math.max(
    ...chart.data.map((d) => d.value + (d.error ?? 0))
  );
  const niceMax = chart.maxValue ?? Math.ceil((maxDatum * 1.15) * 1000) / 1000;

  // Classic Excel chart canvas dimensions
  const width = 680;
  const height = 390;
  const padLeft = 86;
  const padRight = 32;
  const padTop = 58;
  const padBottom = 94;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const yTicks = 8; // classic Excel 0.0000, 0.0050, ... 0.0400
  const tickValues = Array.from({ length: yTicks + 1 }, (_, i) => (niceMax / yTicks) * i);

  const slotW = plotW / chart.data.length;
  const barW = Math.min(96, slotW * 0.52);

  const yFor = (val: number) => padTop + plotH - (val / niceMax) * plotH;

  const hasHighlight = chart.data.some((d) => d.highlight);

  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] overflow-hidden">
      {/* Crisp White Excel Chart Frame */}
      <div className="p-3 sm:p-5 bg-[#f2f2f2]">
        <div className="bg-white border border-[#d9d9d9] p-2 sm:p-4 mx-auto max-w-[720px]">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full min-w-[400px] block"
            role="img"
            aria-label={chart.title}
          >
            {/* Chart Title (Excel centered style) */}
            <text
              x={width / 2}
              y={28}
              textAnchor="middle"
              fill={EXCEL_TEXT}
              fontSize="17"
              fontWeight="600"
              fontFamily={EXCEL_FONT}
            >
              {chart.title}
            </text>

            {/* Horizontal solid major gridlines + Y-axis labels */}
            {tickValues.map((tv, idx) => {
              const y = yFor(tv);
              return (
                <g key={idx}>
                  <line
                    x1={padLeft}
                    y1={y}
                    x2={width - padRight}
                    y2={y}
                    stroke={idx === 0 ? "#bfbfbf" : EXCEL_GRID}
                    strokeWidth={1}
                  />
                  <text
                    x={padLeft - 8}
                    y={y + 4}
                    textAnchor="end"
                    fill={EXCEL_TEXT}
                    fontSize="11.5"
                    fontFamily={EXCEL_FONT}
                  >
                    {tv.toFixed(decimals)}
                  </text>
                </g>
              );
            })}

            {/* Y-axis title */}
            <text
              x={20}
              y={padTop + plotH / 2}
              textAnchor="middle"
              fill={EXCEL_TEXT}
              fontSize="12.5"
              fontFamily={EXCEL_FONT}
              transform={`rotate(-90, 20, ${padTop + plotH / 2})`}
            >
              {chart.yAxisLabel}
            </text>

            {/* Bars + Excel-style thin error bars */}
            {chart.data.map((d, idx) => {
              const cx = padLeft + slotW * idx + slotW / 2;
              const x = cx - barW / 2;
              const yTop = yFor(d.value);
              const barH = Math.max(0, padTop + plotH - yTop);
              const fillColor = d.highlight ? EXCEL_ORANGE : EXCEL_BLUE;

              const errTop = d.error !== undefined ? yFor(d.value + d.error) : null;
              const errBot = d.error !== undefined ? yFor(Math.max(0, d.value - d.error)) : null;
              const capW = 9;

              return (
                <g key={d.label}>
                  {/* Sharp-cornered Excel column */}
                  <rect
                    x={x}
                    y={yTop}
                    width={barW}
                    height={barH}
                    fill={fillColor}
                  />

                  {/* Error bar */}
                  {errTop !== null && errBot !== null && (
                    <g stroke={EXCEL_TEXT} strokeWidth="1.25">
                      <line x1={cx} y1={errTop} x2={cx} y2={errBot} />
                      <line x1={cx - capW / 2} y1={errTop} x2={cx + capW / 2} y2={errTop} />
                      <line x1={cx - capW / 2} y1={errBot} x2={cx + capW / 2} y2={errBot} />
                    </g>
                  )}

                  {/* Data label above bar */}
                  <text
                    x={cx}
                    y={(errTop ?? yTop) - 8}
                    textAnchor="middle"
                    fill={EXCEL_DARK}
                    fontSize="11.5"
                    fontWeight="600"
                    fontFamily={EXCEL_FONT}
                  >
                    {d.value.toFixed(decimals)}
                  </text>

                  {/* Category label */}
                  <text
                    x={cx}
                    y={padTop + plotH + 20}
                    textAnchor="middle"
                    fill={EXCEL_TEXT}
                    fontSize="12"
                    fontFamily={EXCEL_FONT}
                  >
                    {d.label}
                  </text>
                  {d.subtitle && (
                    <text
                      x={cx}
                      y={padTop + plotH + 35}
                      textAnchor="middle"
                      fill="#7f7f7f"
                      fontSize="10.5"
                      fontFamily={EXCEL_FONT}
                    >
                      {d.subtitle}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Centered bottom Excel legend */}
            <g transform={`translate(${width / 2}, ${height - 20})`}>
              {hasHighlight ? (
                <>
                  <g transform="translate(-185, -8)">
                    <rect x="0" y="0" width="10" height="10" fill={EXCEL_BLUE} />
                    <text x="15" y="9" fill={EXCEL_TEXT} fontSize="11" fontFamily={EXCEL_FONT}>
                      Mean Drag Force ({chart.unit})
                    </text>
                  </g>
                  <g transform="translate(-25, -8)">
                    <rect x="0" y="0" width="10" height="10" fill={EXCEL_ORANGE} />
                    <text x="15" y="9" fill={EXCEL_TEXT} fontSize="11" fontFamily={EXCEL_FONT}>
                      High Blockage (52.1%)
                    </text>
                  </g>
                  {chart.errorLabel && (
                    <g transform="translate(115, -8)">
                      <line x1="0" y1="5" x2="12" y2="5" stroke={EXCEL_TEXT} strokeWidth="1.25" />
                      <line x1="6" y1="1" x2="6" y2="9" stroke={EXCEL_TEXT} strokeWidth="1.25" />
                      <text x="17" y="9" fill={EXCEL_TEXT} fontSize="11" fontFamily={EXCEL_FONT}>
                        {chart.errorLabel}
                      </text>
                    </g>
                  )}
                </>
              ) : (
                <g transform="translate(-75, -8)">
                  <rect x="0" y="0" width="10" height="10" fill={EXCEL_BLUE} />
                  <text x="15" y="9" fill={EXCEL_TEXT} fontSize="11" fontFamily={EXCEL_FONT}>
                    Mean Drag Force ({chart.unit})
                  </text>
                </g>
              )}
            </g>
          </svg>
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
