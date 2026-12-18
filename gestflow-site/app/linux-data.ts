// Release values for the Linux download. Replace the placeholders with real ones.
export const LINUX_RELEASE = {
  version: "1",
  file: "GestFlow-linux.tar.gz",
  size: "[SIZE]",
  sha256: "[SHA256]",
  href: "#", // direct download URL
  builtOn: "Ubuntu 22.04",
};

export type Layout = "gnome-left" | "top-dock" | "panel-bottom";

export type Distro = {
  id: string;
  name: string;
  mark: string; // monogram shown in the badge
  family: string;
  desktop: string;
  host: string; // shell prompt user@host
  fm: string; // file manager
  extract: string; // right-click label
  pm: string; // package manager line to get camera tools
  layout: Layout;
  note: string;
};

const APT = "sudo apt update && sudo apt install -y v4l-utils";

export const DISTROS: Distro[] = [
  { id: "kali", name: "Kali Linux", mark: "K", family: "Debian family", desktop: "Xfce", host: "kali@kali", fm: "Thunar", extract: "Extract Here", pm: APT, layout: "top-dock", note: "Run GestFlow as your normal user, not root, so the camera and your desktop session are available." },
  { id: "ubuntu", name: "Ubuntu", mark: "U", family: "Debian family", desktop: "GNOME", host: "you@ubuntu", fm: "Files", extract: "Extract Here", pm: APT, layout: "gnome-left", note: "GestFlow is built on Ubuntu 22.04, so this is the smoothest path." },
  { id: "mint", name: "Linux Mint", mark: "M", family: "Ubuntu based", desktop: "Cinnamon", host: "you@mint", fm: "Nemo", extract: "Extract Here", pm: APT, layout: "panel-bottom", note: "Mint is Ubuntu based, so the Ubuntu build runs as it is." },
  { id: "debian", name: "Debian", mark: "D", family: "Debian family", desktop: "GNOME", host: "you@debian", fm: "Files", extract: "Extract Here", pm: APT, layout: "top-dock", note: "On a minimal Debian install, add yourself to the video group (step 3) so the camera works." },
  { id: "fedora", name: "Fedora", mark: "F", family: "Red Hat family", desktop: "GNOME", host: "you@fedora", fm: "Files", extract: "Extract Here", pm: "sudo dnf install -y v4l-utils", layout: "top-dock", note: "If SELinux or firewalld blocks discovery, see Troubleshooting below." },
  { id: "arch", name: "Arch Linux", mark: "A", family: "Independent", desktop: "Your choice", host: "you@arch", fm: "your file manager", extract: "Extract Here", pm: "sudo pacman -S --needed v4l-utils", layout: "panel-bottom", note: "The command line is the fastest route on Arch: copy the script and you are done." },
  { id: "pop", name: "Pop!_OS", mark: "P", family: "Ubuntu based", desktop: "COSMIC / GNOME", host: "you@pop-os", fm: "Files", extract: "Extract Here", pm: APT, layout: "gnome-left", note: "Pop!_OS is Ubuntu based, so the Ubuntu build runs as it is." },
  { id: "other", name: "Other distro", mark: "+", family: "Anything else", desktop: "Any", host: "you@linux", fm: "your file manager", extract: "Extract Here", pm: "# install v4l-utils with your package manager", layout: "panel-bottom", note: "Not listed? The steps are the same. Tell us what you run so we can add it." },
];

export function installerSteps(d: Distro): string[] {
  return [
    `Download ${LINUX_RELEASE.file}. It lands in your Downloads folder.`,
    `Open ${d.fm}, right-click the file and choose ${d.extract}.`,
    "Open the GestFlow folder and double-click GestFlow. If nothing happens, use the command line tab: some file managers do not run programs on double-click.",
    "Allow camera access when asked.",
    "Start GestFlow on both machines, on the same WiFi.",
  ];
}

export type Cmd = { caption: string; text: string; optional?: boolean };

export function commandSteps(d: Distro): Cmd[] {
  return [
    { caption: "Check the download is intact", text: `echo "${LINUX_RELEASE.sha256}  ${LINUX_RELEASE.file}" | sha256sum -c -`, optional: true },
    { caption: "Go to your downloads and extract", text: `cd ~/Downloads && tar -xzf ${LINUX_RELEASE.file}` },
    { caption: "Camera tools and permission (once)", text: `${d.pm} && sudo usermod -aG video $USER`, optional: true },
    { caption: "Make sure it can run", text: "chmod +x ./GestFlow/GestFlow" },
    { caption: "Start GestFlow", text: "./GestFlow/GestFlow" },
    { caption: "Add a short command: gestflow", text: 'mkdir -p ~/.local/bin && ln -sf "$PWD/GestFlow/GestFlow" ~/.local/bin/gestflow', optional: true },
  ];
}

export type Version = { v: string; name: string; status: "ready" | "building" | "planned"; label: string; items: string[] };

export const VERSIONS: Version[] = [
  { v: "v1", name: "Grab. Throw. Continue.", status: "ready", label: "Ready now", items: ["Fist to grab, open palm to catch", "VLC, Chrome, Brave, VS Code and File Explorer", "Windows, macOS and Linux", "30-second offers over your local WiFi"] },
  { v: "v2", name: "Wider reach", status: "building", label: "In development", items: ["More supported apps", "Android: phone to computer", "More details to be announced"] },
  { v: "v3", name: "What comes next", status: "planned", label: "Planned", items: ["Shaped by your feedback", "Tell us what you need on GitHub"] },
];

export type FaqItem = { q: string; a: string; code?: string };

export const FAQ: FaqItem[] = [
  { q: "Double-clicking GestFlow does nothing", a: "Some file managers do not run programs on double-click. Open a terminal in the GestFlow folder and start it from there. If it says permission denied, make it executable first.", code: "chmod +x ./GestFlow/GestFlow && ./GestFlow/GestFlow" },
  { q: "GestFlow cannot see my camera", a: "List your cameras. If yours shows up, add yourself to the video group, then log out and back in.", code: "v4l2-ctl --list-devices\nsudo usermod -aG video $USER" },
  { q: "The other machine never shows up", a: "Both machines must be on the same WiFi and GestFlow must be running on both. If a firewall is on, allow GestFlow on your local network. Replace [PORT] with the port from the guide.", code: "# Ubuntu, Mint, Debian, Kali, Pop!_OS\nsudo ufw allow from 192.168.0.0/16 to any port [PORT]\n\n# Fedora\nsudo firewall-cmd --add-port=[PORT]/tcp --permanent && sudo firewall-cmd --reload" },
  { q: "How do I remove GestFlow?", a: "There is no system install, so removing it is deleting the folder and the optional shortcut.", code: "rm -rf ~/Downloads/GestFlow ~/.local/bin/gestflow" },
  { q: "Will it run on my distribution?", a: `GestFlow is built on ${LINUX_RELEASE.builtOn}. Distributions from the Ubuntu and Debian families are the safest bet, and others usually work too. If it does not start on yours, report it and we will look.` },
];
