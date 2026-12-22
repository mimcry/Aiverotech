import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "AiveroTech: AI agents and automation studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/logo.png"), "base64");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0f1629",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <img src={`data:image/png;base64,${logo}`} width={110} height={110} alt="" />
          <div style={{ display: "flex", fontSize: 60 }}>AiveroTech</div>
        </div>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.1, maxWidth: 1000 }}>
          AI agents and automations that run your business
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#fb923c" }}>aiverotech.com</div>
      </div>
    ),
    size,
  );
}
