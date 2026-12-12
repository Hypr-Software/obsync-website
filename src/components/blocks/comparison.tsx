import { Check, GitBranch, Minus, X } from "lucide-react";

import { Reveal, StaggerGroup, StaggerItem } from "@/lib/motion";

type Status = "yes" | "partial" | "no";

type Cell = { status: Status; note?: string };

const columns = [
  { name: "Obsync", detail: "Native Git on Android", featured: true },
  { name: "Obsidian Git plugin", detail: "isomorphic-git in a WebView", featured: false },
  { name: "Obsidian Sync", detail: "Official cloud service", featured: false },
];

const groups: {
  title: string;
  rows: { feature: string; cells: [Cell, Cell, Cell] }[];
}[] = [
  {
    title: "Sync engine",
    rows: [
      {
        feature: "Technology",
        cells: [
          { status: "yes", note: "Native Git" },
          { status: "partial", note: "JavaScript rewrite of Git inside Obsidian's WebView" },
          { status: "partial", note: "Proprietary" },
        ],
      },
      {
        feature: "Sync method",
        cells: [
          { status: "yes", note: "Dynamic, on app switch" },
          { status: "no", note: "Manual" },
          { status: "yes", note: "Cloud-based" },
        ],
      },
      {
        feature: "Automatic conflict resolution",
        cells: [
          { status: "yes", note: "Conflict copies + diff resolver" },
          { status: "no", note: "No" },
          { status: "yes", note: "Yes" },
        ],
      },
      {
        feature: "Safe from data loss",
        cells: [
          { status: "yes", note: "Yes" },
          { status: "no", note: "Severe memory limits on Android" },
          { status: "no", note: "Can lose data" },
        ],
      },
    ],
  },
  {
    title: "Your data",
    rows: [
      {
        feature: "Data location",
        cells: [
          { status: "yes", note: "Your GitHub repo" },
          { status: "yes", note: "Your GitHub repo" },
          { status: "partial", note: "Obsidian Cloud" },
        ],
      },
      {
        feature: "Data ownership",
        cells: [
          { status: "yes", note: "You" },
          { status: "yes", note: "You" },
          { status: "partial", note: "Obsidian" },
        ],
      },
      {
        feature: "Pricing",
        cells: [
          { status: "yes", note: "Pay once, use forever" },
          { status: "yes", note: "Free" },
          { status: "partial", note: "$5/month" },
        ],
      },
    ],
  },
];

const legend: { status: Status; label: string }[] = [
  { status: "yes", label: "Included" },
  { status: "partial", label: "Trade-off" },
  { status: "no", label: "Missing or risky" },
];

const gridCols = "grid grid-cols-compare";

function StatusChip({ status, featured }: { status: Status; featured?: boolean }) {
  if (status === "yes") {
    return (
      <span
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
          featured
            ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950"
            : "border border-neutral-300 text-neutral-600 dark:border-neutral-600 dark:text-neutral-300"
        }`}
      >
        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
      </span>
    );
  }
  if (status === "partial") {
    return (
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-dashed border-neutral-300 text-neutral-500 dark:border-neutral-600 dark:text-neutral-400">
        <Minus className="h-3.5 w-3.5" strokeWidth={1.75} />
      </span>
    );
  }
  return (
    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-500 dark:bg-white/5 dark:text-neutral-400">
      <X className="h-3.5 w-3.5" strokeWidth={1.75} />
    </span>
  );
}

function StatusCell({ cell, featured }: { cell: Cell; featured?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <StatusChip status={cell.status} featured={featured} />
      {cell.note ? (
        <span
          className={`text-sm leading-snug ${
            featured
              ? "font-medium text-neutral-950 dark:text-white"
              : "text-neutral-500 dark:text-neutral-400"
          }`}
        >
          {cell.note}
        </span>
      ) : (
        <span className="sr-only">Not available</span>
      )}
    </div>
  );
}

export default function Comparison() {
  return (
    <section
      id="compare"
      className="relative w-full overflow-hidden bg-white px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32 dark:bg-neutral-950"
    >
      <div className="mx-auto w-full max-w-350">
        <Reveal className="mb-12 max-w-3xl sm:mb-16">
          <h2 className="text-balance text-3xl font-medium leading-title tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl dark:text-white">
            How Obsync compares
          </h2>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400">
            How Obsync stacks up against the two usual ways of syncing an Obsidian vault on Android.
          </p>
        </Reveal>

        <Reveal className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-900">
          <div className="overflow-x-auto">
            <div className="min-w-190">
              <div className={`${gridCols} border-b border-neutral-200 dark:border-white/10`}>
                <div className="sticky left-0 z-10 flex items-end bg-white px-6 py-5 lg:px-8 dark:bg-neutral-900">
                  <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                    Capability
                  </span>
                </div>
                {columns.map(column => (
                  <div
                    key={column.name}
                    className={`px-5 py-5 ${
                      column.featured
                        ? "border-x border-neutral-200 bg-neutral-950/[0.03] dark:border-white/10 dark:bg-white/[0.05]"
                        : ""
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {column.featured && (
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950">
                          <GitBranch className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </span>
                      )}
                      <span
                        className={`text-sm font-medium ${
                          column.featured
                            ? "text-neutral-950 dark:text-white"
                            : "text-neutral-500 dark:text-neutral-400"
                        }`}
                      >
                        {column.name}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-neutral-500 dark:text-neutral-400">
                      {column.detail}
                    </p>
                  </div>
                ))}
              </div>

              {groups.map((group, groupIndex) => (
                <StaggerGroup key={group.title} staggerChildren={0.05}>
                  <div className={`${gridCols} border-b border-neutral-200 dark:border-white/10`}>
                    <div className="sticky left-0 z-10 bg-white px-6 pb-2.5 pt-6 lg:px-8 dark:bg-neutral-900">
                      <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                        {group.title}
                      </h3>
                    </div>
                    <div className="border-x border-neutral-200 bg-neutral-950/[0.03] dark:border-white/10 dark:bg-white/[0.05]" />
                    <div />
                    <div />
                  </div>
                  {group.rows.map((row, rowIndex) => (
                    <StaggerItem
                      key={row.feature}
                      y={0}
                      duration={0.5}
                      className={`${gridCols} ${
                        groupIndex === groups.length - 1 && rowIndex === group.rows.length - 1
                          ? ""
                          : "border-b border-neutral-200 dark:border-white/10"
                      }`}
                    >
                      <div className="sticky left-0 z-10 flex items-center bg-white px-6 py-4 lg:px-8 dark:bg-neutral-900">
                        <span className="text-sm font-medium text-neutral-950 dark:text-white">
                          {row.feature}
                        </span>
                      </div>
                      {row.cells.map((cell, cellIndex) => (
                        <div
                          key={columns[cellIndex]?.name}
                          className={`flex items-center px-5 py-4 ${
                            columns[cellIndex]?.featured
                              ? "border-x border-neutral-200 bg-neutral-950/[0.03] dark:border-white/10 dark:bg-white/[0.05]"
                              : ""
                          }`}
                        >
                          <StatusCell cell={cell} featured={columns[cellIndex]?.featured} />
                        </div>
                      ))}
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              ))}
            </div>
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent lg:hidden dark:from-neutral-900" />
        </Reveal>

        <Reveal y={0} className="mt-8">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {legend.map(item => (
              <li key={item.status} className="flex items-center gap-2">
                <StatusChip status={item.status} />
                <span className="text-sm text-neutral-600 dark:text-neutral-400">{item.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal y={0} className="mt-6">
          <p className="text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
            Based on public documentation and pricing, December 2026.{" "}
            <span className="lg:hidden">Swipe sideways to see every column.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
