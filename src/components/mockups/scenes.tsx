import {
  AlertTriangle,
  ArrowDownToLine,
  Check,
  CheckCircle2,
  FileAudio,
  FileVideo,
  Gauge,
  Lock,
  MoonStar,
  Paperclip,
  Play,
  Radio,
  Search,
} from "lucide-react";
import type { MockupScene } from "@/content/types";
import { cn } from "@/lib/utils";
import { MacWindow } from "./mac-window";

/**
 * Hand-drawn "screenshots" of PureScribe, rendered as themed DOM
 * so they stay crisp at any size and adapt to light/dark. Content mirrors
 * the real app: editor with synced highlighting, model manager, exports.
 */

const WAVE_HEIGHTS = [
  38, 62, 45, 80, 55, 90, 40, 70, 58, 85, 47, 66, 52, 78, 42, 88, 60, 50, 74,
  44, 82, 56, 68, 48, 76, 40, 64, 86, 54, 72, 46, 60, 84, 50, 68, 42, 58, 78,
  48, 66,
];

function Waveform({ animate, played = 0.45 }: { animate: boolean; played?: number }) {
  return (
    <div className="flex h-6 flex-1 items-center gap-[2px] overflow-hidden">
      {WAVE_HEIGHTS.map((height, index) => {
        const isPlayed = index / WAVE_HEIGHTS.length < played;
        return (
          <span
            key={index}
            className={cn(
              "w-[3px] shrink-0 rounded-full",
              isPlayed ? "bg-brand" : "bg-border",
              animate && isPlayed && "animate-waveform",
            )}
            style={{
              height: `${height}%`,
              animationDelay: `${(index % 8) * 0.12}s`,
            }}
          />
        );
      })}
    </div>
  );
}

const TRANSCRIPT_ROWS = [
  { time: "11:42", text: "…the interesting part is what happens offline.", active: false },
  { time: "11:48", text: "Everything runs on the machine in front of you —", active: true },
  { time: "11:53", text: "no upload, no queue, no account.", active: false },
  { time: "11:57", text: "You press transcribe and it's just… done.", active: false },
  { time: "12:04", text: "That changes how you treat recordings.", active: false },
];

function EditorScene({ animate }: { animate: boolean }) {
  return (
    <div className="flex aspect-[16/10] text-[10px] leading-normal">
      <aside className="hidden w-[27%] shrink-0 flex-col gap-1 border-r border-border bg-muted/40 p-2.5 sm:flex">
        <p className="px-1.5 pb-1 font-mono text-[8px] uppercase tracking-widest text-muted-foreground">
          Library
        </p>
        {[
          { name: "interview.m4a", meta: "27:31", active: true },
          { name: "standup-monday.mp3", meta: "09:12", active: false },
          { name: "lecture-04.mp4", meta: "48:05", active: false },
          { name: "voicenote 12.wav", meta: "01:47", active: false },
        ].map((file) => (
          <div
            key={file.name}
            className={cn(
              "flex items-center gap-1.5 rounded-md px-1.5 py-1.5",
              file.active ? "bg-brand-soft text-foreground" : "text-muted-foreground",
            )}
          >
            <FileAudio className="size-3 shrink-0" strokeWidth={1.6} />
            <span className="truncate">{file.name}</span>
            <span className="ml-auto font-mono text-[8px]">{file.meta}</span>
          </div>
        ))}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center gap-2 border-b border-border px-3 py-2">
          <div className="flex h-5 flex-1 items-center gap-1.5 rounded-md border border-border bg-muted/50 px-2 text-muted-foreground">
            <Search className="size-2.5" strokeWidth={1.6} />
            <span className="text-[9px]">Search transcript…</span>
          </div>
          <span className="rounded-md bg-brand px-2 py-1 text-[9px] font-medium text-brand-foreground">
            Export
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-0.5 overflow-hidden p-3">
          {TRANSCRIPT_ROWS.map((row) => (
            <div
              key={row.time}
              className={cn(
                "flex gap-2.5 rounded-md px-2 py-1.5",
                row.active && "border-l-2 border-brand bg-brand-soft",
              )}
            >
              <span className="shrink-0 pt-px font-mono text-[8px] text-muted-foreground">
                {row.time}
              </span>
              <span className={cn(row.active ? "text-foreground" : "text-muted-foreground")}>
                {row.text}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2.5 border-t border-border px-3 py-2.5">
          <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
            <Play className="ml-px size-2.5 fill-current" strokeWidth={0} />
          </span>
          <Waveform animate={animate} />
          <span className="shrink-0 font-mono text-[8px] text-muted-foreground">
            12:04 / 27:31
          </span>
        </div>
      </div>
    </div>
  );
}

const MODEL_ROWS = [
  { name: "Tiny", size: "78 MB", state: "installed", pro: false },
  { name: "Base", size: "148 MB", state: "installed", pro: false },
  { name: "Small", size: "488 MB", state: "downloading", pro: false },
  { name: "Medium", size: "1.5 GB", state: "get", pro: false },
  { name: "Turbo", size: "1.6 GB", state: "get", pro: true },
  { name: "Large", size: "3.1 GB", state: "get", pro: true },
] as const;

function RatingDots({ filled }: { filled: number }) {
  return (
    <span className="flex gap-[3px]">
      {Array.from({ length: 5 }, (_, index) => (
        <span
          key={index}
          className={cn(
            "size-[5px] rounded-full",
            index < filled ? "bg-brand" : "bg-border",
          )}
        />
      ))}
    </span>
  );
}

function ModelsScene() {
  return (
    <div className="aspect-[16/10] p-4 text-[10px]">
      <p className="pb-1 text-[13px] font-semibold tracking-tight">Whisper models</p>
      <p className="pb-3 text-[9px] text-muted-foreground">
        Downloads are verified with SHA-256 before install.
      </p>
      <div className="flex flex-col gap-1">
        {MODEL_ROWS.map((model, index) => (
          <div
            key={model.name}
            className="flex items-center gap-3 rounded-lg border border-border bg-muted/30 px-2.5 py-[7px]"
          >
            <span className="w-14 font-medium">
              {model.name}
              {model.pro && (
                <span className="ml-1.5 rounded-full bg-brand-soft px-1.5 py-px font-mono text-[7px] font-semibold uppercase tracking-wide text-brand">
                  Pro
                </span>
              )}
            </span>
            <span className="hidden w-12 font-mono text-[8px] text-muted-foreground sm:block">
              {model.size}
            </span>
            <span className="hidden items-center gap-1.5 sm:flex">
              <RatingDots filled={5 - index} />
            </span>
            <span className="ml-auto flex items-center">
              {model.state === "installed" && (
                <span className="flex items-center gap-1 text-[9px] text-muted-foreground">
                  <Check className="size-2.5 text-brand" strokeWidth={2.4} /> Installed
                </span>
              )}
              {model.state === "downloading" && (
                <span className="flex w-20 items-center gap-1.5">
                  <span className="h-1 flex-1 overflow-hidden rounded-full bg-border">
                    <span className="block h-full w-[64%] rounded-full bg-brand" />
                  </span>
                  <span className="font-mono text-[8px] text-muted-foreground">64%</span>
                </span>
              )}
              {model.state === "get" && (
                <span className="rounded-md border border-border px-2 py-0.5 text-[9px] font-medium">
                  Get
                </span>
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const EXPORT_FORMATS = [
  { name: "Plain text", ext: ".txt", selected: false },
  { name: "Markdown", ext: ".md", selected: false },
  { name: "SubRip subtitles", ext: ".srt", selected: true },
  { name: "WebVTT subtitles", ext: ".vtt", selected: false },
  { name: "JSON", ext: ".json", selected: false },
];

function ExportScene() {
  return (
    <div className="flex aspect-[16/10] items-center justify-center bg-muted/30 p-5 text-[10px]">
      <div className="w-full max-w-64 rounded-xl border border-border bg-card p-3.5 shadow-[0_16px_32px_-16px_var(--shadow-color)]">
        <p className="pb-0.5 text-[12px] font-semibold tracking-tight">Export transcript</p>
        <p className="pb-2.5 text-[9px] text-muted-foreground">interview.m4a · 27:31</p>
        <div className="flex flex-col gap-1">
          {EXPORT_FORMATS.map((format) => (
            <div
              key={format.ext}
              className={cn(
                "flex items-center gap-2 rounded-md border px-2 py-1.5",
                format.selected
                  ? "border-brand/40 bg-brand-soft"
                  : "border-border",
              )}
            >
              <span
                className={cn(
                  "flex size-2.5 items-center justify-center rounded-full border",
                  format.selected ? "border-brand" : "border-border",
                )}
              >
                {format.selected && <span className="size-1.5 rounded-full bg-brand" />}
              </span>
              <span className={format.selected ? "font-medium" : "text-muted-foreground"}>
                {format.name}
              </span>
              <span className="ml-auto font-mono text-[8px] text-muted-foreground">
                {format.ext}
              </span>
            </div>
          ))}
        </div>
        <div className="flex justify-end gap-1.5 pt-3">
          <span className="rounded-md border border-border px-2.5 py-1 text-[9px]">Cancel</span>
          <span className="rounded-md bg-brand px-2.5 py-1 text-[9px] font-medium text-brand-foreground">
            Export…
          </span>
        </div>
      </div>
    </div>
  );
}

function DropzoneScene() {
  return (
    <div className="flex aspect-[16/10] flex-col items-center justify-center gap-3 p-6 text-[10px]">
      <div className="flex w-full max-w-72 flex-col items-center gap-2.5 rounded-xl border-2 border-dashed border-border py-8">
        <span className="flex size-9 items-center justify-center rounded-full bg-brand-soft text-brand">
          <ArrowDownToLine className="size-4" strokeWidth={1.8} />
        </span>
        <p className="text-[12px] font-medium tracking-tight">Drop audio or video</p>
        <div className="flex flex-wrap justify-center gap-1 px-4">
          {["MP3", "WAV", "M4A", "AAC", "FLAC", "MP4", "MOV"].map((ext) => (
            <span
              key={ext}
              className="rounded-full border border-border px-1.5 py-px font-mono text-[7px] text-muted-foreground"
            >
              {ext}
            </span>
          ))}
        </div>
      </div>
      <div className="flex w-full max-w-72 items-center gap-2 rounded-lg border border-border bg-muted/40 px-2.5 py-2">
        <FileVideo className="size-3.5 text-muted-foreground" strokeWidth={1.6} />
        <span className="truncate">lecture-04.mp4</span>
        <span className="ml-auto rounded-full bg-brand-soft px-1.5 py-px font-mono text-[7px] font-medium uppercase tracking-wide text-brand">
          Queued
        </span>
      </div>
    </div>
  );
}

/**
 * Stagebox Remote. Channel strips mirror the real app: number, +48V, meter
 * with peak-hold line, gain readout, HPF. The four unlocked strips are the
 * free tier; the rest carry the lock overlay, meters still running.
 */
const CHANNELS = [
  { n: 1, gain: "+34dB", level: 0.0, peak: 0.06, p48: true, unlocked: true },
  { n: 2, gain: "+24dB", level: 0.62, peak: 0.78, p48: false, unlocked: true },
  { n: 3, gain: "+45dB", level: 0.41, peak: 0.55, p48: true, unlocked: true },
  { n: 4, gain: "−6dB", level: 0.08, peak: 0.12, p48: false, unlocked: true },
  { n: 5, gain: "+24dB", level: 0.71, peak: 0.88, p48: false, unlocked: false },
  { n: 6, gain: "+12dB", level: 0.34, peak: 0.47, p48: false, unlocked: false },
];

function ChannelMeter({ level, peak }: { level: number; peak: number }) {
  // Green up to 65 %, yellow to 85 %, red above — the app's own thresholds.
  const green = Math.min(level, 0.65);
  const yellow = Math.max(0, Math.min(level, 0.85) - 0.65);
  const red = Math.max(0, level - 0.85);
  return (
    <div className="relative h-16 w-3 overflow-hidden rounded-[3px] bg-foreground/85">
      <div className="absolute inset-x-px bottom-px flex flex-col-reverse">
        <span className="w-full bg-emerald-400" style={{ height: `${green * 100}%` }} />
        <span className="w-full bg-amber-400" style={{ height: `${yellow * 100}%` }} />
        <span className="w-full bg-red-500" style={{ height: `${red * 100}%` }} />
      </div>
      {peak > 0.02 && (
        <span
          className="absolute inset-x-px h-[1.5px] bg-white"
          style={{ bottom: `${peak * 100}%` }}
        />
      )}
    </div>
  );
}

function ConsoleScene({ animate }: { animate: boolean }) {
  return (
    <div className="aspect-[16/10] bg-muted/30 p-3 text-[10px]">
      <div className="flex items-center gap-2 pb-2.5">
        <span className="size-1.5 rounded-full bg-emerald-500" />
        <div className="leading-tight">
          <p className="text-[10px] font-semibold tracking-tight">Y001 · Tio1608-D2</p>
          <p className="text-[8px] text-muted-foreground">192.168.3.105 · 16 inputs</p>
        </div>
        <span
          className={cn(
            "ml-auto rounded-md px-1.5 py-0.5 font-mono text-[7px] font-semibold uppercase tracking-wide",
            animate
              ? "bg-brand text-brand-foreground"
              : "border border-border text-muted-foreground",
          )}
        >
          Peak
        </span>
        <span className="rounded-md px-1.5 py-0.5 font-mono text-[7px] font-semibold uppercase tracking-wide text-red-500">
          +48V
        </span>
      </div>

      <div className="grid grid-cols-6 gap-1.5">
        {CHANNELS.map((channel) => (
          <div
            key={channel.n}
            className="relative flex flex-col items-center gap-1 rounded-lg border border-border bg-card px-1 py-1.5"
          >
            <span className="text-[9px] font-bold">{channel.n}</span>
            <span
              className={cn(
                "w-full rounded-[3px] py-px text-center font-mono text-[6px] font-bold",
                channel.p48
                  ? "bg-red-500 text-white"
                  : "bg-muted text-muted-foreground",
              )}
            >
              +48V
            </span>
            <ChannelMeter level={channel.level} peak={channel.peak} />
            <span className="w-full rounded-[3px] bg-foreground/85 py-px text-center font-mono text-[6.5px] font-bold text-emerald-400">
              {channel.gain}
            </span>
            <span className="w-full rounded-[3px] bg-muted py-px text-center font-mono text-[6px] text-muted-foreground">
              HPF
            </span>
            {!channel.unlocked && (
              <span className="absolute inset-0 flex items-center justify-center rounded-lg bg-card/75">
                <Lock className="size-3 text-muted-foreground" strokeWidth={1.8} />
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const UNITS = [
  { name: "Y001 · Tio1608-D2", meta: "192.168.3.105 · 16 inputs", state: "online" },
  { name: "Y002 · Tio1608-D2", meta: "192.168.3.106 · 16 inputs", state: "online" },
  { name: "Y007 · Rio3224-D2", meta: "192.168.3.112 · 32 inputs", state: "online" },
  { name: "Y009 · Tio1608-D2", meta: "reconnecting…", state: "offline" },
];

function UnitsScene() {
  return (
    <div className="flex aspect-[16/10] flex-col gap-1.5 bg-muted/30 p-4 text-[10px]">
      <p className="pb-0.5 font-mono text-[8px] uppercase tracking-widest text-muted-foreground">
        Units found
      </p>
      {UNITS.map((unit) => (
        <div
          key={unit.name}
          className="flex items-center gap-2 rounded-lg border border-border bg-card px-2.5 py-2"
        >
          <span
            className={cn(
              "size-1.5 shrink-0 rounded-full",
              unit.state === "online" ? "bg-emerald-500" : "bg-amber-400",
            )}
          />
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[9.5px] font-semibold tracking-tight">{unit.name}</p>
            <p className="truncate text-[8px] text-muted-foreground">{unit.meta}</p>
          </div>
          {unit.state === "online" && (
            <Radio className="ml-auto size-3 shrink-0 text-brand" strokeWidth={1.8} />
          )}
        </div>
      ))}
    </div>
  );
}

/* Pilote — flights and recency, mirroring the app's Logbook and Totals tabs. */

type LogbookRow =
  | { kind: "month"; label: string; total: string }
  | {
      kind: "flight";
      date: string;
      route: string;
      aircraft: string;
      total: string;
      night?: string;
      sim?: boolean;
    };

const LOGBOOK_ROWS: LogbookRow[] = [
  { kind: "month", label: "August 2026", total: "3.0" },
  { kind: "flight", date: "11 Aug", route: "KPAO → KHAF", aircraft: "N172SP · C172", total: "0.9" },
  { kind: "flight", date: "11 Aug", route: "KHAF → KPAO", aircraft: "N172SP · C172", total: "0.8" },
  { kind: "flight", date: "5 Aug", route: "KPAO → KPAO", aircraft: "N172SP · C172", total: "1.2" },
  { kind: "month", label: "July 2026", total: "7.7" },
  { kind: "flight", date: "31 Jul", route: "KPAO → KMRY", aircraft: "N301PA · PA44", total: "2.2" },
  {
    kind: "flight",
    date: "31 Jul",
    route: "KMRY → KPAO",
    aircraft: "N301PA · PA44",
    total: "2.1",
    night: "0.8",
  },
  {
    kind: "flight",
    date: "22 Jul",
    route: "KPAO → KPAO",
    aircraft: "SIM-FMX · PA44",
    total: "1.5",
    sim: true,
  },
  { kind: "flight", date: "14 Jul", route: "KSBA → KPAO", aircraft: "N172SP · C172", total: "1.7" },
];

function LogbookScene() {
  return (
    <div className="flex aspect-[16/10] flex-col gap-1 bg-muted/30 p-4 text-[10px]">
      {LOGBOOK_ROWS.map((row) =>
        row.kind === "month" ? (
          <div
            key={row.label}
            className="flex items-baseline justify-between px-0.5 pb-0.5 pt-1 first:pt-0"
          >
            <p className="font-mono text-[8px] uppercase tracking-widest text-muted-foreground">
              {row.label}
            </p>
            <p className="font-mono text-[9px] font-semibold tabular-nums text-muted-foreground">
              {row.total}
            </p>
          </div>
        ) : (
          <div
            key={`${row.date}-${row.route}`}
            className="flex items-center gap-2 rounded-lg border border-border bg-card px-2.5 py-1.5"
          >
            <span className="w-9 shrink-0 font-mono text-[8px] text-muted-foreground">
              {row.date}
            </span>
            <div className="min-w-0 leading-tight">
              <p className="truncate text-[9.5px] font-semibold tracking-tight">{row.route}</p>
              <p className="truncate text-[8px] text-muted-foreground">{row.aircraft}</p>
            </div>
            <div className="ml-auto flex shrink-0 items-center gap-2">
              {row.night && (
                <span className="flex items-center gap-0.5 text-[8px] text-muted-foreground">
                  <MoonStar className="size-2.5" strokeWidth={1.8} />
                  {row.night}
                </span>
              )}
              <span className="text-right leading-tight">
                <span
                  className={cn(
                    "block font-mono text-[10px] font-semibold tabular-nums",
                    row.sim && "text-muted-foreground",
                  )}
                >
                  {row.total}
                </span>
                {row.sim && (
                  <span className="block font-mono text-[7px] uppercase text-muted-foreground/70">
                    sim
                  </span>
                )}
              </span>
            </div>
          </div>
        ),
      )}
    </div>
  );
}

const RECENCY = [
  {
    title: "Carrying passengers · SEL",
    detail: "4 takeoffs and 4 landings in the last 90 days",
    rule: "14 CFR § 61.57(a)",
    state: "ok",
  },
  {
    title: "Instrument currency",
    detail: "4 of 6 approaches in 6 months · holding missing",
    rule: "14 CFR § 61.57(c)",
    state: "bad",
  },
  {
    title: "Night passengers · SEL",
    detail: "1 of 3 night takeoffs · 1 of 3 full-stop landings",
    rule: "14 CFR § 61.57(b)",
    state: "bad",
  },
  {
    title: "Flight review",
    detail: "Last review Jun 29, 2026",
    rule: "Expires Jun 30, 2028",
    state: "ok",
  },
  {
    title: "Medical certificate",
    detail: "Expires in 3 weeks",
    rule: "Sep 4, 2026",
    state: "warn",
  },
];

function RecencyScene() {
  return (
    <div className="flex aspect-[16/10] flex-col gap-1.5 bg-muted/30 p-4 text-[10px]">
      <p className="pb-0.5 font-mono text-[8px] uppercase tracking-widest text-muted-foreground">
        Recency
      </p>
      {RECENCY.map((item) => (
        <div
          key={item.title}
          className="flex items-start gap-2 rounded-lg border border-border bg-card px-2.5 py-2"
        >
          {item.state === "ok" && (
            <CheckCircle2 className="mt-px size-3 shrink-0 text-emerald-500" strokeWidth={2} />
          )}
          {item.state === "warn" && (
            <AlertTriangle className="mt-px size-3 shrink-0 text-amber-500" strokeWidth={2} />
          )}
          {item.state === "bad" && (
            <span className="mt-1 size-1.5 shrink-0 rounded-full bg-rose-500" />
          )}
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[9.5px] font-semibold tracking-tight">{item.title}</p>
            <p className="truncate text-[8px] text-muted-foreground">{item.detail}</p>
            <p className="truncate font-mono text-[7.5px] text-muted-foreground/70">
              {item.rule}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* Serviced — the due-dates dashboard and the asset list, mirroring the app's
   Due and Assets tabs. Demo data only. */

const DUE_ROWS = [
  { section: "Overdue", items: [
    { asset: "Beneteau Oceanis 34", task: "Impeller — raw water pump", when: "12 days overdue", state: "bad", counter: "412 h" },
  ]},
  { section: "This month", items: [
    { asset: "Honda CR-V", task: "Oil & filter", when: "in 9 days · or 1,240 km", state: "warn", counter: "82,760 km" },
    { asset: "Maple Street house", task: "Furnace filter", when: "in 16 days", state: "warn" },
  ]},
  { section: "Upcoming", items: [
    { asset: "Kubota BX2380", task: "Hydraulic fluid", when: "≈ Oct 3 · 50 h left", state: "ok", counter: "198 h" },
    { asset: "Maple Street house", task: "Gutter cleaning", when: "in 2 months", state: "ok" },
    { asset: "Honda CR-V", task: "Brake fluid", when: "in 5 months", state: "ok" },
  ]},
] as const;

function DueboardScene() {
  return (
    <div className="flex aspect-[16/10] flex-col gap-1 bg-muted/30 p-4 text-[10px]">
      {DUE_ROWS.map((group) => (
        <div key={group.section} className="contents">
          <p className="px-0.5 pb-0.5 pt-1 font-mono text-[8px] uppercase tracking-widest text-muted-foreground first:pt-0">
            {group.section}
          </p>
          {group.items.map((item) => (
            <div
              key={item.task + item.asset}
              className="flex items-center gap-2 rounded-lg border border-border bg-card px-2.5 py-1.5"
            >
              {item.state === "ok" && (
                <CheckCircle2 className="size-3 shrink-0 text-emerald-500" strokeWidth={2} />
              )}
              {item.state === "warn" && (
                <AlertTriangle className="size-3 shrink-0 text-amber-500" strokeWidth={2} />
              )}
              {item.state === "bad" && (
                <span className="ml-0.5 mr-0.5 size-1.5 shrink-0 rounded-full bg-rose-500" />
              )}
              <div className="min-w-0 leading-tight">
                <p className="truncate text-[9.5px] font-semibold tracking-tight">{item.task}</p>
                <p className="truncate text-[8px] text-muted-foreground">{item.asset}</p>
              </div>
              <div className="ml-auto shrink-0 text-right leading-tight">
                <p className="font-mono text-[8.5px] font-semibold tabular-nums">{item.when}</p>
                {"counter" in item && item.counter && (
                  <p className="flex items-center justify-end gap-0.5 font-mono text-[7.5px] text-muted-foreground/70">
                    <Gauge className="size-2.5" strokeWidth={1.8} />
                    {item.counter}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

const ASSETS = [
  { name: "Maple Street house", kind: "Home · 1998", due: 2, overdue: 0 },
  { name: "Honda CR-V", kind: "Car · 2019 · 82,760 km", due: 1, overdue: 0 },
  { name: "Beneteau Oceanis 34", kind: "Boat · 2011 · 412 h", due: 0, overdue: 1 },
  { name: "Kubota BX2380", kind: "Equipment · 2021 · 198 h", due: 1, overdue: 0 },
  { name: "Airstream Flying Cloud", kind: "RV · 2016 · 41,300 km", due: 0, overdue: 0 },
];

function UpkeepScene() {
  return (
    <div className="flex aspect-[16/10] flex-col gap-1.5 bg-muted/30 p-4 text-[10px]">
      <p className="pb-0.5 font-mono text-[8px] uppercase tracking-widest text-muted-foreground">
        Assets
      </p>
      {ASSETS.map((a) => (
        <div
          key={a.name}
          className="flex items-center gap-2.5 rounded-lg border border-border bg-card px-2.5 py-2"
        >
          <span className="size-6 shrink-0 rounded-md bg-brand-soft" />
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[9.5px] font-semibold tracking-tight">{a.name}</p>
            <p className="truncate text-[8px] text-muted-foreground">{a.kind}</p>
          </div>
          <div className="ml-auto flex shrink-0 items-center gap-1">
            {a.overdue > 0 && (
              <span className="rounded-full bg-rose-500/15 px-1.5 py-px font-mono text-[7.5px] font-semibold text-rose-600">
                {a.overdue} overdue
              </span>
            )}
            {a.due > 0 && (
              <span className="rounded-full bg-amber-500/15 px-1.5 py-px font-mono text-[7.5px] font-semibold text-amber-700">
                {a.due} due
              </span>
            )}
            {a.due === 0 && a.overdue === 0 && (
              <CheckCircle2 className="size-3 text-emerald-500" strokeWidth={2} />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Progression vers un brevet : chaque exigence, sa jauge, et ce qui manque.
 * Chiffres alignés sur le jeu de démonstration de l'app (RYA Yachtmaster
 * Offshore, voile) — pas de données inventées.
 */
const SEA_PROGRESS = [
  { title: "Days at sea", value: "25 / 50", ratio: 0.5, met: false, note: "25 to go" },
  { title: "Days as skipper", value: "11 / 5", ratio: 1, met: true, note: "" },
  { title: "Miles logged", value: "1,918 M / 2,500 M", ratio: 0.77, met: false, note: "582 M to go" },
  { title: "Passages over 60 M", value: "6 / 5", ratio: 1, met: true, note: "" },
  { title: "Miles in tidal waters", value: "65 % / 50 %", ratio: 1, met: true, note: "" },
];

function SeaProgressScene() {
  return (
    <div className="flex aspect-[16/10] flex-col gap-1.5 bg-muted/30 p-4 text-[10px]">
      <p className="pb-0.5 font-mono text-[8px] uppercase tracking-widest text-muted-foreground">
        RYA Yachtmaster Offshore (Sail)
      </p>
      {SEA_PROGRESS.map((item) => (
        <div
          key={item.title}
          className="rounded-lg border border-border bg-card px-2.5 py-1.5 leading-tight"
        >
          <div className="flex items-baseline justify-between gap-2">
            <p className="truncate text-[9.5px] font-semibold tracking-tight">{item.title}</p>
            <span className="flex shrink-0 items-center gap-1">
              <span
                className={cn(
                  "font-mono text-[9px] font-semibold tabular-nums",
                  item.met && "text-emerald-600",
                )}
              >
                {item.value}
              </span>
              {item.met && (
                <CheckCircle2 className="size-2.5 text-emerald-500" strokeWidth={2} />
              )}
            </span>
          </div>
          <div className="mt-1 h-1 overflow-hidden rounded-full bg-muted">
            <div
              className={cn("h-full rounded-full", item.met ? "bg-emerald-500" : "bg-primary")}
              style={{ width: `${Math.round(item.ratio * 100)}%` }}
            />
          </div>
          {item.note && (
            <p className="pt-0.5 font-mono text-[7.5px] text-muted-foreground/70">{item.note}</p>
          )}
        </div>
      ))}
    </div>
  );
}

/** Le carnet : les navigations, leur distance, et ce qu'elles apportent. */
const SEA_LOG_ROWS: Array<
  | { kind: "year"; label: string; total: string }
  | {
      kind: "passage";
      date: string;
      route: string;
      vessel: string;
      miles: string;
      night?: string;
      qualifying?: boolean;
      estimated?: string;
    }
> = [
  { kind: "year", label: "2026", total: "1,102 M" },
  {
    kind: "passage",
    date: "27 Jul",
    route: "Cherbourg → Yarmouth",
    vessel: "Sun Odyssey 409 · skipper",
    miles: "63 M",
    night: "1.5 h",
    qualifying: true,
    estimated: "Includes 9 M estimated across a signal gap",
  },
  {
    kind: "passage",
    date: "28 Jun",
    route: "Brest → La Corogne",
    vessel: "Sun Odyssey 409 · skipper",
    miles: "385 M",
    night: "16 h",
    qualifying: true,
  },
  {
    kind: "passage",
    date: "1 Jul",
    route: "La Corogne → Muxía",
    vessel: "Sun Odyssey 409 · skipper",
    miles: "24 M",
  },
  {
    kind: "passage",
    date: "2 Apr",
    route: "Naples → Capri",
    vessel: "M/Y Aurelia",
    miles: "32 M",
  },
];

function SeaLogScene() {
  return (
    <div className="flex aspect-[16/10] flex-col gap-1 bg-muted/30 p-4 text-[10px]">
      {SEA_LOG_ROWS.map((row) =>
        row.kind === "year" ? (
          <div
            key={row.label}
            className="flex items-baseline justify-between px-0.5 pb-0.5 pt-1 first:pt-0"
          >
            <p className="font-mono text-[8px] uppercase tracking-widest text-muted-foreground">
              {row.label}
            </p>
            <p className="font-mono text-[9px] font-semibold tabular-nums text-muted-foreground">
              {row.total}
            </p>
          </div>
        ) : (
          <div
            key={`${row.date}-${row.route}`}
            className="rounded-lg border border-border bg-card px-2.5 py-1.5"
          >
            <div className="flex items-center gap-2">
              <span className="w-9 shrink-0 font-mono text-[8px] text-muted-foreground">
                {row.date}
              </span>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-[9.5px] font-semibold tracking-tight">{row.route}</p>
                <p className="truncate text-[8px] text-muted-foreground">{row.vessel}</p>
              </div>
              <div className="ml-auto flex shrink-0 items-center gap-2">
                {row.night && (
                  <span className="flex items-center gap-0.5 text-[8px] text-muted-foreground">
                    <MoonStar className="size-2.5" strokeWidth={1.8} />
                    {row.night}
                  </span>
                )}
                {row.qualifying && (
                  <CheckCircle2 className="size-2.5 text-emerald-500" strokeWidth={2} />
                )}
                <span className="font-mono text-[10px] font-semibold tabular-nums">
                  {row.miles}
                </span>
              </div>
            </div>
            {row.estimated && (
              <p className="flex items-center gap-1 pt-0.5 text-[7.5px] text-amber-600">
                <AlertTriangle className="size-2" strokeWidth={2} />
                {row.estimated}
              </p>
            )}
          </div>
        ),
      )}
    </div>
  );
}

/* DayLedger — the Year tab (two separate New York counters and what is still
   undocumented) and the Journal. Figures and labels mirror the app's demo
   year (`-seedDemoYear`): 122 / 183 State, 70 / 183 City, 3 days with no
   entry, the Beekman hotel folio on Feb 11. The "written later" row
   illustrates the app's disclosure label. The scenes show counts and gaps,
   never a residency verdict — the product rule. */

const DAY_COUNTERS = [
  {
    name: "New York State",
    value: "122 / 183",
    ratio: 122 / 183,
    notes: [
      "61 more days would still keep you at 183 or fewer.",
      "89 counted days with no evidence yet, just your word.",
    ],
  },
  {
    name: "New York City",
    value: "70 / 183",
    ratio: 70 / 183,
    notes: [
      "113 more days would still keep you at 183 or fewer.",
      "52 counted days with no evidence yet, just your word.",
    ],
  },
];

function DayYearScene() {
  return (
    <div className="flex aspect-[16/10] flex-col gap-1.5 bg-muted/30 p-4 text-[10px]">
      <div className="flex items-baseline justify-between px-0.5 pb-0.5">
        <p className="font-mono text-[8px] uppercase tracking-widest text-muted-foreground">
          Tax year
        </p>
        <p className="font-mono text-[9px] font-semibold tabular-nums text-muted-foreground">
          2026
        </p>
      </div>
      {DAY_COUNTERS.map((counter) => (
        <div
          key={counter.name}
          className="rounded-lg border border-border bg-card px-2.5 py-2 leading-tight"
        >
          <div className="flex items-baseline justify-between gap-2">
            <p className="truncate text-[10px] font-semibold tracking-tight">{counter.name}</p>
            <span className="shrink-0 font-mono text-[10px] font-semibold tabular-nums">
              {counter.value}
            </span>
          </div>
          <div className="mt-1 h-1 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${Math.round(counter.ratio * 100)}%` }}
            />
          </div>
          {counter.notes.map((note) => (
            <p key={note} className="truncate pt-0.5 text-[7.5px] text-muted-foreground">
              {note}
            </p>
          ))}
        </div>
      ))}
      <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-2.5 py-1.5">
        <AlertTriangle className="size-3 shrink-0 text-amber-500" strokeWidth={2} />
        <p className="truncate text-[9px] font-semibold tracking-tight">
          Fill the gaps — 3 days with no entry
        </p>
      </div>
    </div>
  );
}

const DAY_JOURNAL_ROWS: Array<
  | { kind: "month"; label: string }
  | {
      kind: "day";
      date: string;
      jurisdiction: string;
      attested: "there" | "away";
      evidence?: string;
      later?: boolean;
    }
> = [
  { kind: "month", label: "November 2026" },
  { kind: "day", date: "2026-11-18", jurisdiction: "New York State", attested: "away", evidence: "Boarding pass" },
  { kind: "day", date: "2026-11-17", jurisdiction: "New York State", attested: "away" },
  { kind: "day", date: "2026-11-16", jurisdiction: "New York State", attested: "away", later: true },
  { kind: "month", label: "February 2026" },
  {
    kind: "day",
    date: "2026-02-11",
    jurisdiction: "New York State",
    attested: "there",
    evidence: "Hotel folio, The Beekman — checkout receipt",
  },
  { kind: "day", date: "2026-02-10", jurisdiction: "New York City", attested: "there" },
];

function DayJournalScene() {
  return (
    <div className="flex aspect-[16/10] flex-col gap-1 bg-muted/30 p-4 text-[10px]">
      {DAY_JOURNAL_ROWS.map((row) =>
        row.kind === "month" ? (
          <p
            key={row.label}
            className="px-0.5 pb-0.5 pt-1 font-mono text-[8px] uppercase tracking-widest text-muted-foreground first:pt-0"
          >
            {row.label}
          </p>
        ) : (
          <div
            key={`${row.date}-${row.jurisdiction}`}
            className="flex items-center gap-2 rounded-lg border border-border bg-card px-2.5 py-1.5"
          >
            <span className="w-14 shrink-0 font-mono text-[8.5px] font-semibold tabular-nums">
              {row.date}
            </span>
            <div className="min-w-0 leading-tight">
              <p className="flex items-center gap-1 truncate text-[9.5px] font-semibold tracking-tight">
                {row.jurisdiction}
                <span className="rounded-full bg-muted px-1.5 py-px font-mono text-[7px] font-medium text-muted-foreground">
                  {row.attested}
                </span>
              </p>
              {row.evidence && (
                <p className="flex items-center gap-0.5 truncate text-[8px] text-muted-foreground">
                  <Paperclip className="size-2 shrink-0" strokeWidth={1.8} />
                  {row.evidence}
                </p>
              )}
            </div>
            {row.later && (
              <span className="ml-auto shrink-0 rounded-full bg-amber-500/15 px-1.5 py-px font-mono text-[7.5px] font-semibold text-amber-700">
                written later
              </span>
            )}
          </div>
        ),
      )}
    </div>
  );
}

/* Fundshore — the Overview (FBAR, Form 8938, Form 8621) and a Form 8621
   Part V result. Figures mirror the app's demo data (`-seedDemoData`), which
   is invented and is not a worked tax example. The scenes show what the app
   computed and which line it belongs to — never advice. */

const FUND_OVERVIEW_CARDS = [
  {
    form: "FBAR",
    sub: "FinCEN Form 114 · foreign financial accounts",
    label: "Aggregate maximum value",
    value: "$121,111",
    note: "Over $10,000 · due Apr 15, 2025, extended to Oct 15, 2025",
  },
  {
    form: "Form 8938",
    sub: "Specified foreign financial assets",
    label: "Total on the last day",
    value: "$109,650",
    note: "Your thresholds: $50,000 · $75,000",
  },
  {
    form: "Form 8621",
    sub: "One form per fund",
    label: "Europe Equity Fund · Part V",
    value: "$4,285.52",
    note: "Line 5(c) amount · Section 1291 fund",
  },
];

function FundOverviewScene() {
  return (
    <div className="flex aspect-[16/10] flex-col gap-1.5 bg-muted/30 p-4 text-[10px]">
      <div className="flex items-baseline justify-between px-0.5 pb-0.5">
        <p className="font-mono text-[8px] uppercase tracking-widest text-muted-foreground">
          Tax year
        </p>
        <p className="font-mono text-[9px] font-semibold tabular-nums text-muted-foreground">
          2024
        </p>
      </div>
      {FUND_OVERVIEW_CARDS.map((card) => (
        <div
          key={card.form}
          className="rounded-lg border border-border bg-card px-2.5 py-2 leading-tight"
        >
          <div className="flex items-baseline justify-between gap-2">
            <p className="truncate text-[10px] font-semibold tracking-tight">{card.form}</p>
            <p className="truncate text-[7.5px] text-muted-foreground">{card.sub}</p>
          </div>
          <div className="flex items-baseline justify-between gap-2 pt-1">
            <p className="truncate text-[9px]">{card.label}</p>
            <span className="shrink-0 font-mono text-[10px] font-semibold tabular-nums">
              {card.value}
            </span>
          </div>
          <p className="truncate pt-0.5 text-[7.5px] text-muted-foreground">{card.note}</p>
        </div>
      ))}
    </div>
  );
}

const FUND_FORM_LINES = [
  { line: "15a", label: "Total distributions in 2024", value: "1,381.82 EUR" },
  { line: "15c", label: "Line 15b divided by 3", value: "142.89 EUR" },
  { line: "15d", label: "Line 15c multiplied by 125%", value: "178.62 EUR" },
  { line: "15e(1)", label: "Total excess distribution", value: "1,203.20 EUR" },
  { line: "15f", label: "Gain on disposition of stock", value: "$2,500.00" },
  { line: "16c", label: "Increase in tax for prior PFIC years", value: "$1,215.47" },
  { line: "16f", label: "Interest", value: "$252.82" },
];

function FundFormScene() {
  return (
    <div className="flex aspect-[16/10] flex-col bg-muted/30 p-4 text-[10px]">
      <div className="flex min-h-0 flex-1 flex-col rounded-lg border border-border bg-card px-2.5 py-2">
        <p className="truncate text-[9.5px] font-semibold tracking-tight">
          Part V — Block 1: acquired 2019-03-14, 300 shares at year end
        </p>
        <p className="truncate pb-1 text-[7.5px] text-muted-foreground">
          IRC 1291 · Instructions for Form 8621, lines 15a to 16f
        </p>
        {FUND_FORM_LINES.map((row) => (
          <div
            key={row.line}
            className="flex items-center gap-2 border-t border-border py-[3px] leading-tight"
          >
            <span className="w-9 shrink-0 rounded bg-muted px-1 py-px text-center font-mono text-[7px] font-medium text-muted-foreground">
              {row.line}
            </span>
            <p className="min-w-0 flex-1 truncate text-[8.5px]">{row.label}</p>
            <span className="shrink-0 font-mono text-[8.5px] font-semibold tabular-nums">
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Hoirie — the seven-step dashboard and step 6 (inheritance tax per heir).
   Figures mirror the app's demo file (`-demo 1`), which is invented. The
   scenes show a calculation from the user's own entries, never advice. */

const HOIRIE_STEPS = [
  "Le défunt",
  "Le périmètre",
  "Les héritiers et leurs liens",
  "L'actif et le passif",
  "Les parts et les abattements",
  "Les droits par héritier",
  "Le récapitulatif",
];

function HoirieStepsScene() {
  return (
    <div className="flex aspect-[16/10] flex-col gap-1.5 bg-muted/30 p-4 text-[10px]">
      <div className="rounded-lg border border-border bg-card px-2.5 py-1.5 leading-tight">
        <p className="truncate font-serif text-[10.5px] font-semibold tracking-tight">
          Succession de Jeanne Exemple
        </p>
        <div className="flex items-baseline justify-between gap-2 pt-0.5">
          <p className="truncate text-[7.5px] uppercase tracking-wider text-muted-foreground">
            Délai de dépôt — CGI, art. 641
          </p>
          <p className="shrink-0 text-[8px] font-semibold text-brand">121 jours restants</p>
        </div>
        <p className="font-serif text-[12px] font-semibold">6 avril 2027</p>
      </div>
      <div className="flex min-h-0 flex-1 flex-col rounded-lg border border-border bg-card px-2.5 py-1">
        {HOIRIE_STEPS.map((step, i) => (
          <div
            key={step}
            className="flex items-center gap-2 border-t border-border py-[2px] leading-tight first:border-t-0"
          >
            <span className="flex size-3.5 shrink-0 items-center justify-center rounded-full bg-brand font-serif text-[7px] font-semibold text-brand-foreground">
              {i + 1}
            </span>
            <p className="min-w-0 flex-1 truncate text-[8.5px]">{step}</p>
            <span className="shrink-0 text-[7px] text-muted-foreground">Prêt</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const HOIRIE_BRACKETS = [
  { label: "5 % sur 8 072 €", value: "403,60 €" },
  { label: "10 % sur 4 037 €", value: "403,70 €" },
  { label: "15 % sur 3 823 €", value: "573,45 €" },
  { label: "20 % sur 64 068 €", value: "12 813,60 €" },
];

function HoirieDroitsScene() {
  return (
    <div className="flex aspect-[16/10] flex-col gap-1.5 bg-muted/30 p-4 text-[10px]">
      <div className="flex items-end justify-between rounded-lg border border-border bg-card px-2.5 py-1.5 leading-tight">
        <div>
          <p className="text-[7px] uppercase tracking-wider text-muted-foreground">
            D&apos;après les éléments saisis
          </p>
          <p className="text-[8.5px]">Total des droits calculés</p>
        </div>
        <p className="font-serif text-[15px] font-semibold tabular-nums">26 582 €</p>
      </div>
      <div className="flex min-h-0 flex-1 flex-col rounded-lg border border-border bg-card px-2.5 py-1.5 leading-tight">
        <p className="font-serif text-[10px] font-semibold">Marc Exemple</p>
        <p className="pb-0.5 text-[7px] text-muted-foreground">Enfant</p>
        {[
          { label: "Part reçue", value: "180 000 €" },
          { label: "Abattement appliqué — CGI, art. 779 I", value: "−100 000 €" },
        ].map((row) => (
          <div key={row.label} className="flex justify-between gap-2 border-t border-border py-[2px]">
            <p className="truncate text-[8px]">{row.label}</p>
            <span className="shrink-0 font-mono text-[8px] tabular-nums">{row.value}</span>
          </div>
        ))}
        {HOIRIE_BRACKETS.map((row) => (
          <div key={row.label} className="flex justify-between gap-2 py-[1.5px] pl-2">
            <p className="truncate text-[7.5px] text-muted-foreground">{row.label}</p>
            <span className="shrink-0 font-mono text-[7.5px] tabular-nums">{row.value}</span>
          </div>
        ))}
        <div className="mt-auto flex justify-between gap-2 border-t border-border pt-[3px]">
          <p className="text-[8.5px] font-semibold">Droits calculés</p>
          <span className="font-mono text-[8.5px] font-semibold tabular-nums">14 194 €</span>
        </div>
      </div>
    </div>
  );
}

/* Gift Aid Desk — the Desk and the Claims schedule. Figures mirror the
   app's demo data (`-seedDemoData`), which is invented. Nothing here is
   official or submitted to HMRC. */

function GiftDeskScene() {
  return (
    <div className="flex aspect-[16/10] flex-col gap-1.5 bg-muted/30 p-4 text-[10px]">
      <div className="rounded-lg border border-l-4 border-border border-l-emerald-600 bg-card px-2.5 py-1.5 leading-tight">
        <p className="text-[7.5px] text-muted-foreground">Ready to claim</p>
        <p className="font-mono text-[15px] font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
          £210.00 <span className="font-sans text-[8px] font-normal text-muted-foreground">from HMRC</span>
        </p>
        <p className="text-[7.5px] text-muted-foreground">on £840.00 of gifts (19), at 25p per £1</p>
      </div>
      <div className="rounded-lg border border-l-4 border-border border-l-amber-500 bg-card px-2.5 py-1 leading-tight">
        <p className="text-[8.5px] font-semibold text-amber-700 dark:text-amber-400">Needs attention</p>
        <p className="truncate text-[7.5px] text-muted-foreground">
          4 gifts (£245.00) with no donor or no valid declaration
        </p>
      </div>
      <div className="flex min-h-0 flex-1 flex-col rounded-lg border border-border bg-card px-2.5 py-1 leading-tight">
        <div className="flex items-baseline justify-between">
          <p className="text-[9px] font-semibold">Year to 31/12/2026</p>
          <p className="text-[7px] text-muted-foreground">Claim by 31 Dec 2030</p>
        </div>
        {[
          { label: "Claimed", value: "£0.00" },
          { label: "Ready to claim", value: "£780.00" },
          { label: "Needs attention", value: "£245.00" },
          { label: "Not claimable", value: "£120.00" },
        ].map((row) => (
          <div key={row.label} className="flex justify-between gap-2 py-[1.5px]">
            <p className="truncate text-[8px]">{row.label}</p>
            <span className="shrink-0 font-mono text-[8px] tabular-nums">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const GIFT_CLAIM_ROWS = [
  { label: "HMRC charities reference", value: "XT00000" },
  { label: "Lines", value: "5 / 1000" },
  { label: "Total donations", value: "£840.00" },
  { label: "Earliest donation date (Box 1)", value: "15/06/2022" },
  { label: "Estimated repayment", value: "£210.00" },
];

function GiftClaimScene() {
  return (
    <div className="flex aspect-[16/10] flex-col gap-1.5 bg-muted/30 p-4 text-[10px]">
      <div className="flex min-h-0 flex-1 flex-col rounded-lg border border-border bg-card px-2.5 py-1.5 leading-tight">
        <p className="pb-0.5 text-[7.5px] uppercase tracking-wider text-muted-foreground">Schedule</p>
        {GIFT_CLAIM_ROWS.map((row) => (
          <div key={row.label} className="flex justify-between gap-2 border-t border-border py-[3px]">
            <p className="truncate text-[8.5px]">{row.label}</p>
            <span className="shrink-0 font-mono text-[8.5px] font-semibold tabular-nums">{row.value}</span>
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-border bg-card px-2.5 py-1.5 leading-tight">
        <p className="text-[8.5px] text-brand">Save the HMRC spreadsheet (.ods)</p>
        <p className="pt-0.5 text-[8.5px] text-brand">Save as CSV</p>
      </div>
    </div>
  );
}

const SCENE_TITLES: Record<MockupScene, string> = {
  editor: "PureScribe — interview.m4a",
  models: "PureScribe — Models",
  export: "PureScribe — Export",
  dropzone: "PureScribe",
  console: "Stagebox Remote — Y001 · Tio1608-D2",
  units: "Stagebox Remote — Units",
  logbook: "Pilote — Logbook",
  recency: "Pilote — Totals",
  dueboard: "Serviced — Due",
  upkeep: "Serviced — Assets",
  seaprogress: "SeaTally — Progress",
  sealog: "SeaTally — Passages",
  dayyear: "DayLedger — Year",
  dayjournal: "DayLedger — Journal",
  fundoverview: "Fundshore — Overview",
  fundform: "Fundshore — Europe Equity Fund",
  hoiriesteps: "Hoirie",
  hoiriedroits: "Hoirie — Droits par héritier",
  giftdesk: "Gift Aid Desk — Desk",
  giftclaim: "Gift Aid Desk — Claims",
};

/** A full app window rendering the requested scene. */
export function AppMockup({
  scene,
  animate = false,
  className,
}: {
  scene: MockupScene;
  /** Animate the waveform — reserve for the single hero instance. */
  animate?: boolean;
  className?: string;
}) {
  return (
    <div aria-hidden className={cn("pointer-events-none", className)}>
      <MacWindow title={SCENE_TITLES[scene]}>
        {scene === "editor" && <EditorScene animate={animate} />}
        {scene === "models" && <ModelsScene />}
        {scene === "export" && <ExportScene />}
        {scene === "dropzone" && <DropzoneScene />}
        {scene === "console" && <ConsoleScene animate={animate} />}
        {scene === "units" && <UnitsScene />}
        {scene === "logbook" && <LogbookScene />}
        {scene === "recency" && <RecencyScene />}
        {scene === "dueboard" && <DueboardScene />}
        {scene === "upkeep" && <UpkeepScene />}
        {scene === "seaprogress" && <SeaProgressScene />}
        {scene === "sealog" && <SeaLogScene />}
        {scene === "dayyear" && <DayYearScene />}
        {scene === "dayjournal" && <DayJournalScene />}
        {scene === "fundoverview" && <FundOverviewScene />}
        {scene === "fundform" && <FundFormScene />}
        {scene === "hoiriesteps" && <HoirieStepsScene />}
        {scene === "hoiriedroits" && <HoirieDroitsScene />}
        {scene === "giftdesk" && <GiftDeskScene />}
        {scene === "giftclaim" && <GiftClaimScene />}
      </MacWindow>
    </div>
  );
}
