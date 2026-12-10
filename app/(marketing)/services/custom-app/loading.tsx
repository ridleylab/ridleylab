import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Skeleton } from "@/components/ui/skeleton";

export default function CustomAppLoading() {
  return (
    <Section
      variant="default"
      spacing="none"
      className="pt-8 pb-20 md:pt-12 md:pb-24"
    >
      <Container size="xl">
        <div
          role="status"
          aria-busy="true"
          aria-label="Memuat halaman Custom Web & Mobile App"
        >
          <span className="sr-only">Memuat...</span>

          <Skeleton className="h-4 w-56 mb-8" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16">
            <div className="min-w-0 lg:col-span-7 space-y-5">
              <Skeleton className="h-10 sm:h-12 w-full" />
              <Skeleton className="h-10 sm:h-12 w-4/5" />
              <Skeleton className="h-4 w-full max-w-xl" />
              <Skeleton className="h-4 w-5/6 max-w-lg" />
              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <Skeleton className="h-12 w-full sm:w-56" />
                <Skeleton className="h-12 w-full sm:w-52" />
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <Skeleton className="w-full h-80 sm:h-96 rounded-3xl" />
            </div>
          </div>

          <Skeleton className="w-full h-96 rounded-3xl" />
        </div>
      </Container>
    </Section>
  );
}
