"use client";

import { useState } from "react";
import Icon from "./Icons";

export default function Newsletter() {
  const [sent, setSent] = useState(false);
  return (
    <form
      className="newsletter"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true); // TODO: send the address to your mailing list / API
      }}
    >
      <label htmlFor="newsletter-email" className="newsletter__title">Get GestFlow news</label>
      <p className="newsletter__text">Releases and tips. No spam, unsubscribe any time.</p>
      <div className="newsletter__row">
        <input id="newsletter-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="input" />
        <button type="submit" className="btn btn-primary">Subscribe <Icon name="arrow" size={16} /></button>
      </div>
      <p className="newsletter__done" role="status">{sent ? "Thanks, you are on the list." : ""}</p>
    </form>
  );
}
