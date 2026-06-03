import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "#0a0a0a",
          border: "4px solid #c9a84c",
          color: "#c9a84c",
          display: "flex",
          fontSize: 24,
          fontWeight: 800,
          height: "100%",
          justifyContent: "center",
          letterSpacing: -1,
          width: "100%",
        }}
      >
        PB
      </div>
    ),
    size,
  );
}
