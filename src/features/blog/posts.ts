import type { Post } from "./types";

export const posts: readonly Post[] = [
  {
    slug: "how-to-sync-obsidian-vault-on-android",
    title: "How to sync your Obsidian vault on Android (2026 guide)",
    description:
      "Every way to sync an Obsidian vault to an Android phone: Obsidian Sync, the Obsidian Git plugin, Syncthing, cloud folders and native Git with Obsync, with pros, cons and a step-by-step setup.",
    label: "Guide",
    publishedAt: "2026-12-18",
    readTime: "7 min read",
    keywords: [
      "how to sync obsidian vault on android",
      "obsidian android sync",
      "sync obsidian between pc and android",
      "obsidian github android",
    ],
    sections: [
      {
        id: "introduction",
        title: "Introduction",
        paragraphs: [
          "Obsidian stores your notes as plain Markdown files in a folder called a vault. That's great for ownership, but it means syncing between your computer and your Android phone is up to you. Android's storage rules, battery optimisation and the lack of a real Git client make this harder than it is on desktop.",
          "This guide walks through every realistic option in 2026, what each one costs you, and how to set up the approach we recommend: syncing your vault to a private GitHub repository with native Git.",
        ],
      },
      {
        id: "options",
        title: "Your options at a glance",
        paragraphs: ["There are five common ways to sync an Obsidian vault on Android:"],
        list: [
          "Obsidian Sync: the official paid service, $5/month. Easy, but your data lives on Obsidian's servers.",
          "Obsidian Git plugin: free, but it runs a JavaScript rewrite of Git inside Obsidian's WebView. On Android it's manual, slow on large vaults and can crash under memory pressure.",
          "Syncthing: free peer-to-peer sync. Both devices have to be online at the same time, and there's no version history.",
          "Cloud folders (Google Drive, Dropbox, OneDrive): Android has no real folder sync for these, so you depend on third-party apps that fight with battery optimisation.",
          "Native Git with Obsync: real Git on your phone, automatic sync when you open and leave Obsidian, full history on GitHub.",
        ],
      },
      {
        id: "why-git",
        title: "Why Git is the best fit for an Obsidian vault",
        paragraphs: [
          "A vault is a folder of text files, which is exactly what Git was built for. You get a complete history of every note, the ability to roll back any change, and a backup that lives in a repository you control.",
          "The problem on Android has always been the Git client itself. Obsync bundles the real git binary, the same one you use on desktop, and runs it natively instead of emulating it in JavaScript.",
        ],
      },
      {
        id: "setup",
        title: "Step-by-step: sync Obsidian on Android with Obsync",
        paragraphs: [
          "If your vault is already on GitHub from your desktop, setup takes about two minutes:",
        ],
        list: [
          "Install Obsync from Google Play.",
          "Log in with GitHub.",
          "Pick your vault repository and let Obsync clone it to your phone.",
          "Open that folder as a vault in Obsidian for Android.",
          "Grant the Accessibility permission so Obsync can detect when Obsidian opens and closes.",
        ],
      },
      {
        id: "daily-use",
        title: "What daily use looks like",
        paragraphs: [
          "From then on, you don't touch anything. When you open Obsidian, Obsync pulls the latest changes. When you leave, go home, or lock your phone, it commits and pushes. A small floating pill shows whether you're synced, syncing or offline.",
          "If you edited the same note on two devices, Obsync keeps both versions as conflict copies and lets you resolve them in a built-in diff view. Nothing is ever silently overwritten.",
        ],
      },
      {
        id: "conclusion",
        title: "Conclusion",
        paragraphs: [
          "If you want zero setup and don't mind a subscription, Obsidian Sync works. If you want to own your data, keep full history and avoid monthly fees, syncing your vault with GitHub is the best choice, and Obsync makes it work on Android the way it does on desktop.",
        ],
      },
    ],
  },
  {
    slug: "obsidian-git-plugin-android-problems",
    title: "Obsidian Git plugin on Android: why it's slow, crashes, and how to fix it",
    description:
      "The Obsidian Git plugin struggles on Android because it relies on isomorphic-git inside a WebView. Here's why it fails on large vaults, and how to get reliable Git sync on mobile.",
    label: "Troubleshooting",
    publishedAt: "2026-12-11",
    readTime: "6 min read",
    keywords: [
      "obsidian git android not working",
      "obsidian git plugin mobile",
      "obsidian git android crash",
      "isomorphic-git android",
    ],
    sections: [
      {
        id: "introduction",
        title: "Introduction",
        paragraphs: [
          "The Obsidian Git community plugin is the go-to way to back up a vault on desktop. On Android, though, many users run into the same issues: pulls that never finish, the app freezing on a large vault, authentication errors, and in the worst case, lost changes.",
          "These problems aren't bugs you can configure away. They come from how Git runs on mobile.",
        ],
      },
      {
        id: "why",
        title: "Why the plugin struggles on Android",
        paragraphs: [
          "On desktop, the plugin calls your system's Git. Android has no system Git, so on mobile the plugin falls back to isomorphic-git, a JavaScript reimplementation of Git that runs inside Obsidian's WebView.",
          "That WebView has strict memory limits on Android. Cloning or pulling a vault with years of history or many attachments has to fit inside them, and when it doesn't, the operation fails part-way through.",
        ],
        list: [
          "Large vaults or big attachments exhaust WebView memory.",
          "Sync is manual: you have to remember to pull and push.",
          "Merge conflicts aren't resolved automatically.",
          "Android may kill Obsidian in the background mid-push.",
        ],
      },
      {
        id: "workarounds",
        title: "Common workarounds (and their limits)",
        paragraphs: [
          "People try shallow clones, splitting attachments into another repo, or running Git through Termux. Shallow clones lose history, splitting repos adds friction, and Termux requires manual scripts, which won't run when you open or close Obsidian.",
        ],
      },
      {
        id: "native-git",
        title: "The fix: run real Git outside the WebView",
        paragraphs: [
          "Obsync is a separate Android app that bundles the native git binary and runs it as a regular process, outside Obsidian. It isn't constrained by WebView memory, it handles vaults of any size, and it uses the same Git your desktop uses.",
          "Because it watches when Obsidian opens and closes, it pulls and pushes automatically, so you never have to remember to sync. Conflicts are saved as copies and can be reviewed in an in-app diff view.",
        ],
      },
      {
        id: "migrate",
        title: "Switching from the Obsidian Git plugin",
        paragraphs: [
          "You keep the same GitHub repository. Disable the Obsidian Git plugin on your phone (you can keep it on desktop), clone the repo with Obsync, and open that folder as your vault. Your history stays intact.",
        ],
      },
    ],
  },
  {
    slug: "obsidian-sync-alternatives-android",
    title: "Obsidian Sync alternatives for Android: free and one-time purchase options",
    description:
      "Looking for an Obsidian Sync alternative on Android? We compare Syncthing, cloud folders, the Obsidian Git plugin and Obsync on price, reliability and data ownership.",
    label: "Comparison",
    publishedAt: "2026-12-04",
    readTime: "5 min read",
    keywords: [
      "obsidian sync alternative",
      "free obsidian sync android",
      "obsidian sync without subscription",
      "self-hosted obsidian sync",
    ],
    sections: [
      {
        id: "introduction",
        title: "Introduction",
        paragraphs: [
          "Obsidian Sync is polished, but at $5 a month it adds up, and your notes live on Obsidian's servers. If you'd rather own your data or avoid another subscription, there are solid alternatives on Android.",
        ],
      },
      {
        id: "criteria",
        title: "What to look for",
        paragraphs: ["A good sync setup for a vault on your phone should be:"],
        list: [
          "Automatic: syncs without you remembering to.",
          "Safe: never silently overwrites edits from another device.",
          "Light on battery: no constant background polling.",
          "Yours: data stored somewhere you control.",
        ],
      },
      {
        id: "syncthing",
        title: "Syncthing",
        paragraphs: [
          "Free and open source, Syncthing syncs folders peer-to-peer. It works well when your computer is always on, but both devices have to be online together, there's no history, and conflict files pile up without a way to review them.",
        ],
      },
      {
        id: "cloud",
        title: "Google Drive, Dropbox and OneDrive",
        paragraphs: [
          "None of these offer true two-way folder sync on Android. Third-party sync apps fill the gap but rely on periodic background jobs, which drain battery and get paused by Android's battery optimisation.",
        ],
      },
      {
        id: "git",
        title: "GitHub with Obsync",
        paragraphs: [
          "Obsync syncs your vault with a private GitHub repository using native Git. It only runs when you open or leave Obsidian, so there's no background drain, every change is versioned, and conflicts are kept as copies with a diff view to resolve them.",
          "It's open source, and a one-time purchase on Google Play: pay once, use forever.",
        ],
      },
      {
        id: "verdict",
        title: "Verdict",
        paragraphs: [
          "For most people who want to stop paying monthly and keep full control of their notes, Git-based sync is the best Obsidian Sync alternative on Android, and Obsync is the easiest way to set it up.",
        ],
      },
    ],
  },
];

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find(post => post.slug === slug);
}

export function formatPostDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(isoDate));
}
