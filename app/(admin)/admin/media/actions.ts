"use server";

import { prisma } from "@/lib/db/prisma";
import { revalidatePath } from "next/cache";
import { UTApi } from "uploadthing/server";
import { requireAdminSession } from "@/lib/auth/require-admin";

export type MediaFolder = "blog" | "portfolio" | "general";

const VALID_MEDIA_FOLDERS: ReadonlySet<string> = new Set<MediaFolder>([
  "blog",
  "portfolio",
  "general",
]);

export async function deleteMediaAction(id: string, url: string) {
  try {
    await requireAdminSession();

    // Delete from UploadThing if it's an UploadThing URL
    if (url.includes("utfs.io/f/")) {
      const fileKey = url.split("/f/")[1];
      const utapi = new UTApi();
      await utapi.deleteFiles(fileKey);
    } else if (url.includes("utfs.io/a/")) {
      const fileKey = url.split("/").pop();
      if (fileKey) {
        const utapi = new UTApi();
        await utapi.deleteFiles(fileKey);
      }
    }

    // Delete from database
    await prisma.media.delete({ where: { id } });

    revalidatePath("/admin/media");
    revalidatePath("/admin/portfolio");
    revalidatePath("/admin/portfolio/pelatihan-ai");
    revalidatePath("/admin/portfolio/offline-mentoring");
    revalidatePath("/admin/portfolio/online-mentoring");
    revalidatePath("/admin/portfolio/website-seo");
    revalidatePath("/admin/portfolio/custom-app");
    revalidatePath("/admin/posts/new");
    return { success: true };
  } catch (error: unknown) {
    console.error("Delete media error:", error);
    const message =
      error instanceof Error ? error.message : "Gagal menghapus media.";
    return { success: false, error: message };
  }
}

export async function updateMediaFolderAction(
  id: string,
  folder: MediaFolder
) {
  try {
    await requireAdminSession();

    if (!VALID_MEDIA_FOLDERS.has(folder)) {
      return { success: false, error: "Folder media tidak valid." };
    }

    await prisma.media.update({
      where: { id },
      data: { folder },
    });

    revalidatePath("/admin/media");
    revalidatePath("/admin/portfolio");
    revalidatePath("/admin/portfolio/pelatihan-ai");
    revalidatePath("/admin/portfolio/offline-mentoring");
    revalidatePath("/admin/portfolio/online-mentoring");
    revalidatePath("/admin/portfolio/website-seo");
    revalidatePath("/admin/portfolio/custom-app");
    revalidatePath("/admin/posts/new");
    return { success: true };
  } catch (error: unknown) {
    console.error("Update media folder error:", error);
    const message =
      error instanceof Error
        ? error.message
        : "Gagal memindahkan folder media.";
    return { success: false, error: message };
  }
}

