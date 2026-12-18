import type { Metadata } from "next";
import Link from "next/link";
import DocPage from "../../components/docs/DocPage";
import Callout from "../../components/docs/Callout";
import Checklist from "../../components/docs/Checklist";
import InstallTabs from "../../components/docs/InstallTabs";
import Icon from "../../components/Icons";
import { Fist, Palm } from "../../components/Hands";

export const metadata: Metadata = { title: "Getting started – GestFlow docs", description: "Download GestFlow, install it and make your first catch." };

export default function GettingStarted() {
  return (
    <DocPage slug="getting-started">
      <h2 id="requirements">What you need</h2>
      <p>GestFlow moves your work between two machines, so you need two of them. Tick what you have.</p>
      <Checklist />

      <h2 id="download">Download</h2>
      <p>Pick your system and download version 1. Each guide has the file, the checksum and the steps for your exact version.</p>
      <div className="dl-links">
        <Link href="/download/windows" className="dl-links__card"><Icon name="windows" size={22} /><b>Windows</b><small>Windows 10 and 11</small></Link>
        <Link href="/download/macos" className="dl-links__card"><Icon name="macos" size={22} /><b>macOS</b><small>Sequoia, Sonoma, Ventura</small></Link>
        <Link href="/download/linux" className="dl-links__card"><Icon name="linux" size={22} /><b>Linux</b><small>Kali, Ubuntu, Mint and more</small></Link>
      </div>

      <h2 id="install">Install</h2>
      <p>There is no system installer. You extract one file and run it. These are the short versions:</p>
      <InstallTabs />
      <Callout kind="tip" title="Prefer the terminal?">The <Link href="/docs/command-line">command-line install</Link> has every step as a copy-and-paste command.</Callout>

      <h2 id="permissions">Allow the camera and network</h2>
      <p>The first time GestFlow starts, your system asks for a few permissions.</p>
      <ul className="dp__list">
        <li><b>Camera.</b> GestFlow uses the camera to see your fist and open palm. Allow it when asked.</li>
        <li><b>Network.</b> Allow GestFlow on private networks (Windows) or incoming connections (macOS) so your machines can find each other.</li>
        <li><b>Safety warnings.</b> Windows may show “Windows protected your PC” and macOS may say GestFlow was “Not Opened”. Both are expected for a new app. The guide for your system shows the exact click path.</li>
      </ul>

      <h2 id="first-catch">Your first catch</h2>
      <ol className="dp__steps">
        <li><span className="dp__n mono">1</span><div><b>Start GestFlow on both machines.</b><p>Both must be on the same WiFi.</p></div></li>
        <li><span className="dp__n mono">2</span><div><b>Open something to carry.</b><p>A video in VLC, a page in Chrome or Brave, a file in VS Code, or a folder in File Explorer.</p></div></li>
        <li><span className="dp__n mono">3</span><div><b>Make a fist.</b><p>GestFlow reads what is open and starts a 30-second offer.</p><span className="dp__hand"><Fist /></span></div></li>
        <li><span className="dp__n mono">4</span><div><b>Show an open palm to the other machine&apos;s camera.</b><p>It catches the offer and opens the app right where you left off.</p><span className="dp__hand"><Palm /></span></div></li>
      </ol>
      <Callout kind="note">Not sure about a sign? The <Link href="/docs/gestures">gesture guide</Link> has a simulator you can play with.</Callout>

      <h2 id="next">What next</h2>
      <div className="dl-links">
        <Link href="/docs/gestures" className="dl-links__card"><b>Gesture guide</b><small>Master the two signs</small></Link>
        <Link href="/docs/troubleshooting" className="dl-links__card"><b>Troubleshooting</b><small>If something is stuck</small></Link>
        <Link href="/product#apps" className="dl-links__card"><b>Supported apps</b><small>What each app carries</small></Link>
      </div>
    </DocPage>
  );
}
