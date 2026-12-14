"use client";

import Image from "next/image";
import { useState } from "react";
import { ExternalLink, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { cn } from "@/lib/utils";

/**
 * Extract the 11-char YouTube video ID from youtu.be, watch?v=, or embed URLs.
 */
export function extractYouTubeId(url?: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.replace(/^\//, "").split("/")[0] || null;
    }
    const vParam = parsed.searchParams.get("v");
    if (vParam) return vParam;
    const parts = parsed.pathname.split("/").filter(Boolean);
    const embedIdx = parts.indexOf("embed");
    if (embedIdx >= 0 && parts[embedIdx + 1]) return parts[embedIdx + 1];
    return null;
  } catch {
    return null;
  }
}

interface YouTubeVideoModalProps {
  open: boolean;
  onClose: () => void;
  youtubeUrl: string;
  title: string;
  description?: string;
}

/**
 * Monochrome Click-to-Play YouTube modal (zero iframe mounted until opened).
 */
export function YouTubeVideoModal({
  open,
  onClose,
  youtubeUrl,
  title,
  description,
}: YouTubeVideoModalProps) {
  const videoId = extractYouTubeId(youtubeUrl);
  if (!videoId) return null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      description={description}
      size="lg"
      className="max-w-4xl"
      footer={
        <div className="flex items-center justify-between gap-3 w-full">
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            Pemutar ringan · tanpa beban saat halaman pertama dimuat
          </span>
          <a
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100 hover:underline shrink-0"
          >
            <span>Buka di YouTube</span>
            <ExternalLink size={13} />
          </a>
        </div>
      }
    >
      <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black border border-zinc-800">
        {open && (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        )}
      </div>
    </Modal>
  );
}

interface VideoDemoButtonProps {
  youtubeUrl: string;
  buttonLabel: string;
  modalTitle: string;
  modalDescription?: string;
  variant?: "primary" | "outline" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Monochrome button that opens a lazy YouTube video demo modal on click.
 */
export function VideoDemoButton({
  youtubeUrl,
  buttonLabel,
  modalTitle,
  modalDescription,
  variant = "outline",
  size = "sm",
  className,
}: VideoDemoButtonProps) {
  const [open, setOpen] = useState(false);
  const videoId = extractYouTubeId(youtubeUrl);
  if (!videoId) return null;

  return (
    <>
      <Button
        type="button"
        variant={variant}
        size={size}
        onClick={() => setOpen(true)}
        className={cn("whitespace-nowrap cursor-pointer", className)}
      >
        <Play size={14} className="shrink-0" />
        <span>{buttonLabel}</span>
      </Button>
      <YouTubeVideoModal
        open={open}
        onClose={() => setOpen(false)}
        youtubeUrl={youtubeUrl}
        title={modalTitle}
        description={modalDescription}
      />
    </>
  );
}

interface VideoPreviewCardProps {
  youtubeUrl: string;
  badge: string;
  title: string;
  description: string;
  compact?: boolean;
  className?: string;
}

/**
 * Click-to-Play monochrome video showcase card with lazy 16:9 YouTube thumbnail.
 */
export function VideoPreviewCard({
  youtubeUrl,
  badge,
  title,
  description,
  compact = false,
  className,
}: VideoPreviewCardProps) {
  const [open, setOpen] = useState(false);
  const videoId = extractYouTubeId(youtubeUrl);
  if (!videoId) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Tonton video: ${title}`}
        className={cn(
          "group w-full min-w-0 text-left rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden transition-all duration-200 hover:border-zinc-400 dark:hover:border-zinc-600 hover:shadow-lg cursor-pointer",
          className
        )}
      >
        <div className="relative aspect-video w-full bg-zinc-950 overflow-hidden">
          <Image
            src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
            alt={title}
            fill
            unoptimized
            sizes={
              compact
                ? "(max-width: 768px) 100vw, 440px"
                : "(max-width: 768px) 100vw, 768px"
            }
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02] opacity-90 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/15" />

          <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
            <span className="inline-flex items-center rounded-full border border-white/25 bg-black/75 px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-zinc-100 backdrop-blur-xs">
              {badge}
            </span>
          </div>

          <div className="absolute inset-0 grid place-items-center">
            <span className="inline-flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-white text-zinc-950 shadow-xl transition-transform duration-200 group-hover:scale-105">
              <Play size={22} className="ml-0.5 fill-zinc-950" />
            </span>
          </div>
        </div>

        <div className={cn("p-5", !compact && "sm:p-6")}>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3
                className={cn(
                  "font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 group-hover:underline decoration-zinc-400 underline-offset-4",
                  compact ? "text-base sm:text-lg" : "text-lg sm:text-xl"
                )}
              >
                {title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed">
                {description}
              </p>
            </div>
            <span className="hidden sm:inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
              <Play size={12} />
              <span>Tonton</span>
            </span>
          </div>
        </div>
      </button>

      <YouTubeVideoModal
        open={open}
        onClose={() => setOpen(false)}
        youtubeUrl={youtubeUrl}
        title={title}
        description={description}
      />
    </>
  );
}
