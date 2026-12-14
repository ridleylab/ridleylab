"use client";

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
