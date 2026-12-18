import type { AppId } from "./scenes";

export type ProductApp = {
  id: string;
  app: AppId;
  name: string;
  story: string;
  carries: { k: string; v: string }[];
  log: string;
};

export const PRODUCT_APPS: ProductApp[] = [
  { id: "vscode", app: "vscode", name: "VS Code", story: "Grab your editor mid-thought. The other machine opens the same file and drops you on the same line.", carries: [{ k: "file", v: "src/app.ts" }, { k: "line", v: "42" }], log: 'vscode { file: "src/app.ts", line: 42 }' },
  { id: "vlc", app: "vlc", name: "VLC", story: "Stop watching on one screen and carry on from the same second on another.", carries: [{ k: "video", v: "movie.mkv" }, { k: "time", v: "12:41" }], log: 'vlc { video: "movie.mkv", time: "12:41" }' },
  { id: "browser", app: "chrome", name: "Chrome and Brave", story: "Throw the page you are reading to another computer and keep reading.", carries: [{ k: "tab", v: "docs.gestflow.app" }, { k: "browser", v: "Chrome or Brave" }], log: 'browser { tab: "docs.gestflow.app" }' },
  { id: "files", app: "explorer", name: "File Explorer", story: "Jump to the folder and file you were in, on Windows, macOS or Linux.", carries: [{ k: "folder", v: "Projects" }, { k: "file", v: "report.pdf" }], log: 'files { folder: "Projects", file: "report.pdf" }' },
];

export const OLD_WAY = ["Find the file or the link", "Email or message it to yourself", "Wait for it to arrive", "Open it on the other machine", "Hunt for the right spot again"];
export const NEW_WAY = ["Make a fist", "Show an open palm"];

export const PIPELINE = [
  { n: "01", title: "Grab", text: "A fist tells GestFlow to read what is open: the video and its time, the tab, the file and line, or the folder.", icon: "folder" as const },
  { n: "02", title: "Offer", text: "It makes a short code for what you grabbed and keeps the offer open for 30 seconds on your local WiFi.", icon: "globe" as const },
  { n: "03", title: "Catch", text: "An open palm in front of another machine's camera catches the offer. The first machine to catch it gets it.", icon: "download" as const },
  { n: "04", title: "Resume", text: "The app opens on the second machine right where you left off. Nothing to copy, nothing to send by hand.", icon: "play" as const },
];

export const PRINCIPLES = [
  { title: "No accounts", text: "Install it and use it. There is nothing to sign up for to make your first catch.", icon: "shield" as const },
  { title: "Your own WiFi", text: "Your machines find each other on the same local network, with no cables.", icon: "globe" as const },
  { title: "30-second offers", text: "Every grab is an offer that expires, so nothing stays open for long.", icon: "check" as const },
  { title: "First palm wins", text: "If several machines are watching, the first one to catch an offer receives it.", icon: "play" as const },
];
