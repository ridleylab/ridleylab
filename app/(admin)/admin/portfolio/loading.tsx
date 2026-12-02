import { Skeleton } from "@/components/ui/skeleton";

export default function AdminPortfolioLoading() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Memuat daftar portofolio"
      className="space-y-6"
    >
      <span className="sr-only">Memuat...</span>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <Skeleton className="h-8 w-56" />
          <Skeleton className="h-4 w-80 max-w-full" />
        </div>
        <Skeleton className="h-10 w-44" />
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <Skeleton className="h-11 w-96 max-w-full rounded-xl" />
        <div className="flex gap-3">
          <Skeleton className="h-10 w-64 rounded-xl" />
          <Skeleton className="h-10 w-40 rounded-xl" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 overflow-hidden"
          >
            <Skeleton className="w-full aspect-video rounded-none" />
            <div className="p-5 space-y-3">
              <Skeleton className="h-3 w-28" />
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
