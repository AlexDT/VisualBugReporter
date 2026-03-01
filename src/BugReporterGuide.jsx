import { useState, useCallback } from "react";
import { BOOKMARKLET_CODE } from "./bookmarklet";


export default function BugReporterGuide() {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("setup");

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(BOOKMARKLET_CODE).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      color: "#e0e0e0",
      fontFamily: "'JetBrains Mono', 'SF Mono', 'Fira Code', ui-monospace, monospace",
      padding: "32px 24px",
    }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <span style={{ fontSize: 28 }}>🐛</span>
            <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: "#ff4444", letterSpacing: "-0.5px" }}>
              Bug Reporter v2.1
            </h1>
          </div>
          <p style={{ margin: 0, color: "#666", fontSize: 13, lineHeight: 1.6 }}>
            Point-and-click bug annotations with visual feedback. Works in Brave, Chrome, Firefox, Edge.
          </p>
        </div>

        {/* Tabs */}
        <div style={{
          display: "flex", gap: 2, marginBottom: 24,
          background: "#151515", borderRadius: 8, padding: 3,
        }}>
          {["setup", "changes", "demo"].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              flex: 1, padding: "10px 16px", border: "none", borderRadius: 6,
              background: activeTab === tab ? "#ff4444" : "transparent",
              color: activeTab === tab ? "#fff" : "#666",
              fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
              textTransform: "uppercase", letterSpacing: "0.5px", transition: "all 0.2s",
            }}>
              {tab === "setup" ? "① Install" : tab === "changes" ? "② What's New" : "③ Report"}
            </button>
          ))}
        </div>

        {/* Setup Tab */}
        {activeTab === "setup" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{
              background: "#1a1510", borderRadius: 10, padding: 20,
              border: "1px solid #332a10",
            }}>
              <h3 style={{ margin: "0 0 12px", fontSize: 14, color: "#bb9944" }}>
                🦁 Brave / Chromium Setup
              </h3>
              <p style={{ margin: "0 0 12px", color: "#aa8833", fontSize: 13, lineHeight: 1.6 }}>
                Brave blocks pasting <code style={{ background: "#2a2010", padding: "1px 6px", borderRadius: 3 }}>javascript:</code> into the address bar. Use this method instead:
              </p>
              <ol style={{ margin: 0, padding: "0 0 0 20px", color: "#999", fontSize: 13, lineHeight: 2.2 }}>
                <li>Open Bookmark Manager: <code style={{ background: "#222", padding: "1px 6px", borderRadius: 3, color: "#ccc" }}>Ctrl+Shift+O</code> (or <code style={{ background: "#222", padding: "1px 6px", borderRadius: 3, color: "#ccc" }}>⌘+Shift+O</code> on Mac)</li>
                <li>Click the <strong style={{ color: "#fff" }}>⋮ menu → Add new bookmark</strong></li>
                <li>Name: <span style={{ color: "#ff4444" }}>🐛 Bug Mode</span></li>
                <li>URL: <strong style={{ color: "#fff" }}>paste the code below</strong></li>
                <li>Save → it appears in your bookmarks bar</li>
              </ol>
            </div>

            <div style={{
              background: "#151515", borderRadius: 10, padding: 24,
              border: "1px solid #222",
            }}>
              <div style={{
                display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12,
              }}>
                <h3 style={{ margin: 0, fontSize: 14, color: "#ff4444" }}>Bookmarklet Code</h3>
                <button onClick={handleCopy} style={{
                  background: copied ? "#22c55e" : "#ff4444", color: "#fff", border: "none",
                  borderRadius: 6, padding: "8px 20px", fontSize: 12, fontWeight: 600,
                  cursor: "pointer", fontFamily: "inherit", transition: "background 0.2s",
                  minWidth: 100,
                }}>
                  {copied ? "✓ Copied!" : "Copy Code"}
                </button>
              </div>
              <pre style={{
                margin: 0, background: "#0d0d0d", borderRadius: 8, padding: 14, border: "1px solid #1a1a1a",
                fontSize: 10, color: "#555", overflowX: "auto", maxHeight: 80,
                lineHeight: 1.4, wordBreak: "break-all", whiteSpace: "pre-wrap",
              }}>
                {BOOKMARKLET_CODE}
              </pre>
            </div>

            <div style={{
              background: "#151515", borderRadius: 10, padding: 20,
              border: "1px solid #222",
            }}>
              <h3 style={{ margin: "0 0 8px", fontSize: 14, color: "#888" }}>
                Alternative: DevTools Console
              </h3>
              <p style={{ margin: 0, color: "#666", fontSize: 13, lineHeight: 1.6 }}>
                Open DevTools (<code style={{ background: "#222", padding: "1px 6px", borderRadius: 3, color: "#aaa" }}>F12</code>) → Console → paste the code without the <code style={{ background: "#222", padding: "1px 6px", borderRadius: 3, color: "#aaa" }}>javascript:</code> prefix → Enter.
              </p>
            </div>
          </div>
        )}

        {/* What's New Tab */}
        {activeTab === "changes" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              {
                icon: "🎯",
                title: "Clicks actually register now",
                desc: "Previous prompt is dismissed before opening a new one — no more swallowed clicks when rapidly annotating multiple elements.",
                color: "#22c55e",
              },
              {
                icon: "📌",
                title: "Markers follow elements on scroll",
                desc: "Markers reposition on scroll and resize using live getBoundingClientRect — they stay pinned to their elements.",
                color: "#22c55e",
              },
              {
                icon: "🧹",
                title: "Cursor cleanup on destroy",
                desc: "All inline crosshair cursors are tracked in a Set and cleaned up when Bug Mode is deactivated or destroyed.",
                color: "#22c55e",
              },
              {
                icon: "🔧",
                title: "SVG-safe element detection",
                desc: "Uses getAttribute('class') instead of .className — works correctly with SVG elements that have SVGAnimatedString.",
                color: "#22c55e",
              },
              {
                icon: "🔔",
                title: "Toast notifications",
                desc: "Green toast pops up at the top: \"✓ Bug #3 registered\" every time you annotate. You'll always know it worked.",
                color: "#22c55e",
              },
              {
                icon: "💥",
                title: "Flash animation on select",
                desc: "Clicked elements flash orange briefly so you see exactly which element was captured.",
                color: "#ff8800",
              },
              {
                icon: "⌨️",
                title: "Global Escape key dismisses prompt",
                desc: "Press Escape anywhere to cancel the current annotation prompt — not just when the input is focused.",
                color: "#4488ff",
              },
              {
                icon: "🔗",
                title: "Page URL in report",
                desc: "Copied report now includes the page URL at the top — so Claude knows which page you're on.",
                color: "#4488ff",
              },
            ].map(({ icon, title, desc, color }) => (
              <div key={title} style={{
                display: "flex", gap: 14, background: "#151515", borderRadius: 10,
                padding: 18, border: "1px solid #222",
              }}>
                <span style={{ fontSize: 20, flexShrink: 0 }}>{icon}</span>
                <div>
                  <h4 style={{ margin: "0 0 4px", fontSize: 13, color }}>{title}</h4>
                  <p style={{ margin: 0, color: "#888", fontSize: 12, lineHeight: 1.5 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Report Tab */}
        {activeTab === "demo" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{
              background: "#151515", borderRadius: 10, padding: 24, border: "1px solid #222",
            }}>
              <h3 style={{ margin: "0 0 16px", fontSize: 14, color: "#ff4444" }}>
                What you paste into Claude
              </h3>
              <pre style={{
                margin: 0, background: "#0d0d0d", borderRadius: 8, padding: 16,
                fontSize: 12, color: "#ccc", lineHeight: 1.8, overflowX: "auto",
                border: "1px solid #1a1a1a",
              }}>
{`Page: https://mysite.com/checkout

Bug 1:
  Element: <button> type=submit
  Selector: form.checkout > button.submit-btn
  Text: "Place Order"
  Issue: Does nothing when clicked

Bug 2:
  Element: <span>
  Selector: #cart-total > span.price
  Text: "€0.00"
  Issue: Shows wrong total, should be €47.50

Bug 3:
  Element: <div>
  Selector: .product-card:nth-child(3) > div.desc
  Text: "Lorem ipsum dolor sit amet..."
  Issue: Still has placeholder text`}
              </pre>
            </div>

            <div style={{
              background: "#0d1a0d", borderRadius: 10, padding: 20, border: "1px solid #1a331a",
            }}>
              <p style={{ margin: 0, color: "#6b6", fontSize: 13, lineHeight: 1.7 }}>
                <strong>Workflow:</strong> Paste this + mention your framework (e.g. "Next.js app" or "plain HTML"). Claude maps the selectors to your source code and proposes targeted fixes. If using Claude in Chrome, Claude can also read the live page to cross-reference.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
