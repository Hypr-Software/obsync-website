import { FlaskConical, RefreshCw } from "lucide-react";
import Image from "next/image";

import { PlayStoreButton } from "@/components/ui/play-store-button";
import { StaggerGroup, StaggerItem } from "@/lib/motion";
import { hasValue, isBetaTesting, site } from "@/lib/site";

const chartBars = [
  { height: "h-bar-32", accent: false },
  { height: "h-bar-58", accent: false },
  { height: "h-bar-42", accent: false },
  { height: "h-bar-78", accent: false },
  { height: "h-bar-52", accent: false },
  { height: "h-full", accent: true },
  { height: "h-bar-64", accent: false },
];

function PhoneFrame({ dimmed = false, image = "" }: { dimmed?: boolean; image?: string }) {
  return (
    <div className="h-full w-full rounded-phone border border-neutral-800 bg-neutral-900 p-2 shadow-phone dark:border-neutral-700 dark:bg-neutral-800 dark:shadow-none">
      <div className="relative h-full w-full overflow-hidden rounded-phone-screen bg-white dark:bg-neutral-950">
        <div className="absolute left-1/2 top-3 h-5.5 w-19 -translate-x-1/2 rounded-full bg-neutral-900 dark:bg-neutral-800" />
        {hasValue(image) ? (
          <Image
            unoptimized
            src={image}
            alt="Obsync on Android"
            fill
            sizes="(max-width: 640px) 100vw, 300px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full flex-col gap-4 px-4 pb-6 pt-14">
            <div className="flex items-center gap-3">
              <span className="h-9 w-9 shrink-0 rounded-full bg-neutral-200 dark:bg-neutral-800" />
              <span className="flex flex-col gap-1.5">
                <span className="h-2 w-20 rounded-full bg-neutral-200 dark:bg-neutral-800" />
                <span className="h-2 w-12 rounded-full bg-neutral-200/70 dark:bg-neutral-800/70" />
              </span>
            </div>
            <div className="rounded-2xl bg-neutral-100 p-4 dark:bg-neutral-900">
              <span className="block h-2 w-14 rounded-full bg-neutral-300 dark:bg-neutral-700" />
              <span className="mt-3 block h-7 w-28 rounded-lg bg-neutral-900 dark:bg-white" />
              <span className="mt-2.5 block h-2 w-20 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            </div>
            <div className="flex min-h-24 flex-1 items-end gap-1.5 rounded-2xl bg-neutral-100 p-4 dark:bg-neutral-900">
              {chartBars.map(bar => (
                <span
                  key={bar.height}
                  className={`w-full rounded-full ${bar.height} ${
                    bar.accent
                      ? "bg-neutral-900 dark:bg-white"
                      : "bg-neutral-300 dark:bg-neutral-700"
                  }`}
                />
              ))}
            </div>
            <div className="space-y-2">
              {[0, 1].map(row => (
                <span
                  key={row}
                  className="flex items-center gap-2.5 rounded-xl bg-neutral-100 px-3 py-3 dark:bg-neutral-900"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                  <span
                    className={`h-2 rounded-full bg-neutral-200 dark:bg-neutral-800 ${
                      row === 0 ? "w-3/4" : "w-1/2"
                    }`}
                  />
                </span>
              ))}
            </div>
          </div>
        )}
        {dimmed && <div className="absolute inset-0 bg-white/60 dark:bg-neutral-950/60" />}
      </div>
    </div>
  );
}

function PlayStoreQr() {
  if (!hasValue(site.playStoreQrImage)) return null;
  return (
    <div className="hidden items-center gap-3 rounded-2xl bg-neutral-900 px-4 py-2.5 md:ml-2 md:flex">
      <Image
        unoptimized
        src={site.playStoreQrImage}
        alt="QR code linking to Obsync on Google Play"
        width={44}
        height={44}
        draggable={false}
        className="h-11 w-11 rounded-md bg-white p-1"
      />
      <span className="flex flex-col">
        <span className="text-sm font-medium text-white">Scan to install</span>
        <span className="text-xs text-neutral-400">Android</span>
      </span>
    </div>
  );
}

export function Download7() {
  return (
    <section
      id="download"
      className="relative w-full overflow-hidden bg-white px-4 pb-0 pt-24 sm:px-6 sm:pt-28 lg:px-8 lg:pt-32 dark:bg-neutral-950"
    >
      <StaggerGroup
        staggerChildren={0.09}
        delayChildren={0.04}
        className="mx-auto flex w-full max-w-350 flex-col items-center"
      >
        <StaggerItem duration={0.6} className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950">
            <RefreshCw className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span className="text-base font-medium tracking-tight text-neutral-950 dark:text-white">
            Obsync
          </span>
        </StaggerItem>

        <StaggerItem duration={0.6} className="mt-8">
          <h2 className="max-w-3xl text-balance text-center text-4xl font-semibold leading-hero tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl xl:text-7xl dark:text-white">
            Your vault, everywhere you are.
          </h2>
        </StaggerItem>

        <StaggerItem duration={0.6} className="mt-6">
          <p className="max-w-2xl text-balance text-center text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400">
            Pay once, use forever. No subscription, no account to create, and the project is open
            source.
          </p>
        </StaggerItem>

        {isBetaTesting && (
          <StaggerItem duration={0.6} className="mt-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-1.5 text-sm font-medium text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
              <FlaskConical className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              Free during beta testing
            </span>
          </StaggerItem>
        )}

        <StaggerItem
          duration={0.6}
          className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
        >
          <PlayStoreButton fallback="coming-soon" />
          <PlayStoreQr />
        </StaggerItem>

        <div aria-hidden="true" className="relative mt-14 h-110 w-full max-w-3xl sm:mt-16 sm:h-135">
          <StaggerItem
            y={70}
            duration={0.8}
            className="phone-side-left absolute top-16 z-0 hidden h-130 w-60 -rotate-7 sm:top-20 sm:block md:phone-side-left-md"
          >
            <PhoneFrame dimmed image={site.screenshots.left} />
          </StaggerItem>

          <StaggerItem
            y={70}
            duration={0.8}
            className="phone-side-right absolute top-16 z-0 hidden h-130 w-60 rotate-7 sm:top-20 sm:block md:phone-side-right-md"
          >
            <PhoneFrame dimmed image={site.screenshots.right} />
          </StaggerItem>

          <StaggerItem
            y={90}
            duration={0.9}
            className="absolute left-1/2 top-0 z-10 h-140 w-67.5 -translate-x-1/2 sm:h-160 sm:w-75"
          >
            <PhoneFrame image={site.screenshots.center} />
          </StaggerItem>
        </div>
      </StaggerGroup>
    </section>
  );
}

export default Download7;
