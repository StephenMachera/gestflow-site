import HeroScene from "./HeroScene";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__copy">
        <div className="mono hero__eyebrow">$ gestflow --grab --catch</div>
        <h1 className="hero__title">
          Grab.<br />Throw.<br />
          <span className="text-green">Continue.</span><span className="cursor" aria-hidden="true">_</span>
        </h1>
        <p className="hero__text">
          Make a fist to pick up what you are working on. Show an open palm to another machine and
          carry on right where you stopped. No cables, no accounts, no touching a thing.
        </p>
        <div className="hero__actions">
          <a href="#download" className="btn btn-primary">Download</a>
          <a href="#how" className="btn btn-ghost">See how it works</a>
        </div>
      </div>

      <div className="demo">
        <HeroScene />
      </div>
    </section>
  );
}
