import type { Metadata } from "next";
import DocPage from "../../components/docs/DocPage";
import Callout from "../../components/docs/Callout";
import CommandTabs from "../../components/docs/CommandTabs";
import CopyCode from "../../components/download/CopyCode";

export const metadata: Metadata = { title: "Command-line install – GestFlow docs", description: "Install GestFlow from the command line on Windows, macOS and Linux." };

export default function CommandLine() {
  return (
    <DocPage slug="command-line">
      <h2 id="before">Before you start</h2>
      <p>Download the file for your system into your Downloads folder first. You can get it from the guide for <a href="/download/windows">Windows</a>, <a href="/download/macos">macOS</a> or <a href="/download/linux">Linux</a>.</p>
      <ul className="dp__list">
        <li>You do not need to install anything else to extract it: <code>tar</code> is built into all three systems.</li>
        <li>Steps marked <em>optional</em> can be skipped. The firewall rule on Windows needs an administrator prompt.</li>
        <li>Commands run from your Downloads folder, where the file was saved.</li>
      </ul>

      <h2 id="commands">The commands</h2>
      <p>Choose your system. Copy each command, or copy the whole script.</p>
      <CommandTabs />
      <Callout kind="tip">Run GestFlow on both machines. It finds the other one over your WiFi.</Callout>

      <h2 id="verify">Verify the download</h2>
      <p>Each download page shows a SHA-256 checksum. Compare it with the one your computer calculates. If they differ, download the file again.</p>
      <div className="dp__trio">
        <div><b>Linux</b><CopyCode text="sha256sum GestFlow-linux.tar.gz" /></div>
        <div><b>macOS</b><CopyCode text="shasum -a 256 GestFlow-macos.tar.gz" /></div>
        <div><b>Windows</b><CopyCode text="certutil -hashfile GestFlow-windows.zip SHA256" /></div>
      </div>

      <h2 id="remove">Remove GestFlow</h2>
      <p>There is no system install, so removing GestFlow means deleting the folder you extracted and the downloaded file.</p>
      <div className="dp__trio">
        <div><b>Linux</b><CopyCode text="rm -rf ~/Downloads/GestFlow ~/.local/bin/gestflow" /></div>
        <div><b>macOS</b><CopyCode text="rm -rf ~/Downloads/GestFlow ~/Downloads/GestFlow-macos.tar.gz" /></div>
        <div><b>Windows</b><CopyCode text={"rmdir /s /q %USERPROFILE%\\Downloads\\gf"} /></div>
      </div>
    </DocPage>
  );
}
