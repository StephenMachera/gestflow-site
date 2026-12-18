"use client";

import { useState } from "react";
import Icon from "../Icons";

const KINDS = ["Idea", "Something is annoying", "Praise", "Question", "Other"];

export default function FeedbackForm() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [kind, setKind] = useState(KINDS[0]);
  const [sent, setSent] = useState(false);
  const shown = hover || rating;

  if (sent) {
    return (
      <div className="thanks" role="status">
        <span className="thanks__mark"><Icon name="check" size={28} /></span>
        <h2 className="panel__title">Thank you</h2>
        <p>Your feedback helps shape the next version of GestFlow.</p>
        <button type="button" className="btn btn-ghost" onClick={() => { setSent(false); setRating(0); }}>Send more</button>
      </div>
    );
  }

  return (
    <form
      className="rep__form fb"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true); // TODO: send to your feedback endpoint
      }}
    >
      <fieldset className="fld">
        <legend>How is GestFlow working for you?</legend>
        <div className="stars" role="radiogroup" aria-label="Rating" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} out of 5`} className={`stars__btn${n <= shown ? " is-on" : ""}`} onMouseEnter={() => setHover(n)} onClick={() => setRating(n)}>
              <Icon name="star" size={30} />
            </button>
          ))}
          <span className="stars__text mono">{["", "Not good", "Could be better", "Okay", "Good", "Love it"][shown] || "Tap a star"}</span>
        </div>
      </fieldset>

      <fieldset className="fld">
        <legend>What kind of feedback?</legend>
        <div className="chips2" role="radiogroup" aria-label="Kind">
          {KINDS.map((k) => (<button key={k} type="button" role="radio" aria-checked={kind === k} className="chip2" onClick={() => setKind(k)}>{k}</button>))}
        </div>
      </fieldset>

      <label className="fld"><span>Your message</span>
        <textarea className="textarea" rows={5} required minLength={5} placeholder="Tell us what you think…" /></label>
      <label className="fld"><span>Email <em>(optional, only if you want a reply)</em></span>
        <input className="input input--full" type="email" placeholder="you@example.com" autoComplete="email" /></label>
      <button type="submit" className="btn btn-primary btn-wide">Send feedback <Icon name="arrow" size={18} /></button>
    </form>
  );
}
