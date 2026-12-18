import type { FaqItem } from "./linux-data";

// Release values for the macOS download. Replace the placeholders with real ones.
export const MAC_RELEASE = {
  version: "1",
  file: "GestFlow-macos.tar.gz",
  size: "[SIZE]",
  sha256: "[SHA256]",
  href: "#", // direct download URL
  requires: "macOS 13 or newer", // assumption: confirm the minimum version
};

export type MacVersion = { id: "m15" | "m14" | "m13"; name: string; num: string; sub: string; settings: string; note: string; rightClick: boolean };

export const MAC_VERSIONS: MacVersion[] = [
  { id: "m15", name: "macOS Sequoia", num: "15", sub: "macOS 15", settings: "System Settings › Privacy & Security", rightClick: false, note: "On Sequoia, a blocked app is opened from System Settings › Privacy & Security › Open Anyway. Control-click no longer skips the warning." },
  { id: "m14", name: "macOS Sonoma", num: "14", sub: "macOS 14", settings: "System Settings › Privacy & Security", rightClick: true, note: "On Sonoma, either use Open Anyway in System Settings, or Control-click GestFlow and choose Open." },
  { id: "m13", name: "macOS Ventura", num: "13", sub: "macOS 13", settings: "System Settings › Privacy & Security", rightClick: true, note: "On Ventura, either use Open Anyway in System Settings, or Control-click GestFlow and choose Open." },
];

export function macInstallerSteps(v: MacVersion): string[] {
  return [
    `Download ${MAC_RELEASE.file} and double-click it to extract.`,
    "Open the GestFlow folder and double-click GestFlow.",
    `If macOS blocks it, open ${v.settings}, scroll down and click Open Anyway.${v.rightClick ? " You can also Control-click GestFlow and choose Open." : ""}`,
    "Allow camera access when asked, and allow incoming connections if macOS asks.",
    "Start GestFlow on both machines, on the same WiFi.",
  ];
}

export type MacCmd = { caption: string; text: string; optional?: boolean };

export const MAC_COMMANDS: MacCmd[] = [
  { caption: "Check the download is intact (compare with the SHA-256 above)", text: `cd ~/Downloads && shasum -a 256 ${MAC_RELEASE.file}`, optional: true },
  { caption: "Go to your downloads and extract", text: `cd ~/Downloads && tar -xzf ${MAC_RELEASE.file}` },
  { caption: "Remove the download warning", text: "xattr -dr com.apple.quarantine GestFlow" },
  { caption: "Make sure it can run", text: "chmod +x ./GestFlow/GestFlow", optional: true },
  { caption: "Start GestFlow", text: "./GestFlow/GestFlow" },
  { caption: "Keep it in your Applications folder", text: "mkdir -p ~/Applications && mv GestFlow ~/Applications/ && ~/Applications/GestFlow/GestFlow", optional: true },
];

export const MAC_FAQ: FaqItem[] = [
  { q: '"GestFlow cannot be opened" or "Not Opened"', a: "macOS blocks apps it has not checked. Open System Settings › Privacy & Security, scroll to the message about GestFlow and click Open Anyway. Or remove the download flag in Terminal, which skips the warning.", code: "xattr -dr com.apple.quarantine GestFlow" },
  { q: "GestFlow cannot see my camera", a: "Open System Settings › Privacy & Security › Camera and switch GestFlow on. Then quit and start GestFlow again.", code: 'open "x-apple.systempreferences:com.apple.preference.security?Privacy_Camera"' },
  { q: "The other machine never shows up", a: "Both machines need the same WiFi and GestFlow running on both. When macOS asks whether GestFlow may accept incoming connections, click Allow. If you clicked Deny, add it back:", code: "sudo /usr/libexec/ApplicationFirewall/socketfilterfw --add ~/Downloads/GestFlow/GestFlow\nsudo /usr/libexec/ApplicationFirewall/socketfilterfw --unblockapp ~/Downloads/GestFlow/GestFlow" },
  { q: '"Permission denied" in Terminal', a: "The file is not marked as runnable. Make it executable, then start it again.", code: "chmod +x ./GestFlow/GestFlow && ./GestFlow/GestFlow" },
  { q: "How do I remove GestFlow?", a: "There is no system install, so removing it is deleting the folder and the archive.", code: "rm -rf ~/Downloads/GestFlow ~/Downloads/GestFlow-macos.tar.gz" },
];
