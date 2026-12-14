// SEO: See docs/seo.md; update it if this file's functionality changes.
/* eslint-disable @next/next/no-img-element */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = site.image.alt;
export const size = {
  width: site.image.width,
  height: site.image.height,
};
export const contentType = site.image.type;
export const runtime = "nodejs";
export const dynamic = "force-static";

const [spaceGroteskMedium, spaceGroteskSemibold, spaceGroteskBold, portrait] =
  await Promise.all([
    readFile(
      join(
        process.cwd(),
        "public",
        "fonts",
        "space-grotesk-latin-medium.ttf",
      ),
    ),
    readFile(
      join(
        process.cwd(),
        "public",
        "fonts",
        "space-grotesk-latin-semibold.ttf",
      ),
    ),
    readFile(
      join(
        process.cwd(),
        "public",
        "fonts",
        "space-grotesk-latin-bold.ttf",
      ),
    ),
    readFile(join(process.cwd(), "public", "intro-headshot.jpeg")),
  ]);

const portraitSource = `data:image/jpeg;base64,${portrait.toString("base64")}`;
const colors = {
  background: "#F5F3ED",
  foreground: "#111827",
  cobalt: "#4057F5",
  lime: "#C7F36B",
  muted: "#657081",
};

export default function Image() {
  const location = `${site.location.locality}, ${site.location.region}`;

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          backgroundColor: colors.background,
          color: colors.foreground,
          fontFamily: "Space Grotesk",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 58,
            left: 68,
            display: "flex",
            alignItems: "center",
            fontSize: 31,
            fontWeight: 700,
            letterSpacing: -0.8,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              marginRight: 16,
              borderRadius: 3,
              backgroundColor: colors.cobalt,
            }}
          />
          {site.name}
        </div>

        <div
          style={{
            position: "absolute",
            top: 116,
            left: 68,
            width: 650,
            height: 1,
            backgroundColor: "rgba(17, 24, 39, 0.14)",
          }}
        />

        <div
          style={{
            position: "absolute",
            top: 154,
            left: 68,
            display: "flex",
            width: 670,
            flexDirection: "column",
            fontSize: 56,
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: -2.1,
          }}
        >
          {site.image.headline.map((line, index) => (
            <div
              key={line}
              style={{
                display: "flex",
                color:
                  index === site.image.headline.length - 1
                    ? colors.cobalt
                    : colors.foreground,
              }}
            >
              {line}
            </div>
          ))}
        </div>

        <div
          style={{
            position: "absolute",
            top: 458,
            left: 68,
            display: "flex",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: 7,
              height: 34,
              marginRight: 17,
              borderRadius: 2,
              backgroundColor: colors.cobalt,
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: 25,
              fontWeight: 600,
              letterSpacing: -0.5,
            }}
          >
            {site.image.positioning}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: 529,
            left: 68,
            display: "flex",
            alignItems: "center",
            color: colors.muted,
            fontSize: 22,
            fontWeight: 500,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              marginRight: 13,
              borderRadius: 999,
              backgroundColor: colors.lime,
            }}
          />
          {location}
        </div>

        <div
          style={{
            position: "absolute",
            top: 74,
            left: 805,
            display: "flex",
            width: 338,
            height: 492,
            borderRadius: 31,
            backgroundColor: colors.lime,
          }}
        />

        <div
          style={{
            position: "absolute",
            top: 56,
            left: 788,
            display: "flex",
            width: 338,
            height: 492,
            overflow: "hidden",
            border: `4px solid ${colors.background}`,
            borderRadius: 31,
            backgroundColor: "#DDE3EA",
          }}
        >
          <img
            src={portraitSource}
            alt=""
            width={436}
            height={581}
            style={{
              position: "absolute",
              top: -40,
              left: -49,
              width: 436,
              height: 581,
              objectFit: "cover",
            }}
          />
        </div>

        <div
          style={{
            position: "absolute",
            right: 62,
            bottom: 52,
            display: "flex",
            width: 93,
            height: 6,
            borderRadius: 2,
            backgroundColor: colors.cobalt,
          }}
        />
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Space Grotesk",
          data: spaceGroteskMedium,
          style: "normal",
          weight: 500,
        },
        {
          name: "Space Grotesk",
          data: spaceGroteskSemibold,
          style: "normal",
          weight: 600,
        },
        {
          name: "Space Grotesk",
          data: spaceGroteskBold,
          style: "normal",
          weight: 700,
        },
      ],
    },
  );
}
