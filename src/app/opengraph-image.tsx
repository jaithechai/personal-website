import { ImageResponse } from "next/og";
import { person } from "@/lib/content";

// The picture shown when the site link is pasted into LinkedIn, Slack or a message.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${person.name}, ${person.tagline}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          background: "#0f3b2e",
          border: "14px solid #e3b555",
          color: "#f3f1e7",
        }}
      >
        <div style={{ fontSize: 112 }}>{person.name}</div>
        <div style={{ fontSize: 40, marginTop: 24 }}>{person.tagline}</div>
        <div style={{ fontSize: 34, marginTop: 40, color: "#e3b555" }}>{person.focus}</div>
      </div>
    ),
    size,
  );
}
