// ---------------------------------------------------------------------------
// PLACEHOLDER DATA for the admin dashboard. Every list below mirrors the
// fields the public website collects. Replace each export with a backend call.
// ---------------------------------------------------------------------------

export type Lead = { id: string; email: string; source: string; date: string; status: "Subscribed" | "Unsubscribed" };
/** Footer newsletter + community newsletter: field `email`. */
export const LEADS: Lead[] = [
  { id: "l1", email: "amina@example.com", source: "Footer", date: "2026-12-18", status: "Subscribed" },
  { id: "l2", email: "brian.k@example.com", source: "Community", date: "2026-12-18", status: "Subscribed" },
  { id: "l3", email: "carla@example.com", source: "Footer", date: "2026-12-17", status: "Subscribed" },
  { id: "l4", email: "dev.tom@example.com", source: "Footer", date: "2026-12-16", status: "Unsubscribed" },
  { id: "l5", email: "esther@example.com", source: "Community", date: "2026-12-15", status: "Subscribed" },
  { id: "l6", email: "farouk@example.com", source: "Footer", date: "2026-12-14", status: "Subscribed" },
  { id: "l7", email: "grace@example.com", source: "Footer", date: "2026-12-13", status: "Subscribed" },
  { id: "l8", email: "hassan@example.com", source: "Community", date: "2026-12-12", status: "Subscribed" },
];

export type FeedbackItem = {
  id: string; rating: number; kind: "Idea" | "Something is annoying" | "Praise" | "Question" | "Other";
  message: string; email: string; date: string; status: "New" | "Read" | "Archived";
};
/** Feedback form fields: rating, kind, message, email (optional). */
export const FEEDBACK: FeedbackItem[] = [
  { id: "f1", rating: 5, kind: "Praise", message: "Moving my VS Code session to my laptop felt like magic.", email: "amina@example.com", date: "2026-12-18", status: "New" },
  { id: "f2", rating: 3, kind: "Something is annoying", message: "The palm gesture needs better light to be recognised.", email: "", date: "2026-12-17", status: "New" },
  { id: "f3", rating: 4, kind: "Idea", message: "Please add a terminal and a PDF reader.", email: "carla@example.com", date: "2026-12-16", status: "Read" },
  { id: "f4", rating: 2, kind: "Question", message: "Does it work across different WiFi networks?", email: "", date: "2026-12-15", status: "Read" },
  { id: "f5", rating: 5, kind: "Praise", message: "Setup on Ubuntu took two minutes.", email: "esther@example.com", date: "2026-12-14", status: "Archived" },
  { id: "f6", rating: 4, kind: "Other", message: "Great idea. Waiting for the Android version.", email: "", date: "2026-12-12", status: "Read" },
];

export type Msg = {
  id: string; type: "Problem report" | "App request" | "Contact"; from: string; subject: string;
  date: string; read: boolean; fields: [string, string][];
};
/** Report form, app request form and contact messages. */
export const MESSAGES: Msg[] = [
  { id: "m1", type: "Problem report", from: "Anonymous", subject: "[Camera] Palm is not detected", date: "2026-12-18", read: false,
    fields: [["System", "Windows 11"], ["GestFlow", "v1"], ["App", "VS Code"], ["Where it went wrong", "Catch (open palm)"], ["What happened", "I showed an open palm but nothing opened."], ["What I expected", "VS Code should open on this machine."], ["Diagnostics", "ver → 10.0.22631\nGet-PnpDevice -Class Camera → OK"]] },
  { id: "m2", type: "App request", from: "Anonymous", subject: "App request: Obsidian", date: "2026-12-17", read: false,
    fields: [["App name", "Obsidian"], ["What would you carry over?", "The open note and the vault"]] },
  { id: "m3", type: "Contact", from: "hello@acme.example", subject: "Team licence question", date: "2026-12-16", read: true,
    fields: [["Name", "Jo Mwangi"], ["Email", "hello@acme.example"], ["Message", "Can we use GestFlow for a team of 15?"]] },
  { id: "m4", type: "Problem report", from: "Anonymous", subject: "[Installing] macOS blocks the app", date: "2026-12-15", read: true,
    fields: [["System", "macOS 14 Sonoma"], ["GestFlow", "v1"], ["App", "Chrome"], ["Where it went wrong", "Installing"], ["What happened", "macOS says the app cannot be opened."], ["What I expected", "The app should start."], ["Diagnostics", "sw_vers → 14.5"]] },
  { id: "m5", type: "App request", from: "Anonymous", subject: "App request: Figma", date: "2026-12-13", read: true,
    fields: [["App name", "Figma"], ["What would you carry over?", "The open file"]] },
];

export type Campaign = { id: string; subject: string; audience: string; status: "Sent" | "Scheduled" | "Draft"; date: string; sent: number; opened: number; clicked: number };
export const CAMPAIGNS: Campaign[] = [
  { id: "c1", subject: "GestFlow v1 is ready", audience: "All subscribers", status: "Sent", date: "2026-12-10", sent: 1240, opened: 612, clicked: 188 },
  { id: "c2", subject: "Tip: fist to grab, palm to catch", audience: "Footer sign-ups", status: "Sent", date: "2026-12-14", sent: 804, opened: 351, clicked: 97 },
  { id: "c3", subject: "What should we build in v2?", audience: "Community", status: "Scheduled", date: "2026-12-22", sent: 0, opened: 0, clicked: 0 },
  { id: "c4", subject: "New: File Explorer support", audience: "All subscribers", status: "Draft", date: "", sent: 0, opened: 0, clicked: 0 },
];
export const AUDIENCES = ["All subscribers", "Footer sign-ups", "Community", "Active in last 30 days"];

export const DAYS = ["Dec 5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18"];
export const SERIES = {
  visits: [420, 380, 510, 640, 590, 820, 760, 700, 880, 940, 910, 1010, 980, 1120],
  downloads: [44, 39, 61, 72, 66, 98, 90, 82, 105, 120, 111, 130, 124, 142],
  subscribers: [6, 4, 9, 11, 8, 15, 13, 10, 17, 19, 14, 21, 18, 24],
};
export const OS_SPLIT = [
  { label: "Windows", value: 46 },
  { label: "Linux", value: 31 },
  { label: "macOS", value: 23 },
];
export const TOP_PAGES = [
  { path: "/", views: 5210 },
  { path: "/download/linux", views: 1840 },
  { path: "/download/windows", views: 1622 },
  { path: "/docs/getting-started", views: 1105 },
  { path: "/product", views: 930 },
  { path: "/community", views: 640 },
];
export const FUNNEL = [
  { label: "Visits", value: 9860 },
  { label: "Download page", value: 3920 },
  { label: "Downloads", value: 1280 },
  { label: "Subscribed", value: 410 },
];

export type LogEntry = { time: string; kind: string; text: string };
export const ACTIVITY: LogEntry[] = [
  { time: "2026-12-18 14:02", kind: "Download", text: "Linux installer v1 (Ubuntu)" },
  { time: "2026-12-18 13:47", kind: "Subscriber", text: "amina@example.com joined from Footer" },
  { time: "2026-12-18 13:20", kind: "Report", text: "Problem report: Palm is not detected" },
  { time: "2026-12-18 12:58", kind: "Feedback", text: "5 stars: Praise" },
  { time: "2026-12-18 11:30", kind: "Download", text: "Windows installer v1" },
  { time: "2026-12-17 18:12", kind: "App request", text: "Obsidian requested" },
  { time: "2026-12-17 16:40", kind: "Campaign", text: "\"Tip: fist to grab\" delivered to 804 people" },
  { time: "2026-12-17 09:15", kind: "Download", text: "macOS installer v1 (Sonoma)" },
];

export const ADMIN_NAV = [
  { t: "Dashboard", href: "/admin", icon: "dashboard" },
  { t: "Marketing", href: "/admin/marketing", icon: "send" },
  { t: "Inbox", href: "/admin/inbox", icon: "inbox" },
  { t: "Feedback", href: "/admin/feedback", icon: "chat" },
  { t: "Leads", href: "/admin/leads", icon: "users" },
  { t: "Reports", href: "/admin/reports", icon: "chart" },
  { t: "Settings", href: "/admin/settings", icon: "settings" },
];
