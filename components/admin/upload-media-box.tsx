"use client";

import "@uploadthing/react/styles.css";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { UploadDropzone } from "@/utils/uploadthing";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

type UploadFolderTarget = "blog" | "portfolio";

export default function UploadMediaBox() {
  const router = useRouter();
  const { toast } = useToast();
  const [targetFolder, setTargetFolder] = useState<UploadFolderTarget>("blog");

  const endpoint =
    targetFolder === "portfolio" ? "portfolioUploader" : "imageUploader";

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 p-6 h-fit">
      <h2 className="font-semibold text-base text-zinc-950 dark:text-zinc-50 mb-1">
        Upload File Baru
      </h2>
      <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-4">
        Maksimal 4MB per gambar. Disimpan ke folder{" "}
        <span className="font-semibold text-zinc-800 dark:text-zinc-200">
          {targetFolder === "portfolio" ? "Portfolio" : "Blog"}
        </span>
        .
      </p>

      <div
        role="group"
        aria-label="Pilih folder tujuan upload"
        className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 mb-4"
      >
        <button
          type="button"
          onClick={() => setTargetFolder("blog")}
          className={cn(
            "py-1.5 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer",
            targetFolder === "blog"
              ? "bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950"
              : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"
          )}
        >
          Folder Blog
        </button>
        <button
          type="button"
          onClick={() => setTargetFolder("portfolio")}
          className={cn(
            "py-1.5 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer",
            targetFolder === "portfolio"
              ? "bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950"
              : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"
          )}
        >
          Folder Portfolio
        </button>
      </div>

      <UploadDropzone
        endpoint={endpoint}
        onClientUploadComplete={(uploaded) => {
          toast({
            title: `${uploaded.length} file di-upload ke folder ${
              targetFolder === "portfolio" ? "Portfolio" : "Blog"
            }`,
            variant: "success",
          });
          router.refresh();
        }}
        onUploadError={(error: Error) => {
          toast({
            title: "Gagal meng-upload file",
            description: error.message,
            variant: "error",
          });
        }}
        appearance={{
          button:
            "bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950 font-semibold text-xs rounded-xl px-5 py-2.5 cursor-pointer hover:opacity-90 transition-opacity",
          container:
            "border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-xl p-6 bg-zinc-50 dark:bg-zinc-950 hover:border-zinc-950 dark:hover:border-zinc-400 transition-colors cursor-pointer",
          label:
            "text-zinc-900 dark:text-zinc-100 hover:underline text-sm font-medium",
          allowedContent: "text-zinc-400 text-xs mt-2",
        }}
      />
    </div>
  );
}
