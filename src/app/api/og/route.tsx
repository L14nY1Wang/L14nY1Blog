import { ImageResponse } from "next/og";
import { siteConfig, type Locale } from "@/config/site";
import { isLocale } from "@/i18n";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title")?.trim() || siteConfig.name).slice(0, 180);
  const code = (searchParams.get("code")?.trim() || "SPEC").slice(0, 24);
  const category = (searchParams.get("category")?.trim() || "AI INFRA")
    .toUpperCase()
    .slice(0, 32);
  const localeParam = searchParams.get("locale");
  const locale: Locale = localeParam && isLocale(localeParam) ? localeParam : "zh";

  const subtitle =
    locale === "zh" ? "AI 基础设施技术档案" : "AI INFRASTRUCTURE ARCHIVE";
  const titleFontSize = title.length > 64 ? 42 : title.length > 36 ? 52 : 64;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 36,
          backgroundColor: "#F2F3F5",
          color: "#111215",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            backgroundColor: "#FFFFFF",
            border: "2px solid #181A1F",
          }}
        >
          <div
            style={{
              width: "100%",
              height: 10,
              display: "flex",
              backgroundColor: "#FFE600",
            }}
          />

          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              padding: "32px 44px 0 44px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontSize: 18,
                letterSpacing: 1,
              }}
            >
              <div style={{ display: "flex", alignItems: "center" }}>
                <div
                  style={{
                    display: "flex",
                    backgroundColor: "#181A1F",
                    color: "#FFFFFF",
                    padding: "6px 14px",
                    fontWeight: 700,
                  }}
                >
                  {`[${code}]`}
                </div>
                <div
                  style={{
                    display: "flex",
                    marginLeft: 12,
                    padding: "5px 12px",
                    border: "1px solid #181A1F",
                    color: "#111215",
                    fontWeight: 700,
                  }}
                >
                  {category}
                </div>
              </div>
              <div style={{ display: "flex", color: "#5B6070" }}>
                {"TALOS-SPEC // 2026"}
              </div>
            </div>

            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                padding: "20px 0",
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: 15,
                  letterSpacing: 3,
                  color: "#8A8F9C",
                  marginBottom: 18,
                }}
              >
                {"FIELD NOTES / ENGINEERING SPECIFICATION"}
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: titleFontSize,
                  fontWeight: 800,
                  lineHeight: 1.15,
                  letterSpacing: -1,
                  color: "#111215",
                  maxHeight: 230,
                  overflow: "hidden",
                }}
              >
                {title}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderTop: "1px solid #D2D5DC",
                padding: "18px 0",
                fontSize: 16,
                letterSpacing: 0.5,
              }}
            >
              <div style={{ display: "flex", fontWeight: 700, color: "#181A1F" }}>
                {"L14nY1 // PROTOCOL"}
              </div>
              <div style={{ display: "flex", color: "#5B6070" }}>{subtitle}</div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  color: "#5B6070",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    width: 10,
                    height: 10,
                    borderRadius: 9999,
                    backgroundColor: "#009B72",
                    marginRight: 8,
                  }}
                />
                <div style={{ display: "flex" }}>{"ONLINE"}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
