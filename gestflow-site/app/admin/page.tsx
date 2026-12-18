import Link from "next/link";
import Stat from "../components/admin/Stat";
import { Bars, Donut, LineChart } from "../components/admin/Charts";
import { ACTIVITY, DAYS, FEEDBACK, LEADS, MESSAGES, OS_SPLIT, SERIES } from "../admin-data";

const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);

export default function AdminDashboard() {
  const unread = MESSAGES.filter((m) => !m.read);
  const avg = FEEDBACK.reduce((a, f) => a + f.rating, 0) / FEEDBACK.length;
  return (
    <>
      <section className="ad__stats" aria-label="Key numbers">
        <Stat label="Visits" value={sum(SERIES.visits).toLocaleString()} delta="+12%" />
        <Stat label="Downloads" value={sum(SERIES.downloads).toLocaleString()} delta="+18%" />
        <Stat label="New subscribers" value={sum(SERIES.subscribers).toLocaleString()} delta="+9%" />
        <Stat label="Average rating" value={`${avg.toFixed(1)} / 5`} delta="-0.1" />
      </section>

      <section className="ad__grid">
        <div className="card ad__span2">
          <div className="card__head"><h2 className="card__t">Downloads, last 14 days</h2><Link href="/admin/reports" className="card__more">Open reports</Link></div>
          <LineChart data={SERIES.downloads} labels={DAYS} label="Downloads" />
        </div>
        <div className="card">
          <div className="card__head"><h2 className="card__t">Downloads by system</h2></div>
          <Donut items={OS_SPLIT} />
        </div>

        <div className="card">
          <div className="card__head"><h2 className="card__t">Needs attention</h2></div>
          <ul className="todo">
            <li><Link href="/admin/inbox"><b>{unread.length}</b> unread messages</Link></li>
            <li><Link href="/admin/feedback"><b>{FEEDBACK.filter((f) => f.status === "New").length}</b> new feedback</Link></li>
            <li><Link href="/admin/leads"><b>{LEADS.filter((l) => l.status === "Subscribed").length}</b> active subscribers</Link></li>
            <li><Link href="/admin/marketing"><b>1</b> campaign scheduled</Link></li>
          </ul>
        </div>
        <div className="card">
          <div className="card__head"><h2 className="card__t">Latest messages</h2><Link href="/admin/inbox" className="card__more">Inbox</Link></div>
          <ul className="mini">
            {MESSAGES.slice(0, 4).map((m) => (<li key={m.id}><span className={`dot${m.read ? "" : " is-new"}`} /><div><b>{m.subject}</b><small>{m.type} · {m.date}</small></div></li>))}
          </ul>
        </div>
        <div className="card">
          <div className="card__head"><h2 className="card__t">Subscribers per day</h2></div>
          <Bars items={DAYS.slice(-6).map((d, i) => ({ label: d, value: SERIES.subscribers.slice(-6)[i] }))} />
        </div>

        <div className="card ad__span3">
          <div className="card__head"><h2 className="card__t">Recent activity</h2><Link href="/admin/reports" className="card__more">Full log</Link></div>
          <ul className="log">
            {ACTIVITY.slice(0, 6).map((a) => (<li key={a.time + a.text}><span className="mono">{a.time}</span><span className="tag">{a.kind}</span>{a.text}</li>))}
          </ul>
        </div>
      </section>
    </>
  );
}
