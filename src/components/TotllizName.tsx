"use client";

import { useEffect, useRef, useState } from "react";
import { saveCanvasImage } from "@/lib/fontCanvas";

// 토틀리즈 한글: 영문 대문자를 돌리고 쌓아 만든 한글. 그리기 엔진은 public/totlliz/name-engine.js
type Look = { font: string; col: number; bg?: string; lay?: number; same?: boolean; oh?: number; ohw?: number; cap?: boolean; sig?: boolean };
type Engine = {
  ready(look: Look): Promise<void>;
  draw(text: string, look: Look, width: number, height: number, bylineSize: number): HTMLCanvasElement;
  letters(text: string, look: Look): [string, string][];
  link(text: string, look: Look): string;
};

const LOOKS: { label: string; look: Look }[] = [
  { label: "Classic", look: { font: "Times", col: 0 } },
  { label: "Party", look: { font: "Monoton", lay: 1, same: true, col: 5 } },
  { label: "Bold", look: { font: "Abril", col: 2, oh: 3, ohw: 1 } },
  { label: "Gothic", look: { font: "Blackletter", col: 3 } },
  { label: "Aqua", look: { font: "Futura", col: 13, bg: "#85ced1" } },
  { label: "Berry", look: { font: "Lobster", col: 19, bg: "#ffe3ec", oh: 2, ohw: 1 } },
  { label: "Neon", look: { font: "Monoton", lay: 1, same: true, col: 17, bg: "#0d0b1e" } },
  { label: "Gold", look: { font: "Cinzel", col: 25, bg: "#111111" } },
];
const FONTS_CSS = "https://fonts.googleapis.com/css2?family=Tinos&family=Abril+Fatface&family=Monoton&family=UnifrakturCook:wght@700&family=Jost:wght@500&family=Lobster&family=Cinzel:wght@500&display=swap";

let loading: Promise<Engine> | null = null;
/** Loads the engine and its fonts once, when the first result is shown. */
function loadEngine(): Promise<Engine> {
  loading ??= (async () => {
    const add = (el: HTMLLinkElement | HTMLScriptElement) =>
      new Promise<void>((resolve, reject) => {
        el.onload = () => resolve();
        el.onerror = () => { el.remove(); reject(new Error("load failed")); };
        document.head.append(el);
      });
    const css = Object.assign(document.createElement("link"), { rel: "stylesheet", href: FONTS_CSS });
    const js = Object.assign(document.createElement("script"), { src: "/totlliz/name-engine.js" });
    await Promise.all([add(css).catch(() => {}), add(js)]);
    const engine = (window as unknown as { TOTLLIZ: Engine }).TOTLLIZ;
    await Promise.all(LOOKS.map((l) => engine.ready(l.look)));
    return engine;
  })().catch((e) => { loading = null; throw e; });
  return loading;
}

const paint = (to: HTMLCanvasElement | null, from: HTMLCanvasElement) => {
  if (!to) return;
  to.width = from.width;
  to.height = from.height;
  to.getContext("2d")?.drawImage(from, 0, 0);
};

/** Four or more syllables fill a square better on two lines. */
const twoLines = (name: string) => {
  const c = [...name];
  if (c.length < 4 || name.includes(" ")) return name;
  const half = Math.ceil(c.length / 2);
  return c.slice(0, half).join("") + "\n" + c.slice(half).join("");
};

interface Props {
  name: string;
  options: string[];
  isKo: boolean;
  onPick: (name: string) => void;
  onLog?: (data: Record<string, unknown>) => void;
}

export default function TotllizName({ name, options, isKo, onPick, onLog }: Props) {
  const [engine, setEngine] = useState<Engine | null>(null);
  const [failed, setFailed] = useState(false);
  const [look, setLook] = useState(0);
  const [saving, setSaving] = useState(false);
  const big = useRef<HTMLCanvasElement>(null);
  const thumbs = useRef<(HTMLCanvasElement | null)[]>([]);

  useEffect(() => {
    let live = true;
    loadEngine().then((e) => { if (live) setEngine(e); }, () => { if (live) setFailed(true); });
    return () => { live = false; };
  }, []);

  useEffect(() => {
    if (engine) paint(big.current, engine.draw(name, LOOKS[look].look, 1200, 700, 24));
  }, [engine, name, look]);
  useEffect(() => {
    if (engine) LOOKS.forEach((l, i) => paint(thumbs.current[i], engine.draw(name, { ...l.look, cap: false, sig: false }, 240, 140, 24)));
  }, [engine, name]);

  // 그릴 수 없으면 빈 칸을 두지 않는다
  if (failed) return null;

  const save = async () => {
    if (!engine || saving) return;
    setSaving(true);
    try {
      await saveCanvasImage(engine.draw(twoLines(name), LOOKS[look].look, 2160, 2160, 40), `my-hangul-name-${name}.png`);
      onLog?.({ type: "totlliz_save", name, look: LOOKS[look].label });
    } finally {
      setSaving(false);
    }
  };
  const letters = engine?.letters(name, LOOKS[look].look).filter(([c]) => c.trim()) ?? [];

  return (
    <section id="totlliz-name" className="w-full rounded-xl bg-white border-2 border-violet-500 shadow-lg shadow-violet-200/40 overflow-hidden scroll-mt-4">
      <div className="px-5 pt-4 pb-3">
        <h2 className="text-lg font-bold text-violet-900 leading-tight">{isKo ? "영문자로 쓴 내 한글 이름" : "Your Hangul name, in English letters"}</h2>
        <p className="text-sm text-slate-500 mt-1">{isKo ? "영문 대문자를 돌리고 쌓아서 만든 한글입니다." : "Each Hangul letter here is made of English capitals, turned and stacked."}</p>
      </div>
      <canvas ref={big} width={1200} height={700} role="img" aria-label={isKo ? `영문 대문자로 쓴 ${name}` : `${name} written with English capital letters`} className="block w-full border-y border-violet-100" />
      <div className="px-5 py-4 space-y-3">
        {options.length > 1 && (
          <div role="group" aria-label={isKo ? "한글 표기" : "Hangul spelling"} className="flex flex-wrap gap-1.5">
            {options.map((o) => (
              <button key={o} lang="ko" aria-pressed={o === name} onClick={() => onPick(o)}
                className={`px-3 py-2 text-sm rounded-lg border transition ${o === name ? "bg-violet-900 border-violet-900 text-white" : "border-violet-200 text-violet-600 hover:border-violet-400"}`}>
                {o}
              </button>
            ))}
          </div>
        )}
        <ul lang="ko" className="flex flex-wrap gap-1.5">
          {letters.map(([c, t], i) => (
            <li key={i} className="flex-1 basis-14 text-center bg-violet-50 rounded-lg px-1 py-2 leading-tight">
              <b className="block text-xl text-violet-900">{c}</b>
              <span className="text-lg tracking-widest" style={{ fontFamily: "'Times New Roman', Tinos, serif" }}>{t}</span>
            </li>
          ))}
        </ul>
        <div role="group" aria-label={isKo ? "모양" : "Style"} className="grid grid-cols-4 gap-2">
          {LOOKS.map((l, i) => (
            <button key={l.label} aria-pressed={i === look} onClick={() => { setLook(i); onLog?.({ type: "totlliz_look", name, look: l.label }); }}
              className={`rounded-lg border overflow-hidden text-xs text-violet-700 pb-1.5 transition ${i === look ? "border-violet-600 ring-2 ring-violet-600" : "border-violet-200 hover:border-violet-400"}`}>
              <canvas ref={(el) => { thumbs.current[i] = el; }} width={240} height={140} className="block w-full" />
              {l.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button onClick={save} disabled={!engine || saving} className="text-sm font-medium bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white px-3 py-3 rounded-lg transition">
            {isKo ? "그림 저장" : "Save image"}
          </button>
          <a href={engine?.link(name, LOOKS[look].look) ?? "https://hangul.love/totlliz"} target="_blank" rel="noopener noreferrer" onClick={() => onLog?.({ type: "totlliz_more", name })}
            className="text-sm font-medium text-center text-violet-600 border border-violet-200 hover:border-violet-600 px-3 py-3 rounded-lg transition">
            {isKo ? "더 많은 모양" : "More styles"}
          </a>
        </div>
      </div>
    </section>
  );
}
