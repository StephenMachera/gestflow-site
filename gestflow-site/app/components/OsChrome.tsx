import type { OsId } from "../scenes";

/** Desktop furniture (taskbar, dock, status bar…) that makes each OS recognisable. */
export default function OsChrome({ os }: { os: OsId }) {
  switch (os) {
    case "windows":
      return (
        <div className="osc osc--windows" aria-hidden="true">
          <div className="osc__bar"><i className="is-start" /><i /><i /><i /><i /></div>
        </div>
      );
    case "macos":
      return (
        <div className="osc osc--macos" aria-hidden="true">
          <div className="osc__menu"><b /><i /><i /><i /></div>
          <div className="osc__dock"><i /><i /><i /><i /><i /></div>
        </div>
      );
    case "ubuntu":
      return (
        <div className="osc osc--ubuntu" aria-hidden="true">
          <div className="osc__top"><i /><b /></div>
          <div className="osc__dock"><i /><i /><i /><i /><i /></div>
        </div>
      );
    case "mint":
      return (
        <div className="osc osc--mint" aria-hidden="true">
          <div className="osc__panel"><i className="is-menu" /><i /><i /><span><i /><i /><i /></span></div>
        </div>
      );
    case "android":
      return (
        <div className="osc osc--android" aria-hidden="true">
          <div className="osc__status"><b /><span><i /><i /></span></div>
          <div className="osc__nav" />
        </div>
      );
  }
}
