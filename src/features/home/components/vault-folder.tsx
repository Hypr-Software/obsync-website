"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";

import Folder from "@/components/react-bits/folder";

const notes = [
  { title: "Atomic Habits" },
  { title: "Digital Minimalism" },
  { title: "Mango shrimp pasta recipe" },
];

export function VaultFolder() {
  const folderRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll({
    target: folderRef,
    offset: ["start end", "center center"],
  });

  useMotionValueEvent(scrollYProgress, "change", latest => {
    setOpen(latest > 0.6);
  });

  return (
    <section className="w-full bg-neutral-950 px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto grid w-full max-w-350 items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-medium tracking-tight text-balance text-white sm:text-4xl lg:text-5xl">
            The easiest way to keep your notes in sync on Android.
          </h2>
          <p className="mt-5 max-w-lg text-pretty text-base leading-relaxed text-neutral-400 sm:text-lg">
            Your vault is a folder. Obsync keeps that folder identical on your phone and in your
            GitHub repo, without you thinking about it.
          </p>
        </div>
        <div ref={folderRef} className="flex min-h-90 items-center justify-center">
          <Folder
            items={notes}
            label="My vault"
            color="#5227FF"
            theme="dark"
            open={open}
            intro={false}
          />
        </div>
      </div>
    </section>
  );
}
