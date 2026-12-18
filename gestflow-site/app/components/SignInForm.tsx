"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "./Icons";

export default function SignInForm() {
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault();
        // TODO: call the real authentication API here.
        setMessage("Sign in is not connected yet. Accounts are coming soon.");
      }}
    >
      <div className="field">
        <label htmlFor="si-email" className="field__label">Email address</label>
        <div className="field__box">
          <Icon name="mail" size={18} className="field__icon" />
          <input id="si-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="field__input" />
        </div>
      </div>

      <div className="field">
        <div className="field__row">
          <label htmlFor="si-password" className="field__label">Password</label>
          <Link href="#" className="field__link">Forgot password?</Link>
        </div>
        <div className="field__box">
          <Icon name="lock" size={18} className="field__icon" />
          <input id="si-password" name="password" type={show ? "text" : "password"} required minLength={8} autoComplete="current-password" placeholder="At least 8 characters" className="field__input" />
          <button type="button" className="field__toggle" aria-label={show ? "Hide password" : "Show password"} aria-pressed={show} onClick={() => setShow(!show)}>
            <Icon name={show ? "eyeoff" : "eye"} size={18} />
          </button>
        </div>
      </div>

      <label className="check">
        <input type="checkbox" name="remember" className="check__input" />
        <span>Keep me signed in on this device</span>
      </label>

      <button type="submit" className="btn btn-primary btn-wide">Sign in <Icon name="arrow" size={18} /></button>
      <p className="form__message" role="status">{message}</p>
      <p className="form__foot">New to GestFlow? <Link href="/#download">Download the app</Link></p>
    </form>
  );
}
