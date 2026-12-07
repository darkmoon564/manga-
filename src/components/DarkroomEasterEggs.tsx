"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, Terminal, Sparkles, HelpCircle, Check } from "lucide-react";
import { PORTFOLIO, type SafelightTheme } from "@/data/portfolio";
import { useDarkroom } from "./DarkroomProvider";

interface TerminalLine {
  type: "cmd" | "out" | "accent";
  text: string;
}

type SecretKey = "bankai" | "combo" | "frame37" | "xray" | "cli";

const SECRET_RIDDLES: { key: SecretKey; code: string; title: string; clue: string }[] = [
  {
    key: "bankai",
    code: "S-01",
    title: "Eclipse Overdrive",
    clue: "Speak a Soul Reaper's final release aloud on your keyboard.",
  },
  {
    key: "combo",
    code: "S-02",
    title: "Iaido Combo",
    clue: "Strike three times rapidly before the katana cools.",
  },
  {
    key: "frame37",
    code: "S-03",
    title: "Frame 37A",
    clue: "Squeeze one bonus exposure at the very end of the roll.",
  },
  {
    key: "xray",
    code: "S-04",
    title: "X-Ray Negative",
    clue: "Tap the 35MM canister badge in the navbar to trip a darkroom light leak.",
  },
  {
    key: "cli",
    code: "S-05",
    title: "Darkroom Shell",
    clue: "Press backtick (`) or Ctrl+K to enter the hidden terminal.",
  },
];

const MANGA_FAVS = [
  { title: "Berserk", note: "Hyper-detailed crosshatching & monumental scale" },
  { title: "Akira", note: "Cyber-seinen architecture & kinetic motion" },
  { title: "Death Note", note: "Noir chiaroscuro & psychological tension" },
  { title: "Vagabond", note: "Expressive ink discipline & negative space" },
  { title: "Seven Deadly Sins", note: "High-energy shonen linework & dynamics" },
];

export function DarkroomEasterEggs() {
  const { setTheme, unlockXray, overdrive, toggleOverdrive, motionEnabled } = useDarkroom();

  const [bankaiCutIn, setBankaiCutIn] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [frame37Open, setFrame37Open] = useState(false);
  const [hintsOpen, setHintsOpen] = useState(false);
  const [cliOpen, setCliOpen] = useState(false);
  const [cliInput, setCliInput] = useState("");
  const [foundSecrets, setFoundSecrets] = useState<SecretKey[]>([]);
  const [cliHistory, setCliHistory] = useState<TerminalLine[]>([
    { type: "accent", text: "DARKROOM CLI v1.0 // ROLL 01 ACCESS GRANTED" },
    { type: "out", text: "Type 'help' to see available commands. Press Esc to close." },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<number | null>(null);
  const foundRef = useRef<Set<SecretKey>>(new Set());

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3400);
  };

  const recordSecret = (key: SecretKey, customMsg?: string) => {
    const isNew = !foundRef.current.has(key);
    if (isNew) {
      foundRef.current.add(key);
      const count = foundRef.current.size;
      setFoundSecrets(Array.from(foundRef.current));
      const remaining = SECRET_RIDDLES.length - count;
      if (remaining === 0) {
        showToast("ALL 5/5 SECRETS FOUND // MASTER OF ROLL 01 ✓");
      } else {
        showToast(
          `SECRET ${count}/5 FOUND — ${remaining} MORE HIDDEN ON ROLL 01`
        );
      }
    } else if (customMsg) {
      showToast(customMsg);
    }
  };

  const triggerBankai = () => {
    const turningOn = !overdrive;
    toggleOverdrive();
    if (motionEnabled) {
      setBankaiCutIn(true);
      window.setTimeout(() => setBankaiCutIn(false), 1480);
    }
    if (turningOn) {
      recordSecret("bankai", "卍解 // ECLIPSE OVERDRIVE ACTIVATED");
    } else {
      showToast("ECLIPSE OVERDRIVE SHEATHED");
    }
  };

  // 1. DevTools Console Art Greeting (Runs once on mount)
  useEffect(() => {
    const ascii = `
   ___  _____ _   _ _____ _____   _   _ _____  ___  ___   __
  / _ \\/  ___| | | |_   _|_   _| | | | |_   _||_  |/ _ \\ \\ \\ / /
 / /_\\ \\ \`--.| |_| | | |   | |   | | | | | |    | / /_\\ \\ \\ V /
 |  _  |\`--. \\  _  | | |   | |   | | | | | |    | |  _  |  \\ /
 | | | /\\__/ / | | |_| |_  | |   \\ \\_/ /_| |_ /\\__/ / | |  | |
 \\_| |_\\____/\\_| |_/\\___/  \\_/    \\___/ \\___/ \\____/\\_| |_/\\_/
    `;
    // eslint-disable-next-line no-console
    console.log(
      `%c${ascii}\n%c  35MM DARKROOM // AI ENGINEER & FULL-STACK BUILDER\n%c  5 secrets are hidden on Roll 01. Check [ ? ] SECRETS in the footer for clues.\n  Hiring or building something ambitious? -> ${PORTFOLIO.brand.email}`,
      "color: #e63946; font-weight: bold; font-family: monospace;",
      "color: #f4f1ea; font-weight: bold; font-size: 12px; font-family: monospace;",
      "color: #a19d95; font-size: 11px; font-family: monospace;"
    );
  }, []);

  // 2. Global Keyboard & Custom Event Listeners
  useEffect(() => {
    let buffer = "";

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput = Boolean(target?.closest("input, textarea, [contenteditable='true']"));

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCliOpen((prev) => {
          if (!prev) recordSecret("cli");
          return !prev;
        });
        return;
      }

      if (e.key === "Escape") {
        setCliOpen(false);
        setFrame37Open(false);
        setHintsOpen(false);
        return;
      }

      if (isInput) return;

      if (e.key === "`") {
        e.preventDefault();
        setCliOpen((prev) => {
          if (!prev) recordSecret("cli");
          return !prev;
        });
        return;
      }

      if (e.key.length === 1 && /^[a-zA-Z]$/.test(e.key)) {
        buffer = (buffer + e.key.toLowerCase()).slice(-10);
        if (buffer.endsWith("bankai") || buffer.endsWith("katana")) {
          buffer = "";
          triggerBankai();
        }
      }
    };

    const onOpenFrame37 = () => {
      setFrame37Open(true);
      recordSecret("frame37");
    };
    const onOpenHints = () => setHintsOpen(true);
    const onSecretFound = (e: Event) => {
      const custom = e as CustomEvent<SecretKey>;
      if (custom.detail) recordSecret(custom.detail);
    };
    const onShowToast = (e: Event) => {
      const custom = e as CustomEvent<string>;
      if (custom.detail) showToast(custom.detail);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-frame-37", onOpenFrame37);
    window.addEventListener("open-secrets-hints", onOpenHints);
    window.addEventListener("darkroom-secret-found", onSecretFound);
    window.addEventListener("darkroom-toast", onShowToast);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-frame-37", onOpenFrame37);
      window.removeEventListener("open-secrets-hints", onOpenHints);
      window.removeEventListener("darkroom-secret-found", onSecretFound);
      window.removeEventListener("darkroom-toast", onShowToast);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [overdrive, motionEnabled]);

  useEffect(() => {
    if (cliOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [cliOpen]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [cliHistory]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const parts = trimmed.toLowerCase().split(/\s+/);
    const cmd = parts[0];
    const arg = parts[1];

    const push = (lines: TerminalLine[]) =>
      setCliHistory((prev) => [...prev, { type: "cmd", text: `$ ${trimmed}` }, ...lines]);

    switch (cmd) {
      case "help":
        push([
          { type: "out", text: "Available commands:" },
          { type: "out", text: "  whoami       — engineer profile & location" },
          { type: "out", text: "  projects     — list flagship builds (01A–06A)" },
          { type: "out", text: "  certs        — verified licenses & certifications" },
          { type: "out", text: "  theme <name> — switch theme (crimson|amber|silver|proof|xray)" },
          { type: "out", text: "  bankai       — toggle Eclipse Overdrive mode" },
          { type: "out", text: "  frame37      — open hidden Frame 37A bonus exposure" },
          { type: "out", text: "  secrets      — view secret hunter progress" },
          { type: "out", text: "  hire         — copy email & dispatch info" },
          { type: "out", text: "  clear / exit — clear log or close terminal" },
        ]);
        break;
      case "whoami":
        push([
          { type: "accent", text: `${PORTFOLIO.brand.name} (@${PORTFOLIO.brand.handle})` },
          { type: "out", text: `${PORTFOLIO.brand.role} · ${PORTFOLIO.brand.location}` },
          { type: "out", text: `Status: ${PORTFOLIO.brand.availability}` },
          { type: "out", text: `Core: ${PORTFOLIO.brand.coreStack.join(" · ")}` },
        ]);
        break;
      case "projects":
        push(
          PORTFOLIO.frames.map((f) => ({
            type: "out" as const,
            text: `  [${f.frameCode}] ${f.title} — ${f.subtitle}`,
          }))
        );
        break;
      case "certs":
        push(
          PORTFOLIO.exposures.map((c) => ({
            type: "out" as const,
            text: `  [${c.placement}] ${c.event} (${c.year})`,
          }))
        );
        break;
      case "theme": {
        const valid: SafelightTheme[] = ["crimson", "amber", "silver", "proof", "xray"];
        if (arg && valid.includes(arg as SafelightTheme)) {
          if (arg === "xray") {
            unlockXray();
            recordSecret("xray");
          } else {
            setTheme(arg as SafelightTheme);
          }
          push([{ type: "accent", text: `Safelight filter switched -> ${arg.toUpperCase()}` }]);
        } else {
          push([{ type: "out", text: "Usage: theme <crimson|amber|silver|proof|xray>" }]);
        }
        break;
      }
      case "bankai":
      case "katana":
        push([{ type: "accent", text: "卍解 // EXECUTING ECLIPSE OVERDRIVE..." }]);
        setCliOpen(false);
        triggerBankai();
        break;
      case "frame37":
        push([{ type: "accent", text: "Opening hidden FRAME 37A..." }]);
        setCliOpen(false);
        setFrame37Open(true);
        recordSecret("frame37");
        break;
      case "secrets":
      case "secret":
        push([{ type: "accent", text: `Secrets found: ${foundRef.current.size}/5 — opening clue slip...` }]);
        setCliOpen(false);
        setHintsOpen(true);
        break;
      case "hire":
        try {
          navigator.clipboard.writeText(PORTFOLIO.brand.email);
        } catch {
          // ignore
        }
        push([
          { type: "accent", text: `Copied ${PORTFOLIO.brand.email} to clipboard!` },
          { type: "out", text: "GitHub: https://github.com/darkmoon564" },
          { type: "out", text: "LinkedIn: https://linkedin.com/in/ashitvijay" },
        ]);
        break;
      case "clear":
        setCliHistory([{ type: "accent", text: "DARKROOM CLI CLEARED." }]);
        break;
      case "exit":
      case "quit":
        setCliOpen(false);
        break;
      default:
        push([{ type: "out", text: `Unknown command '${cmd}'. Type 'help' for options.` }]);
    }
  };

  return (
    <>
      {/* 1. BANKAI FULL-SCREEN DIAGONAL SLASH CUT-IN (Theme-Matched!) */}
      {bankaiCutIn && (
        <div
          aria-hidden="true"
          className="bankai-cutin pointer-events-none fixed inset-0 z-[130] flex items-center justify-center overflow-hidden bg-black/90"
        >
          <div
            className="absolute h-2 w-[160vw] -rotate-12"
            style={{
              background:
                "linear-gradient(90deg, transparent, var(--accent), #ffffff, var(--accent), transparent)",
              boxShadow: "0 0 40px var(--accent), 0 0 80px var(--accent)",
            }}
          />
          <div className="relative z-10 text-center">
            <p
              className="font-kanji text-6xl font-bold tracking-[0.25em] text-white sm:text-8xl"
              style={{ textShadow: "0 0 28px var(--accent)" }}
            >
              卍解
            </p>
            <p
              className="font-mono-tech mt-3 text-xs font-bold uppercase tracking-[0.4em]"
              style={{ color: "var(--accent)" }}
            >
              BANKAI OVERDRIVE // ROLL 02 UNLOCKED
            </p>
          </div>
        </div>
      )}

      {/* 2. SECRET PROGRESS TOAST NOTIFICATION */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-[110] flex items-center gap-2.5 border px-4 py-2.5 shadow-2xl backdrop-blur-md"
          style={{
            borderColor: "var(--accent)",
            backgroundColor: "var(--bg-panel)",
            boxShadow: "0 0 24px -6px var(--accent-glow)",
          }}
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--accent)" }} />
          <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider">
            {toast}
          </span>
        </div>
      )}

      {/* 3. CRYPTIC DARKROOM CLUE SLIP MODAL ([ ? ] SECRETS) */}
      {hintsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Darkroom Secrets Clue Slip"
          onClick={() => setHintsOpen(false)}
          className="fixed inset-0 z-[115] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="manga-panel relative w-full max-w-lg overflow-hidden shadow-2xl"
          >
            <div className="sprocket-strip" aria-hidden="true" />
            <div
              className="flex items-center justify-between border-b px-5 py-3"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elevated)" }}
            >
              <div className="flex items-center gap-2">
                <HelpCircle className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: "var(--accent)" }}>
                  DARKROOM CLUE SLIP // {foundSecrets.length}/5 FOUND
                </span>
              </div>
              <button
                type="button"
                onClick={() => setHintsOpen(false)}
                aria-label="Close clue slip"
                className="border p-1 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{ borderColor: "var(--border-strong)" }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6">
              <p className="text-xs leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                Five hidden exposures are buried inside Roll 01. Follow the riddles below—each
                entry stamps itself once you trigger it.
              </p>

              <ul className="mt-4 space-y-2.5">
                {SECRET_RIDDLES.map((item) => {
                  const unlocked = foundSecrets.includes(item.key);
                  return (
                    <li
                      key={item.key}
                      className="flex items-start justify-between gap-3 border border-dashed p-3"
                      style={{
                        borderColor: unlocked ? "var(--accent)" : "var(--border-strong)",
                        backgroundColor: unlocked ? "var(--accent-soft)" : "var(--bg-elevated)",
                      }}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono-tech text-[10px] font-bold" style={{ color: "var(--accent)" }}>
                            {item.code}
                          </span>
                          <span className="font-mono-tech text-xs font-bold uppercase">
                            {unlocked ? item.title : "???"}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                          {item.clue}
                        </p>
                      </div>

                      <span
                        className="font-mono-tech inline-flex shrink-0 items-center gap-1 border px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest"
                        style={{
                          borderColor: unlocked ? "var(--accent)" : "var(--border)",
                          color: unlocked ? "var(--accent)" : "var(--fg-subtle)",
                        }}
                      >
                        {unlocked ? (
                          <>
                            <Check className="h-3 w-3" />
                            <span>Found</span>
                          </>
                        ) : (
                          <span>Locked</span>
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="sprocket-strip" aria-hidden="true" />
          </div>
        </div>
      )}

      {/* 4. SECRET FRAME 37A BONUS EXPOSURE MODAL */}
      {frame37Open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Secret Frame 37A Bonus Exposure"
          onClick={() => setFrame37Open(false)}
          className="fixed inset-0 z-[115] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="manga-panel relative w-full max-w-xl overflow-hidden shadow-2xl"
          >
            <div className="sprocket-strip" aria-hidden="true" />
            <div
              className="flex items-center justify-between border-b px-5 py-3"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elevated)" }}
            >
              <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.24em]" style={{ color: "var(--accent)" }}>
                SECRET EXPOSURE // FRAME 37A
              </span>
              <button
                type="button"
                onClick={() => setFrame37Open(false)}
                aria-label="Close Frame 37A"
                className="border p-1 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{ borderColor: "var(--border-strong)" }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="font-mono-tech text-[10px] uppercase tracking-widest" style={{ color: "var(--fg-subtle)" }}>
                YOU FOUND THE EXTRA FRAME AT THE END OF THE ROLL
              </p>
              <h3 className="font-display mt-2 text-4xl uppercase tracking-wide">
                BONUS EXPOSURE: <span style={{ color: "var(--accent)" }}>37A</span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                Every 36-exposure 35mm roll secretly hides a 37th frame if you load it carefully in
                the dark. This entire portfolio blends my two obsessions: building autonomous AI
                systems that ship in production, and the raw visual storytelling of classic manga.
              </p>

              <div className="mt-5 border-t pt-4" style={{ borderColor: "var(--border)" }}>
                <p className="font-mono-tech text-[10px] uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                  MANGA DNA BEHIND THIS SITE
                </p>
                <ul className="mt-3 space-y-2">
                  {MANGA_FAVS.map((m) => (
                    <li key={m.title} className="flex items-baseline justify-between gap-4 text-xs">
                      <span className="font-mono-tech font-bold uppercase">{m.title}</span>
                      <span className="text-right" style={{ color: "var(--fg-muted)" }}>
                        {m.note}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                style={{ borderColor: "var(--border)" }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setFrame37Open(false);
                    setHintsOpen(true);
                  }}
                  className="font-mono-tech text-[10px] uppercase tracking-widest underline underline-offset-4 transition-colors hover:text-[var(--accent)]"
                  style={{ color: "var(--fg-muted)" }}
                >
                  View all 5 secret clues →
                </button>
                <span
                  className="font-mono-tech border px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest"
                  style={{
                    borderColor: "var(--accent)",
                    backgroundColor: "var(--accent-soft)",
                    color: "var(--accent)",
                  }}
                >
                  37A UNLOCKED ✓
                </span>
              </div>
            </div>
            <div className="sprocket-strip" aria-hidden="true" />
          </div>
        </div>
      )}

      {/* 5. HIDDEN DARKROOM CLI TERMINAL (` or Ctrl+K) */}
      {cliOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Darkroom CLI Terminal"
          onClick={() => setCliOpen(false)}
          className="fixed inset-0 z-[115] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="manga-panel flex h-[440px] w-full max-w-2xl flex-col overflow-hidden shadow-2xl"
          >
            <div
              className="flex items-center justify-between border-b px-4 py-2.5"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elevated)" }}
            >
              <div className="flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                <span className="font-mono-tech text-[11px] font-bold uppercase tracking-widest">
                  darkmoon564@roll-01:~
                </span>
              </div>
              <button
                type="button"
                onClick={() => setCliOpen(false)}
                aria-label="Close terminal"
                className="border p-1 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{ borderColor: "var(--border-strong)" }}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex-1 space-y-1.5 overflow-y-auto p-4 font-mono-tech text-xs">
              {cliHistory.map((line, i) => (
                <p
                  key={i}
                  className="whitespace-pre-wrap leading-relaxed"
                  style={{
                    color:
                      line.type === "accent"
                        ? "var(--accent)"
                        : line.type === "cmd"
                        ? "var(--fg)"
                        : "var(--fg-muted)",
                  }}
                >
                  {line.text}
                </p>
              ))}
              <div ref={scrollEndRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(cliInput);
                setCliInput("");
              }}
              className="flex items-center gap-2 border-t px-4 py-3"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elevated)" }}
            >
              <span className="font-mono-tech text-xs font-bold" style={{ color: "var(--accent)" }}>
                $
              </span>
              <input
                ref={inputRef}
                type="text"
                value={cliInput}
                onChange={(e) => setCliInput(e.target.value)}
                placeholder="Type a command (help, whoami, projects, secrets, bankai)..."
                className="font-mono-tech flex-1 bg-transparent text-xs outline-none"
                style={{ color: "var(--fg)" }}
              />
            </form>
          </div>
        </div>
      )}
    </>
  );
}
