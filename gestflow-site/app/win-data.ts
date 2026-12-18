import type { FaqItem } from "./linux-data";

// Release values for the Windows download. Replace the placeholders with real ones.
export const WIN_RELEASE = {
  version: "1",
  file: "GestFlow-windows.zip",
  size: "[SIZE]",
  sha256: "[SHA256]",
  href: "#", // direct download URL
  requires: "Windows 10 or 11",
};

export type WinVersion = { id: "w11" | "w10"; name: string; num: string; sub: string; extract: string; camera: string; note: string };

export const WIN_VERSIONS: WinVersion[] = [
  { id: "w11", name: "Windows 11", num: "11", sub: "Centered taskbar", extract: "Extract All", camera: "Settings › Privacy & security › Camera", note: "On Windows 11, Extract All is right in the first right-click menu." },
  { id: "w10", name: "Windows 10", num: "10", sub: "Start at the left", extract: "Extract All…", camera: "Settings › Privacy › Camera", note: "On Windows 10, right-click the zip and choose Extract All…, then press Extract." },
];

export type Shell = "cmd" | "ps";

export function winInstallerSteps(v: WinVersion): string[] {
  return [
    `Download ${WIN_RELEASE.file}, right-click it and choose ${v.extract}.`,
    "Open the GestFlow folder and double-click GestFlow.exe.",
    'If Windows shows "Windows protected your PC", click More info, then Run anyway.',
    `Allow GestFlow on private networks when the firewall asks, and allow the camera. Missed it? Open ${v.camera}.`,
    "Start GestFlow on both machines, on the same WiFi.",
  ];
}

export type WinCmd = { caption: string; text: string; optional?: boolean };

export function winCommands(shell: Shell): WinCmd[] {
  if (shell === "cmd") {
    return [
      { caption: "Check the download is intact (compare with the SHA-256 above)", text: `cd %USERPROFILE%\\Downloads && certutil -hashfile ${WIN_RELEASE.file} SHA256`, optional: true },
      { caption: "Go to your downloads and extract", text: `cd %USERPROFILE%\\Downloads && mkdir gf && tar -xf ${WIN_RELEASE.file} -C gf` },
      { caption: "Remove the download warning", text: 'powershell -Command "Get-ChildItem -Recurse gf | Unblock-File"', optional: true },
      { caption: "Allow it on private networks (CMD as administrator)", text: 'netsh advfirewall firewall add rule name="GestFlow" dir=in action=allow program="%USERPROFILE%\\Downloads\\gf\\GestFlow\\GestFlow.exe" profile=private', optional: true },
      { caption: "Start GestFlow", text: "gf\\GestFlow\\GestFlow.exe" },
    ];
  }
  return [
    { caption: "Check the download is intact (compare with the SHA-256 above)", text: `cd ~\\Downloads; (Get-FileHash .\\${WIN_RELEASE.file} -Algorithm SHA256).Hash`, optional: true },
    { caption: "Go to your downloads and extract", text: `cd ~\\Downloads; Expand-Archive .\\${WIN_RELEASE.file} -DestinationPath .\\gf` },
    { caption: "Remove the download warning", text: "Get-ChildItem -Recurse .\\gf | Unblock-File", optional: true },
    { caption: "Allow it on private networks (PowerShell as administrator)", text: 'New-NetFirewallRule -DisplayName "GestFlow" -Direction Inbound -Program "$HOME\\Downloads\\gf\\GestFlow\\GestFlow.exe" -Action Allow -Profile Private', optional: true },
    { caption: "Start GestFlow", text: ".\\gf\\GestFlow\\GestFlow.exe" },
  ];
}

export const WIN_FAQ: FaqItem[] = [
  { q: '"Windows protected your PC" appears', a: "Windows shows this for apps it does not know yet. Click More info, then Run anyway. To skip the warning next time, remove the download flag from the extracted files.", code: 'powershell -Command "Get-ChildItem -Recurse gf | Unblock-File"' },
  { q: "GestFlow cannot see my camera", a: "Camera access may be off for desktop apps. Open the Camera privacy settings, turn on camera access and allow desktop apps. Also close any app that is already using the camera.", code: "start ms-settings:privacy-webcam" },
  { q: "The other machine never shows up", a: "Both machines need the same WiFi, GestFlow running on both, and the network set to Private. When the firewall asks, allow GestFlow on private networks. If you missed the prompt, add the rule from an administrator CMD.", code: 'netsh advfirewall firewall add rule name="GestFlow" dir=in action=allow program="%USERPROFILE%\\Downloads\\gf\\GestFlow\\GestFlow.exe" profile=private' },
  { q: '"tar" is not recognized', a: "Very old Windows builds do not include tar. Use Extract All in File Explorer, or PowerShell's Expand-Archive instead.", code: "Expand-Archive .\\GestFlow-windows.zip -DestinationPath .\\gf" },
  { q: "How do I remove GestFlow?", a: "There is no system install, so removing it is deleting the folder and the zip.", code: "rmdir /s /q %USERPROFILE%\\Downloads\\gf && del %USERPROFILE%\\Downloads\\GestFlow-windows.zip" },
];
