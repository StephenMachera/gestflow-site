import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#0e1116", display: "flex" }}>
        <svg width="180" height="180" viewBox="0 0 64 64">
          <path d="M14 20l14 12-14 12" fill="none" stroke="#3fb950" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M34 46h18" fill="none" stroke="#e6edf3" strokeWidth="6" strokeLinecap="round" />
        </svg>
      </div>
    ),
    size,
  );
}
