import { Reveal } from "@/lib/motion";

const steps = [
  {
    n: 1,
    title: "Log in with GitHub",
    desc: "Sign in with your GitHub account in one tap. Your token is sealed with the Android Keystore.",
  },
  {
    n: 2,
    title: "Clone your repo",
    desc: "Pick the repository that holds your vault and Obsync clones it with real, bundled Git. Point Obsidian at the folder and you're done.",
  },
  {
    n: 3,
    title: "Obsync syncs in the background",
    desc: "It pulls when you open Obsidian and commits and pushes when you leave. A small floating pill shows sync status at a glance.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative flex w-full items-center overflow-hidden bg-white px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32 dark:bg-neutral-950"
    >
      <div className="mx-auto w-full max-w-350">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="flex flex-col items-start">
            <h2 className="text-3xl font-medium leading-title tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl dark:text-white">
              How it works
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400">
              Three steps, about two minutes. Set it up once and forget about it.
            </p>
            <a
              href="#download"
              className="mt-8 inline-flex h-11 items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-neutral-950 transition-button duration-200 hover:bg-neutral-200 active:scale-98 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
            >
              Get Obsync
            </a>
          </Reveal>

          <ol className="flex flex-col gap-10">
            {steps.map((s, i) => (
              <li key={s.n}>
                <Reveal delay={0.06 * i} className="flex items-start gap-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-neutral-950 text-base font-medium tabular-nums text-white dark:bg-white dark:text-neutral-950">
                    {s.n}
                  </span>
                  <div className="pt-1.5">
                    <h3 className="text-lg font-medium tracking-tight text-neutral-950 sm:text-xl dark:text-white">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-400">
                      {s.desc}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
