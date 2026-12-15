import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Maximize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export const SIGN_UP_URL = "/quick-credit-verification";
export const LOGO_URL = "/images/logo.png";

interface WistiaPlayerElement extends HTMLElement {
  currentTime: number;
  duration: number;
  muted: boolean;
  volume: number;
  state: string;
  play: () => Promise<void>;
  pause: () => Promise<void>;
  requestFullscreen: () => Promise<void>;
}

const wistiaScripts = new Map<string, Promise<void>>();

function loadWistiaScript(src: string, type?: "module") {
  const existing = wistiaScripts.get(src);
  if (existing) return existing;

  const promise = new Promise<void>((resolve, reject) => {
    const existingEl = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
    if (existingEl?.dataset["loaded"] === "true") {
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    if (type) script.type = type;
    script.addEventListener(
      "load",
      () => {
        script.dataset["loaded"] = "true";
        resolve();
      },
      { once: true },
    );
    script.addEventListener(
      "error",
      () => {
        wistiaScripts.delete(src);
        script.remove();
        reject(new Error(`Unable to load Wistia script: ${src}`));
      },
      { once: true },
    );
    document.head.appendChild(script);
  });

  wistiaScripts.set(src, promise);
  return promise;
}

function formatVideoTime(seconds: number) {
  const safeSeconds = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  return `${Math.floor(safeSeconds / 60)}:${String(safeSeconds % 60).padStart(2, "0")}`;
}

export function CtaButton({
  children = "Sign Up Now",
  href = SIGN_UP_URL,
  className,
}: {
  children?: ReactNode;
  href?: string;
  className?: string;
}) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-7 py-3.5 font-heading text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-cta transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-cta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    className,
  );

  if (href.startsWith("/")) {
    return (
      <Link to={href} className={classes}>
        {children}
        <ArrowRight
          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden
        />
      </Link>
    );
  }

  return (
    <a href={href} className={classes}>
      {children}
      <ArrowRight
        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
        aria-hidden
      />
    </a>
  );
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-xs font-bold uppercase tracking-[0.2em] text-primary", className)}>
      {children}
    </p>
  );
}

export function Disclaimer({ className }: { className?: string }) {
  return (
    <p className={cn("text-xs italic text-muted-foreground", className)}>
      Earnings vary and may be zero.
    </p>
  );
}

export function VideoFrame({
  id = "9nqlr9s389",
  title = "Credit Partner Pro video",
  seo,
  aspect,
}: {
  id?: string;
  title?: string;
  seo?: boolean;
  aspect?: string;
}) {
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<WistiaPlayerElement | null>(null);
  const [loadedScriptId, setLoadedScriptId] = useState<string | null>(null);
  const [playerReady, setPlayerReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playerError, setPlayerError] = useState<string | null>(null);

  const scriptsReady = loadedScriptId === id;

  useEffect(() => {
    let active = true;
    setPlayerReady(false);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setPlayerError(null);

    Promise.all([
      loadWistiaScript(`https://fast.wistia.com/embed/${id}.js`, "module"),
      loadWistiaScript("https://fast.wistia.com/player.js"),
    ])
      .then(() => customElements.whenDefined("wistia-player"))
      .then(() => {
        if (active) setLoadedScriptId(id);
      })
      .catch((error: unknown) => {
        if (active) {
          setPlayerError(
            error instanceof Error ? error.message : "Unable to load the video player.",
          );
        }
      });

    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    const container = playerContainerRef.current;
    if (!scriptsReady || !container) return;

    container.replaceChildren();

    const player = document.createElement("wistia-player") as WistiaPlayerElement;
    player.setAttribute("media-id", id);
    if (seo !== undefined) player.setAttribute("seo", String(seo));
    if (aspect) player.setAttribute("aspect", aspect);
    player.setAttribute("aria-label", title);
    player.setAttribute("player-color", "1f9d6e");
    player.setAttribute("autoplay", "false");
    player.setAttribute("silent-autoplay", "false");
    player.setAttribute("big-play-button", "false");
    player.setAttribute("play-bar-control", "false");
    player.setAttribute("play-pause-control", "false");
    player.setAttribute("volume-control", "false");
    player.setAttribute("fullscreen-control", "false");
    player.setAttribute("settings-control", "false");
    player.className = "absolute inset-0 size-full";

    const syncPlayerState = () => {
      setPlayerReady(true);
      setIsPlaying(player.state === "playing");
      setIsMuted(Boolean(player.muted));
      if (typeof player.volume === "number") setVolume(player.volume);
      if (typeof player.currentTime === "number") setCurrentTime(player.currentTime);
      if (typeof player.duration === "number") setDuration(player.duration);
    };
    const playerEvents = [
      "api-ready",
      "loaded-media-data",
      "time-update",
      "loaded-metadata",
      "play",
      "pause",
      "ended",
      "mute-change",
      "volume-change",
    ];
    playerEvents.forEach((event) => player.addEventListener(event, syncPlayerState));
    playerRef.current = player;
    container.appendChild(player);

    return () => {
      playerEvents.forEach((event) => player.removeEventListener(event, syncPlayerState));
      player.remove();
      if (playerRef.current === player) playerRef.current = null;
    };
  }, [aspect, id, scriptsReady, seo, title]);

  async function togglePlayback() {
    const player = playerRef.current;
    if (!player) return;

    try {
      if (isPlaying) {
        await player.pause();
      } else {
        await player.play();
      }
      setPlayerError(null);
    } catch (error) {
      setPlayerError(error instanceof Error ? error.message : "Unable to control video playback.");
    }
  }

  async function enterFullscreen() {
    const player = playerRef.current;
    if (!player) return;

    try {
      await player.requestFullscreen();
      setPlayerError(null);
    } catch (error) {
      setPlayerError(error instanceof Error ? error.message : "Unable to enter fullscreen.");
    }
  }

  function toggleMute() {
    const player = playerRef.current;
    if (!player) return;
    player.muted = !player.muted;
    setIsMuted(player.muted);
  }

  function changeVolume(value: number) {
    const player = playerRef.current;
    if (!player) return;
    player.volume = value;
    player.muted = value === 0;
    setVolume(value);
    setIsMuted(player.muted);
  }

  return (
    <div className="overflow-hidden rounded-xl border-2 border-primary bg-card shadow-sm">
      <div className="relative aspect-video w-full overflow-hidden bg-navy">
        {!playerReady && !playerError && (
          <div
            aria-hidden
            style={{
              backgroundImage: `url('https://fast.wistia.com/embed/medias/${id}/swatch')`,
            }}
            className="pointer-events-none absolute inset-0 bg-contain bg-center bg-no-repeat blur-[5px]"
          />
        )}
        <div key={id} ref={playerContainerRef} className="absolute inset-0" />
        {playerReady && !isPlaying && !playerError && (
          <button
            type="button"
            aria-label="Play video"
            onClick={togglePlayback}
            className="group/play absolute inset-0 z-10 flex cursor-pointer items-center justify-center bg-navy/15 transition-colors hover:bg-navy/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="inline-flex size-16 items-center justify-center rounded-full border-2 border-white bg-primary text-primary-foreground shadow-lg transition-transform duration-200 group-hover/play:scale-105">
              <Play className="ml-0.5 size-7 fill-current" aria-hidden />
            </span>
          </button>
        )}
        {playerError && (
          <p
            role="alert"
            className="absolute inset-x-3 bottom-3 z-10 rounded-md bg-destructive px-3 py-2 text-xs text-destructive-foreground"
          >
            {playerError}
          </p>
        )}
        {!playerReady && !playerError && (
          <p className="relative z-10 flex size-full items-center justify-center bg-navy/35 text-sm font-medium text-white">
            Loading video…
          </p>
        )}
      </div>
      <div className="flex items-center gap-3 border-t border-border bg-card px-3 py-2.5 text-navy sm:gap-4 sm:px-4">
        <button
          type="button"
          aria-label={isPlaying ? "Pause video" : "Play video"}
          disabled={!playerReady}
          onClick={togglePlayback}
          className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPlaying ? (
            <Pause className="size-4" aria-hidden />
          ) : (
            <Play className="size-4 fill-current" aria-hidden />
          )}
        </button>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
          {formatVideoTime(currentTime)} / {formatVideoTime(duration)}
        </span>
        <input
          type="range"
          aria-label="Video timeline"
          min={0}
          max={duration || 1}
          step={0.1}
          value={duration ? Math.min(currentTime, duration) : 0}
          disabled={!playerReady || !duration}
          onChange={(event) => {
            if (playerRef.current)
              playerRef.current.currentTime = Number(event.currentTarget.value);
          }}
          className="h-1 min-w-0 flex-1 cursor-pointer accent-primary disabled:cursor-not-allowed disabled:opacity-50"
        />
        <div className="group/volume flex shrink-0 items-center gap-2">
          <button
            type="button"
            aria-label={isMuted ? "Unmute video" : "Mute video"}
            disabled={!playerReady}
            onClick={toggleMute}
            className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isMuted ? (
              <VolumeX className="size-4" aria-hidden />
            ) : (
              <Volume2 className="size-4" aria-hidden />
            )}
          </button>
          <input
            type="range"
            aria-label="Volume"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            disabled={!playerReady}
            onChange={(event) => changeVolume(Number(event.currentTarget.value))}
            style={{
              background: `linear-gradient(to right, var(--primary) ${volume * 100}%, color-mix(in oklab, var(--foreground) 18%, white) ${volume * 100}%)`,
            }}
            className="volume-slider h-2 min-w-0 w-0 cursor-pointer opacity-0 transition-[width,opacity] duration-200 group-hover/volume:w-16 group-hover/volume:opacity-100 group-focus-within/volume:w-16 group-focus-within/volume:opacity-100 disabled:cursor-not-allowed"
          />
        </div>
        <button
          type="button"
          aria-label="Fullscreen"
          disabled={!playerReady}
          onClick={enterFullscreen}
          className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Maximize className="size-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
