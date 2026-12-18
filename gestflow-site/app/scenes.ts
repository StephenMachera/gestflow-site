export type OsId = "windows" | "macos" | "ubuntu" | "mint" | "android";
export type AppId = "vscode" | "vlc" | "chrome" | "brave" | "explorer";

export type Device = { host: string; os: OsId; osLabel: string };

export type Scenario = {
  app: AppId;
  appLabel: string;
  from: Device;
  to: Device;
  offer: string;
  grab: string;
  resume: string;
};

const WIN: Device = { host: "work-pc", os: "windows", osLabel: "Windows 11" };
const MAC: Device = { host: "macbook-air", os: "macos", osLabel: "macOS 15" };
const UBU: Device = { host: "ubuntu-dev", os: "ubuntu", osLabel: "Ubuntu 24.04" };
const MINT: Device = { host: "mint-laptop", os: "mint", osLabel: "Linux Mint 22" };
const DROID: Device = { host: "pixel-8", os: "android", osLabel: "Android 15" };

export const SCENARIOS: Scenario[] = [
  { app: "vscode", appLabel: "VS Code", from: WIN, to: MAC, offer: "89DE94", grab: "app.ts, line 42", resume: "VS Code opened app.ts at line 42" },
  { app: "vlc", appLabel: "VLC", from: MAC, to: UBU, offer: "4C71A0", grab: "movie.mkv at 12:41", resume: "VLC resumed movie.mkv at 12:41" },
  { app: "brave", appLabel: "Brave", from: UBU, to: MINT, offer: "B3F20E", grab: "docs.gestflow.app", resume: "Brave opened docs.gestflow.app" },
  { app: "explorer", appLabel: "Files", from: MINT, to: WIN, offer: "7A19CD", grab: "Projects/report.pdf", resume: "Explorer opened Projects/report.pdf" },
  { app: "chrome", appLabel: "Chrome", from: DROID, to: MAC, offer: "E05B38", grab: "gestflow.app/download", resume: "Chrome opened gestflow.app/download" },
  { app: "vscode", appLabel: "VS Code", from: UBU, to: WIN, offer: "21D8F6", grab: "main.py, line 108", resume: "VS Code opened main.py at line 108" },
];

export const LOOP_MS = 9000;
