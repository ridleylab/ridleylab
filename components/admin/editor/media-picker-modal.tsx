"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { Copy, ImagePlus, Loader2, Search, UploadCloud } from "lucide-react";
import { cn } from "@/lib/utils";
import { uploadFiles } from "@/utils/uploadthing";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";

export interface MediaAssetItem {
  id: string;
  filename: string;
  url: string;
  folder?: string;
}

type PickerFolder = "all" | "blog" | "portfolio";

interface MediaPickerModalProps {
  open: boolean;
  onClose: () => void;
  media: MediaAssetItem[];
  selectLabel?: string;
  defaultFolder?: PickerFolder;
  uploadEndpoint?: "imageUploader" | "portfolioUploader";
  onSelectCover?: (url: string) => void;
  onInsertToEditor?: (url: string, alt: string) => void;
  onMediaUploaded?: (item: MediaAssetItem) => void;
}

const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

export default function MediaPickerModal({
  open,
  onClose,
  media,
  selectLabel = "Cover",
  defaultFolder = "all",
  uploadEndpoint = "imageUploader",
  onSelectCover,
  onInsertToEditor,
  onMediaUploaded,
}: MediaPickerModalProps) {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeFolder, setActiveFolder] = useState<PickerFolder>(defaultFolder);
  const [isUploading, setIsUploading] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return media.filter((item) => {
      const folder = item.folder || "blog";
      const matchFolder =
        activeFolder === "all" ||
        (activeFolder === "portfolio"
          ? folder === "portfolio"
          : folder !== "portfolio");
      const matchQuery = !q || item.filename.toLowerCase().includes(q);
      return matchFolder && matchQuery;
    });
  }, [media, query, activeFolder]);

  const handleCopyUrl = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      toast({
        title: "URL gambar disalin",
        variant: "success",
      });
    } catch {
      toast({
        title: "Gagal menyalin URL",
        variant: "error",
      });
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_UPLOAD_BYTES) {
      toast({
        title: "Ukuran file terlalu besar",
        description: "Maksimal ukuran gambar adalah 4MB.",
        variant: "error",
      });
      e.target.value = "";
      return;
    }

    const targetEndpoint =
      activeFolder === "portfolio"
        ? "portfolioUploader"
        : activeFolder === "blog"
          ? "imageUploader"
          : uploadEndpoint;
    const resolvedFolder =
      targetEndpoint === "portfolioUploader" ? "portfolio" : "blog";

    setIsUploading(true);
    try {
      const res = await uploadFiles(targetEndpoint, {
        files: [file],
      });

      if (res && res.length > 0 && res[0].url) {
        const uploaded = res[0];
        const newItem: MediaAssetItem = {
          id: uploaded.key || String(Date.now()),
          filename: uploaded.name || file.name,
          url: uploaded.url,
          folder: resolvedFolder,
        };
        onMediaUploaded?.(newItem);
        setQuery("");
        toast({
          title: `Gambar berhasil di-upload ke folder ${
            resolvedFolder === "portfolio" ? "Portfolio" : "Blog"
          }`,
          variant: "success",
        });
      } else {
        toast({
          title: "Gagal meng-upload gambar",
          description: "Respons UploadThing kosong.",
          variant: "error",
        });
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Terjadi kesalahan saat upload.";
      toast({
        title: "Upload gambar gagal",
        description: message,
        variant: "error",
      });
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Pilih Aset Media"
      description="Upload gambar baru langsung atau pilih aset yang sudah tersedia untuk cover, OG image, dan konten."
      size="lg"
    >
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
          <div className="relative flex-1">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama file media..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm text-zinc-950 dark:text-zinc-50 placeholder-zinc-400 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
            />
          </div>

          <div
            role="group"
            aria-label="Filter folder media"
            className="inline-flex items-center gap-1 p-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 shrink-0 w-fit"
          >
            {(
              [
                { key: "all", label: "Semua" },
                { key: "blog", label: "Blog" },
                { key: "portfolio", label: "Portfolio" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveFolder(tab.key)}
                className={cn(
                  "px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap",
                  activeFolder === tab.key
                    ? "bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />

          <button
            type="button"
            disabled={isUploading}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950 text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50 shrink-0 whitespace-nowrap"
          >
            {isUploading ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <UploadCloud size={14} />
            )}
            <span>{isUploading ? "Mengupload..." : "Upload Gambar"}</span>
          </button>
        </div>

        <div className="max-h-[420px] overflow-y-auto pr-1">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-video w-full bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
                    <Image
                      src={item.url}
                      alt={item.filename}
                      fill
                      unoptimized
                      className="object-cover"
                      sizes="220px"
                    />
                  </div>
                  <div className="p-2.5 flex-1 flex flex-col justify-between gap-2">
                    <p
                      className="text-[11px] font-medium text-zinc-800 dark:text-zinc-200 truncate"
                      title={item.filename}
                    >
                      {item.filename}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {onSelectCover && (
                        <button
                          type="button"
                          onClick={() => {
                            onSelectCover(item.url);
                            toast({
                              title: `${selectLabel} image diperbarui`,
                              variant: "success",
                            });
                            onClose();
                          }}
                          className="flex-1 px-2 py-1 rounded-lg bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950 text-[10px] font-semibold cursor-pointer"
                        >
                          {selectLabel}
                        </button>
                      )}
                      {onInsertToEditor && (
                        <button
                          type="button"
                          onClick={() => {
                            onInsertToEditor(item.url, item.filename);
                            toast({
                              title: "Gambar disisipkan ke editor",
                              variant: "success",
                            });
                            onClose();
                          }}
                          title="Sisipkan ke dalam artikel"
                          className="inline-flex items-center justify-center gap-1 px-2 py-1 rounded-lg border border-zinc-300 dark:border-zinc-700 text-[10px] font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                        >
                          <ImagePlus size={11} />
                          <span>Sisip</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleCopyUrl(item.url)}
                        aria-label={`Salin URL ${item.filename}`}
                        title="Salin URL"
                        className="p-1 rounded-lg border border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                      >
                        <Copy size={11} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-sm text-zinc-500 dark:text-zinc-400 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl px-4">
              Belum ada media yang cocok. Klik tombol{" "}
              <strong className="text-zinc-900 dark:text-zinc-100">
                Upload Gambar
              </strong>{" "}
              di atas untuk mengunggah aset baru.
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
