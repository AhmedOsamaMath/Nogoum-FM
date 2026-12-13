import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX, Radio } from "lucide-react";

const STREAM = "https://audio.nrpstream.com/listen/nogoumfm/radio.mp3";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [status, setStatus] = useState("اضغط تشغيل عشان تسمع البث");
  const [volume, setVolume] = useState(0.85);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = muted ? 0 : volume;
  }, [volume, muted]);

  async function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      setStatus("متوقف");
      return;
    }
    setStatus("بيوصل البث…");
    try {
      audio.src = `${STREAM}?t=${Date.now()}`;
      await audio.play();
      setPlaying(true);
      setStatus("على الهوا — 100.6");
    } catch {
      setPlaying(false);
      setStatus("مش قادر يوصل للبث. جرب تاني.");
    }
  }

  return (
    <main className="mx-auto flex min-h-svh max-w-md flex-col px-5 pt-10 pb-28">
      <header className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-2 text-gold">
          <Radio className="size-5" aria-hidden />
          <span className="text-sm font-bold tracking-wide">بث مباشر</span>
        </div>
        <span className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
          القاهرة
        </span>
      </header>

      <section className="flex flex-1 flex-col items-center justify-center text-center">
        <div className="relative mb-8 grid size-44 place-items-center rounded-full bg-surface shadow-[0_0_0_12px_#10245c,0_0_0_13px_#2a458c]">
          <span
            className={`absolute inset-0 rounded-full border border-gold/40 ${playing ? "animate-ping" : ""}`}
            style={{ animationDuration: "2.4s" }}
          />
          <div className="relative z-10 text-center">
            <p className="text-4xl font-extrabold leading-none text-fg">نجوم</p>
            <p className="mt-1 text-lg font-bold text-gold">إف إم</p>
          </div>
        </div>

        <h1 className="text-3xl font-extrabold">نجوم إف إم</h1>
        <p className="mt-1 text-gold">100.6 · على كيفك</p>
        <p className="mt-4 min-h-6 text-sm text-muted" aria-live="polite">
          {status}
        </p>

        <button
          type="button"
          onClick={toggle}
          className="mt-8 grid size-20 place-items-center rounded-full bg-gold text-bg transition-transform duration-200 hover:scale-105 active:scale-95"
          aria-label={playing ? "إيقاف" : "تشغيل"}
        >
          {playing ? <Pause className="size-8" /> : <Play className="ms-1 size-8" />}
        </button>

        <div className="mt-10 flex w-full items-center gap-3 rounded-2xl bg-surface px-4 py-3">
          <button
            type="button"
            onClick={() => setMuted((v) => !v)}
            className="grid size-11 place-items-center rounded-full bg-surface-2 text-fg"
            aria-label={muted ? "إلغاء الكتم" : "كتم"}
          >
            {muted || volume === 0 ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={muted ? 0 : volume}
            onChange={(e) => {
              setMuted(false);
              setVolume(Number(e.target.value));
            }}
            className="h-1.5 w-full accent-[var(--color-gold)]"
            aria-label="الصوت"
          />
        </div>
      </section>

      <audio
        ref={audioRef}
        preload="none"
        onPlaying={() => {
          setPlaying(true);
          setStatus("على الهوا — 100.6");
        }}
        onWaiting={() => playing && setStatus("بيستنى الشبكة…")}
        onError={() => {
          setPlaying(false);
          setStatus("البث مش متاح دلوقتي.");
        }}
      />

      <footer className="mt-10 text-center text-xs text-muted">
        أول إذاعة خاصة في مصر · 2003
      </footer>
    </main>
  );
}
