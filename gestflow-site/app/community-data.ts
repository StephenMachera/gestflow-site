import type { IconName } from "./components/Icons";

// Put your repository address here (for example https://github.com/your-org/gestflow).
export const GITHUB_URL = "";

export const WAYS: { title: string; text: string; href: string; icon: IconName }[] = [
  { title: "Report a problem", text: "Tell us what broke. A guided form builds the report for you.", href: "/community/report", icon: "bug" },
  { title: "Share feedback", text: "Ideas, praise or complaints. We read all of it.", href: "/community/feedback", icon: "chat" },
  { title: "Vote on the roadmap", text: "Choose which apps and features come next.", href: "/community/roadmap", icon: "star" },
  { title: "Improve the docs", text: "Spotted something unclear? Tell us and we will fix it.", href: "/docs", icon: "docs" },
];

export const GUIDELINES = [
  "Be kind. Everyone here is learning.",
  "Say what system you use. It makes help much faster.",
  "One topic per thread keeps answers easy to find.",
  "Share what you tried, and what you saw.",
];

export type RoadItem = { id: string; title: string; text: string };
export const ROADMAP: { id: string; label: string; status: "ready" | "building" | "planned"; items: RoadItem[] }[] = [
  { id: "now", label: "Ready now: v1", status: "ready", items: [
    { id: "gestures", title: "Fist to grab, open palm to catch", text: "Two hand signs move your work between machines." },
    { id: "apps", title: "Five supported apps", text: "VLC, Chrome, Brave, VS Code and File Explorer." },
    { id: "platforms", title: "Windows, macOS and Linux", text: "Installer or command line on all three." },
  ] },
  { id: "next", label: "In development: v2", status: "building", items: [
    { id: "more-apps", title: "More supported apps", text: "The apps you vote for below come first." },
    { id: "android", title: "Android: phone to computer", text: "Send what is on your phone to your computer, and back." },
    { id: "privacy", title: "Camera and privacy guide", text: "A clear page on how the camera is used." },
  ] },
  { id: "later", label: "Planned: v3", status: "planned", items: [
    { id: "yours", title: "Shaped by your feedback", text: "Tell us what you need and we will plan it in." },
  ] },
];

// Starter list for "vote for the next app". Replace with your real candidates.
export const APP_CANDIDATES = ["Terminal", "Word processors", "Music players", "PDF readers", "Image viewers", "Slides"];

export const REPORT_OS = ["Windows 11", "Windows 10", "macOS Sequoia (15)", "macOS Sonoma (14)", "macOS Ventura (13)", "Kali Linux", "Ubuntu", "Linux Mint", "Debian", "Fedora", "Arch Linux", "Pop!_OS", "Other Linux", "Other"];
export const REPORT_APPS = ["VS Code", "VLC", "Chrome", "Brave", "File Explorer", "Not app related", "Other"];
export const REPORT_STAGES = ["Installing", "Starting GestFlow", "Camera", "Finding the other machine", "Grab (fist)", "Catch (open palm)", "Resume in the app", "Something else"];

export const DIAGNOSTICS: Record<string, { label: string; cmds: string }> = {
  linux: { label: "Linux", cmds: "uname -a && cat /etc/os-release\nv4l2-ctl --list-devices" },
  macos: { label: "macOS", cmds: "sw_vers\nsystem_profiler SPCameraDataType" },
  windows: { label: "Windows", cmds: "ver\npowershell -Command \"Get-PnpDevice -Class Camera | Select-Object FriendlyName, Status\"" },
};
