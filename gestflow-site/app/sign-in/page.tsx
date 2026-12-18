import type { Metadata } from "next";
import SignInForm from "../components/SignInForm";

export const metadata: Metadata = {
  title: "Sign in – GestFlow",
  description: "Sign in to your GestFlow account.",
};

export default function SignInPage() {
  return (
    <main className="auth">
      <div className="auth__card">
        <div className="auth__head">
          <span className="mono auth__eyebrow">$ gestflow --sign-in</span>
          <h1 className="auth__title">Welcome back</h1>
          <p className="auth__lead">Sign in to manage your devices and downloads.</p>
        </div>
        <SignInForm />
      </div>
    </main>
  );
}
