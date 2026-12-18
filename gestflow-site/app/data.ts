export type MenuLink = { title: string; desc: string; href: string; soon?: boolean };
import type { IconName } from "./components/Icons";

export type NavGroup = { key: string; label: string; icon: IconName; links: MenuLink[] };

export const NAV: NavGroup[] = [
  {
    key: "product",
    icon: "product",
    label: "Product",
    links: [
      { title: "Product overview", desc: "Everything GestFlow does", href: "/product" },
      { title: "How it works", desc: "Grab, catch, continue", href: "/product#how" },
      { title: "Supported apps", desc: "VLC, browsers, VS Code and Files", href: "/product#apps" },
      { title: "Your camera and privacy", desc: "How the camera is used", href: "#", soon: true },
    ],
  },
  {
    key: "downloads",
    icon: "download",
    label: "Downloads",
    links: [
      { title: "Windows", desc: "Installer or command line", href: "/download/windows" },
      { title: "macOS", desc: "Installer or command line", href: "/download/macos" },
      { title: "Linux", desc: "Installer or command line", href: "/download/linux" },
      { title: "Android", desc: "Phone to computer", href: "/#download", soon: true },
    ],
  },
  {
    key: "docs",
    icon: "docs",
    label: "Documentation",
    links: [
      { title: "Docs home", desc: "Search all the guides", href: "/docs" },
      { title: "Getting started", desc: "Install and first catch", href: "/docs/getting-started" },
      { title: "Command-line install", desc: "Every step, copy and paste", href: "/docs/command-line" },
      { title: "Gesture guide", desc: "Which hand sign does what", href: "/docs/gestures" },
      { title: "Troubleshooting", desc: "Firewall, camera, browser", href: "/docs/troubleshooting" },
    ],
  },
  {
    key: "community",
    icon: "community",
    label: "Community",
    links: [
      { title: "Community home", desc: "Chat, contribute, get help", href: "/community" },
      { title: "GitHub", desc: "Source code and releases", href: "/community#github" },
      { title: "Report a problem", desc: "Tell us what broke", href: "/community/report" },
      { title: "Share feedback", desc: "Help shape version 1", href: "/community/feedback" },
      { title: "Roadmap", desc: "What comes next", href: "/community/roadmap" },
    ],
  },
];

export type OsKey = "windows" | "macos" | "linux" | "android";

export type OsOption = { key: OsKey; label: string; sub: string; icon: IconName; soon?: boolean };

export const OS_OPTIONS: OsOption[] = [
  { key: "windows", icon: "windows", label: "Windows", sub: "Installer or CMD" },
  { key: "macos", icon: "macos", label: "macOS", sub: "Installer or Terminal" },
  { key: "linux", icon: "linux", label: "Linux", sub: "Built on Ubuntu 22.04" },
  { key: "android", icon: "android", label: "Android", sub: "Phone to computer", soon: true },
];

export type InstallInfo = {
  label: string;
  file: string;
  steps: string[];
  cmds: { caption: string; text: string }[];
};

// Placeholders kept from the mockup – replace with real release values.
export const RELEASE = { version: "1", size: "[SIZE]" };

export const INSTALL: Record<Exclude<OsKey, "android">, InstallInfo> = {
  windows: {
    label: "Windows",
    file: "GestFlow-windows.zip",
    steps: [
      "Download GestFlow-windows.zip, right-click it and choose Extract All.",
      "Open the GestFlow folder and double-click GestFlow.exe.",
      'If Windows shows "Windows protected your PC", click More info, then Run anyway.',
      "Allow GestFlow on private networks when the firewall asks, and allow the camera.",
    ],
    cmds: [
      {
        caption: "Go to your downloads and extract",
        text: "cd %USERPROFILE%\\Downloads && mkdir gf && tar -xf GestFlow-windows.zip -C gf",
      },
      {
        caption: "Remove the download warning (optional)",
        text: 'powershell -Command "Get-ChildItem -Recurse gf | Unblock-File"',
      },
      { caption: "Start GestFlow", text: "gf\\GestFlow\\GestFlow.exe" },
    ],
  },
  macos: {
    label: "macOS",
    file: "GestFlow-macos.tar.gz",
    steps: [
      "Download GestFlow-macos.tar.gz and double-click it to extract.",
      "Open the GestFlow folder and double-click GestFlow.",
      "If macOS blocks it, open System Settings, then Privacy and Security, and click Open Anyway.",
      "Allow camera access when asked.",
    ],
    cmds: [
      { caption: "Go to your downloads and extract", text: "cd ~/Downloads && tar -xzf GestFlow-macos.tar.gz" },
      { caption: "Remove the download warning", text: "xattr -dr com.apple.quarantine GestFlow" },
      { caption: "Start GestFlow", text: "./GestFlow/GestFlow" },
    ],
  },
  linux: {
    label: "Linux",
    file: "GestFlow-linux.tar.gz",
    steps: [
      "Download GestFlow-linux.tar.gz, right-click it and choose Extract Here.",
      "Open the GestFlow folder and double-click GestFlow.",
      "Allow camera access when asked.",
      "Start GestFlow on both machines, on the same WiFi.",
    ],
    cmds: [
      { caption: "Go to your downloads and extract", text: "cd ~/Downloads && tar -xzf GestFlow-linux.tar.gz" },
      { caption: "Start GestFlow", text: "./GestFlow/GestFlow" },
    ],
  },
};

export const STEPS = [
  {
    title: "1. Grab",
    text: "Make a fist. GestFlow reads what is open: a video and its time, a browser tab, a code file and line, or a folder in File Explorer.",
    icon: "M5 12V6h6M25 6h6v6M31 24v6h-6M11 30H5v-6",
    rect: true,
  },
  {
    title: "2. Catch",
    text: "Show an open palm to the camera on another machine within 30 seconds. The first machine to catch it gets it.",
    icon: "M18 5v16M11 15l7 7 7-7M6 26v4h24v-4",
  },
  {
    title: "3. Continue",
    text: "The page, video or file opens right where you left off. Nothing to copy, nothing to send by hand.",
    icon: "M12 7l18 11-18 11z",
  },
];

export const FOOTER_COLS: { title: string; links: { t: string; href: string }[] }[] = [
  { title: "Product", links: [{ t: "Overview", href: "/product" }, { t: "How it works", href: "/product#how" }, { t: "Supported apps", href: "/product#apps" }] },
  { title: "Downloads", links: [{ t: "Windows", href: "/download/windows" }, { t: "macOS", href: "/download/macos" }, { t: "Linux", href: "/download/linux" }, { t: "Android", href: "/#download" }] },
  { title: "Docs", links: [{ t: "Getting started", href: "/docs/getting-started" }, { t: "Command line", href: "/docs/command-line" }, { t: "Gestures", href: "/docs/gestures" }] },
  { title: "Community", links: [{ t: "GitHub", href: "/community#github" }, { t: "Report a problem", href: "/community/report" }, { t: "Feedback", href: "/community/feedback" }, { t: "Roadmap", href: "/community/roadmap" }] },
];

// Replace the "#" placeholders with the real profile / invite URLs.
export const SOCIALS: { name: string; icon: IconName; href: string }[] = [
  { name: "Discord", icon: "discord", href: "#" },
  { name: "WhatsApp", icon: "whatsapp", href: "#" },
  { name: "X", icon: "x", href: "#" },
  { name: "Instagram", icon: "instagram", href: "#" },
  { name: "GitHub", icon: "github", href: "#" },
];
