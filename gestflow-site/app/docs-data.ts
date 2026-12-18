export type TocItem = { id: string; label: string };
export type DocPageMeta = { href: string; title: string; summary: string; section: string; toc: TocItem[] };

export const DOC_PAGES: Record<string, DocPageMeta> = {
  overview: { href: "/docs", title: "Documentation", summary: "Guides for installing and using GestFlow.", section: "Start", toc: [] },
  "getting-started": {
    href: "/docs/getting-started", title: "Getting started", summary: "From download to your first catch.", section: "Start",
    toc: [
      { id: "requirements", label: "What you need" },
      { id: "download", label: "Download" },
      { id: "install", label: "Install" },
      { id: "permissions", label: "Allow the camera and network" },
      { id: "first-catch", label: "Your first catch" },
      { id: "next", label: "What next" },
    ],
  },
  "command-line": {
    href: "/docs/command-line", title: "Command-line install", summary: "Every step, copy and paste.", section: "Install",
    toc: [
      { id: "before", label: "Before you start" },
      { id: "commands", label: "The commands" },
      { id: "verify", label: "Verify the download" },
      { id: "remove", label: "Remove GestFlow" },
    ],
  },
  gestures: {
    href: "/docs/gestures", title: "Gesture guide", summary: "Which hand sign does what.", section: "Use",
    toc: [
      { id: "signs", label: "The two signs" },
      { id: "try-it", label: "Try it yourself" },
      { id: "offer", label: "The 30-second offer" },
      { id: "tips", label: "Tips for reliable signs" },
      { id: "many", label: "When many machines watch" },
    ],
  },
  troubleshooting: {
    href: "/docs/troubleshooting", title: "Troubleshooting", summary: "Firewall, camera, browser and more.", section: "Help",
    toc: [
      { id: "quick", label: "Quick checks" },
      { id: "by-system", label: "By system" },
      { id: "stuck", label: "Still stuck?" },
    ],
  },
};

export const DOC_ORDER = ["overview", "getting-started", "command-line", "gestures", "troubleshooting"];

export const SIDEBAR: { title: string; items: { label: string; href: string }[] }[] = [
  { title: "Start", items: [{ label: "Overview", href: "/docs" }, { label: "Getting started", href: "/docs/getting-started" }] },
  { title: "Install", items: [{ label: "Command-line install", href: "/docs/command-line" }, { label: "Windows guide", href: "/download/windows" }, { label: "macOS guide", href: "/download/macos" }, { label: "Linux guide", href: "/download/linux" }] },
  { title: "Use", items: [{ label: "Gesture guide", href: "/docs/gestures" }, { label: "Supported apps", href: "/product#apps" }, { label: "Product overview", href: "/product" }] },
  { title: "Help", items: [{ label: "Troubleshooting", href: "/docs/troubleshooting" }] },
];

/** Everything the search box can find. Headings come from DOC_PAGES; add extra keywords here. */
export type SearchEntry = { label: string; hint: string; href: string; words: string };

const EXTRA: SearchEntry[] = [
  { label: "Camera not detected", hint: "Troubleshooting", href: "/docs/troubleshooting#by-system", words: "camera webcam video v4l2 privacy permission" },
  { label: "Windows protected your PC (SmartScreen)", hint: "Troubleshooting", href: "/docs/troubleshooting#by-system", words: "smartscreen run anyway more info windows blocked" },
  { label: "macOS says GestFlow cannot be opened", hint: "Troubleshooting", href: "/docs/troubleshooting#by-system", words: "gatekeeper open anyway quarantine xattr not opened mac" },
  { label: "Firewall blocks the other machine", hint: "Troubleshooting", href: "/docs/troubleshooting#by-system", words: "firewall ufw firewalld netsh network discovery private" },
  { label: "Double-click does nothing on Linux", hint: "Troubleshooting", href: "/docs/troubleshooting#by-system", words: "chmod executable permission denied double click" },
  { label: "Offer expired", hint: "Troubleshooting", href: "/docs/troubleshooting#quick", words: "30 seconds timeout expired offer" },
  { label: "Fist: grab", hint: "Gesture guide", href: "/docs/gestures#signs", words: "grab fist sign" },
  { label: "Open palm: catch", hint: "Gesture guide", href: "/docs/gestures#signs", words: "catch palm open hand sign" },
  { label: "Check the SHA-256 checksum", hint: "Command-line install", href: "/docs/command-line#verify", words: "sha256 checksum hash verify integrity" },
  { label: "Uninstall GestFlow", hint: "Command-line install", href: "/docs/command-line#remove", words: "remove delete uninstall" },
  { label: "Linux distributions: Kali, Ubuntu, Mint…", hint: "Download", href: "/download/linux", words: "kali ubuntu mint debian fedora arch pop linux distro" },
  { label: "Windows 10 and 11", hint: "Download", href: "/download/windows", words: "windows 10 11 zip exe" },
  { label: "macOS Sequoia, Sonoma, Ventura", hint: "Download", href: "/download/macos", words: "macos mac sequoia sonoma ventura" },
  { label: "Supported apps", hint: "Product", href: "/product#apps", words: "vlc chrome brave vs code visual studio file explorer files" },
];

export const SEARCH_INDEX: SearchEntry[] = [
  ...Object.values(DOC_PAGES).filter((p) => p.toc.length).flatMap((p) => [
    { label: p.title, hint: p.section, href: p.href, words: p.summary },
    ...p.toc.map((t) => ({ label: t.label, hint: p.title, href: `${p.href}#${t.id}`, words: "" })),
  ]),
  { label: "Documentation overview", hint: "Start", href: "/docs", words: "docs help guides" },
  ...EXTRA,
];
