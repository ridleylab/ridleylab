import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";
import { prisma } from "@/lib/db/prisma";
import { auth } from "@/lib/auth";

const f = createUploadthing();

export const ourFileRouter = {
  imageUploader: f({ image: { maxFileSize: "4MB", maxFileCount: 1 } })
    .middleware(async () => {
      const session = await auth();
      if (!session?.user?.email) {
        throw new UploadThingError("Unauthorized");
      }
      return { userEmail: session.user.email, folder: "blog" as const };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("Upload complete:", file.name, "by", metadata.userEmail);

      try {
        await prisma.media.create({
          data: {
            filename: file.name,
            url: file.url,
            mimeType: file.type || "image/jpeg",
            size: file.size,
            folder: metadata.folder,
          },
        });
      } catch (err) {
        console.error("Failed to save media to database:", err);
      }

      return {
        uploadedBy: metadata.userEmail,
        fileUrl: file.url,
        folder: metadata.folder,
      };
    }),

  portfolioUploader: f({ image: { maxFileSize: "4MB", maxFileCount: 1 } })
    .middleware(async () => {
      const session = await auth();
      if (!session?.user?.email) {
        throw new UploadThingError("Unauthorized");
      }
      return { userEmail: session.user.email, folder: "portfolio" as const };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log(
        "Portfolio media upload complete:",
        file.name,
        "by",
        metadata.userEmail
      );

      try {
        await prisma.media.create({
          data: {
            filename: file.name,
            url: file.url,
            mimeType: file.type || "image/jpeg",
            size: file.size,
            folder: metadata.folder,
          },
        });
      } catch (err) {
        console.error("Failed to save portfolio media to database:", err);
      }

      return {
        uploadedBy: metadata.userEmail,
        fileUrl: file.url,
        folder: metadata.folder,
      };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
