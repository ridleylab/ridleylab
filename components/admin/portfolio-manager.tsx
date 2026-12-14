"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  Edit3,
  EyeOff,
  Globe,
  Image as ImageIcon,
  Loader2,
  MapPin,
  Plus,
  Search,
  Trash2,
  UploadCloud,
} from "lucide-react";
import {
  deletePortfolioAction,
  savePortfolioAction,
  togglePortfolioPublishAction,
} from "@/app/(admin)/admin/portfolio/actions";
import type { AdminPortfolioRecord, PortfolioKind } from "@/lib/portfolio";
import {
  isOfflineMentoringProgram,
  isOnlineMentoringProgram,
  PORTFOLIO_INDUSTRY_OPTIONS,
  type AppPortfolioGalleryItem,
} from "@/config/portfolio";
import MediaPickerModal, {
  type MediaAssetItem,
} from "@/components/admin/editor/media-picker-modal";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import { uploadFiles } from "@/utils/uploadthing";

interface PortfolioManagerProps {
  mode: PortfolioKind;
  mentoringSubtype?: "offline" | "online";
  initialItems: AdminPortfolioRecord[];
  initialMedia: MediaAssetItem[];
}

interface PortfolioFormState {
  id?: string;
  type: PortfolioKind;
  name: string;
  slug: string;
  categorySelect: string;
  customCategory: string;
  businessType: string;
  location: string;
  programSelect: string;
  customProgram: string;
  period: string;
  image: string;
  imageAlt: string;
  resultMetric: string;
  details: string;
  highlightsText: string;
  domain: string;
  websiteUrl: string;
  videoUrl: string;
  badgeLabel: string;
  galleryText: string;
  sortOrder: number;
  published: boolean;
}

const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
const CUSTOM_INDUSTRY_VALUE = "__custom__";
const CUSTOM_PROGRAM_VALUE = "__custom__";
const MENTORING_PROGRAM_OPTIONS = [
  "Offline Mentoring 8x Pertemuan",
  "Online Mentoring 8x Google Meet",
  "In-House Workshop / Corporate Training",
  "Online Course AI Social Media",
] as const;
const OFFLINE_MENTORING_PROGRAM_OPTIONS = [
  "Offline Mentoring 8x Pertemuan",
  "In-House Workshop / Corporate Training",
] as const;
const ONLINE_MENTORING_PROGRAM_OPTIONS = [
  "Online Mentoring 8x Google Meet",
  "Online Course AI Social Media",
] as const;
const APP_BADGE_OPTIONS = [
  "Agentic AI",
  "Non-AI System",
  "Custom ERP",
  "Web & Mobile App",
] as const;

function serializeGalleryText(gallery: AppPortfolioGalleryItem[]): string {
  return gallery
    .map((item) =>
      [item.module || "", item.title || "", item.src || "", item.caption || ""]
        .join(" | ")
        .trim()
    )
    .filter((line) => line.length > 0)
    .join("\n");
}

function parseGalleryText(text: string): AppPortfolioGalleryItem[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((line) => {
      const parts = line.split("|").map((p) => p.trim());
      if (parts.length >= 3) {
        const [mod, title, src, ...rest] = parts;
        const caption = rest.join(" | ").trim();
        return {
          src,
          title: title || "Screenshot Layar",
          ...(mod ? { module: mod } : {}),
          ...(caption ? { caption } : {}),
        };
      }
      if (parts.length === 2) {
        return { src: parts[1], title: parts[0] || "Screenshot Layar" };
      }
      return { src: parts[0], title: "Screenshot Layar" };
    })
    .filter((item) => item.src.length > 0);
}

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getProgramOptions(mentoringSubtype?: "offline" | "online"): readonly string[] {
  if (mentoringSubtype === "online") return ONLINE_MENTORING_PROGRAM_OPTIONS;
  if (mentoringSubtype === "offline") return OFFLINE_MENTORING_PROGRAM_OPTIONS;
  return MENTORING_PROGRAM_OPTIONS;
}

function createEmptyForm(
  type: PortfolioKind,
  nextSortOrder: number,
  mentoringSubtype?: "offline" | "online"
): PortfolioFormState {
  const defaultMentoringProgram =
    mentoringSubtype === "online"
      ? "Online Mentoring 8x Google Meet"
      : "Offline Mentoring 8x Pertemuan";

  return {
    type,
    name: "",
    slug: "",
    categorySelect: "",
    customCategory: "",
    businessType: "",
    location: "Indonesia",
    programSelect:
      type === "mentoring"
        ? defaultMentoringProgram
        : type === "app"
          ? "Custom Web & Mobile App"
          : "Website SEO, GEO & AI-CMS",
    customProgram: "",
    period: type === "mentoring" ? "" : "Live Production",
    image: "",
    imageAlt: "",
    resultMetric: "",
    details: "",
    highlightsText: "",
    domain: "",
    websiteUrl: "",
    videoUrl: "",
    badgeLabel: type === "app" ? "Agentic AI" : "",
    galleryText: "",
    sortOrder: nextSortOrder,
    published: true,
  };
}

function formFromRecord(
  record: AdminPortfolioRecord,
  mentoringSubtype?: "offline" | "online"
): PortfolioFormState {
  const isPreset = PORTFOLIO_INDUSTRY_OPTIONS.includes(record.category);
  const programOptions = getProgramOptions(mentoringSubtype);
  const isPresetProgram = programOptions.includes(record.program);
  return {
    id: record.id,
    type: record.type,
    name: record.name,
    slug: record.slug,
    categorySelect: isPreset ? record.category : CUSTOM_INDUSTRY_VALUE,
    customCategory: isPreset ? "" : record.category,
    businessType: record.businessType,
    location: record.location,
    programSelect:
      record.type === "mentoring"
        ? isPresetProgram
          ? record.program
          : CUSTOM_PROGRAM_VALUE
        : record.program,
    customProgram:
      record.type === "mentoring" && !isPresetProgram ? record.program : "",
    period: record.period,
    image: record.image,
    imageAlt: record.imageAlt,
    resultMetric: record.resultMetric,
    details: record.details,
    highlightsText: record.highlights.join("\n"),
    domain: record.domain,
    websiteUrl: record.websiteUrl,
    videoUrl: record.videoUrl,
    badgeLabel: record.badgeLabel || (record.type === "app" ? "Agentic AI" : ""),
    galleryText: serializeGalleryText(record.gallery),
    sortOrder: record.sortOrder,
    published: record.published,
  };
}

export default function PortfolioManager({
  mode,
  mentoringSubtype,
  initialItems,
  initialMedia,
}: PortfolioManagerProps) {
  const router = useRouter();
  const { toast } = useToast();
  const directFileInputRef = useRef<HTMLInputElement>(null);

  const [search, setSearch] = useState("");
  const [mediaList, setMediaList] = useState<MediaAssetItem[]>(initialMedia);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formState, setFormState] = useState<PortfolioFormState>(() =>
    createEmptyForm(mode, 0, mentoringSubtype)
  );
  const [isSlugManual, setIsSlugManual] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] =
    useState<AdminPortfolioRecord | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const modeItems = useMemo(
    () =>
      initialItems.filter((item) => {
        if (item.type !== mode) return false;
        if (mode !== "mentoring" || !mentoringSubtype) return true;
        return mentoringSubtype === "online"
          ? isOnlineMentoringProgram(item.program)
          : isOfflineMentoringProgram(item.program);
      }),
    [initialItems, mode, mentoringSubtype]
  );

  const programOptions = useMemo(
    () => getProgramOptions(mentoringSubtype),
    [mentoringSubtype]
  );

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return modeItems.filter((item) => {
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.program.toLowerCase().includes(q) ||
        item.domain.toLowerCase().includes(q) ||
        item.resultMetric.toLowerCase().includes(q)
      );
    });
  }, [modeItems, search]);

  const openCreateModal = () => {
    setFormState(createEmptyForm(mode, modeItems.length, mentoringSubtype));
    setIsSlugManual(false);
    setIsFormOpen(true);
  };

  const openEditModal = (record: AdminPortfolioRecord) => {
    setFormState(formFromRecord(record, mentoringSubtype));
    setIsSlugManual(true);
    setIsFormOpen(true);
  };

  const handleDirectUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_UPLOAD_BYTES) {
      toast({
        title: "Ukuran gambar terlalu besar",
        description: "Maksimal ukuran file adalah 4MB.",
        variant: "error",
      });
      e.target.value = "";
      return;
    }

    setIsUploadingImage(true);
    try {
      const res = await uploadFiles("portfolioUploader", { files: [file] });
      if (res && res.length > 0 && res[0].url) {
        const uploaded = res[0];
        const newMedia: MediaAssetItem = {
          id: uploaded.key || String(Date.now()),
          filename: uploaded.name || file.name,
          url: uploaded.url,
          folder: "portfolio",
        };
        setMediaList((prev) => [newMedia, ...prev]);
        setFormState((prev) => ({
          ...prev,
          image: uploaded.url,
          imageAlt:
            prev.imageAlt ||
            (prev.name
              ? `Dokumentasi ${prev.name} - RidleyLab`
              : file.name.replace(/\.[^/.]+$/, "")),
        }));
        toast({
          title: "Gambar di-upload ke folder Portfolio",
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
      toast({
        title: "Upload gambar gagal",
        description:
          error instanceof Error ? error.message : "Terjadi kesalahan upload.",
        variant: "error",
      });
    } finally {
      setIsUploadingImage(false);
      e.target.value = "";
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const resolvedCategory =
      formState.categorySelect === CUSTOM_INDUSTRY_VALUE
        ? formState.customCategory.trim()
        : formState.categorySelect.trim();

    if (resolvedCategory.length < 2) {
      toast({
        title: "Industri / Niche wajib diisi",
        description:
          formState.categorySelect === CUSTOM_INDUSTRY_VALUE
            ? "Tuliskan nama industri / niche bisnis terlebih dahulu."
            : "Pilih salah satu industri / niche dari daftar.",
        variant: "error",
      });
      return;
    }

    const highlights = formState.highlightsText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    const resolvedProgram =
      formState.type === "mentoring"
        ? formState.programSelect === CUSTOM_PROGRAM_VALUE
          ? formState.customProgram.trim()
          : formState.programSelect.trim()
        : formState.programSelect.trim();

    if (formState.type === "mentoring" && !resolvedProgram) {
      toast({
        title: "Program pendampingan wajib diisi",
        description:
          formState.programSelect === CUSTOM_PROGRAM_VALUE
            ? "Tuliskan nama program pendampingan terlebih dahulu."
            : "Pilih salah satu program pendampingan dari daftar.",
        variant: "error",
      });
      return;
    }

    setIsSaving(true);
    const res = await savePortfolioAction({
      id: formState.id,
      type: formState.type,
      name: formState.name,
      slug: formState.slug || toSlug(formState.name),
      category: resolvedCategory,
      businessType: formState.businessType,
      location: formState.location,
      program: resolvedProgram,
      period: formState.period,
      image: formState.image,
      imageAlt: formState.imageAlt,
      resultMetric: formState.resultMetric,
      details: formState.details,
      highlights,
      domain: formState.domain,
      websiteUrl: formState.websiteUrl,
      videoUrl: formState.videoUrl,
      badgeLabel: formState.badgeLabel,
      ...(formState.type === "app"
        ? { gallery: parseGalleryText(formState.galleryText) }
        : {}),
      sortOrder: Number.isFinite(formState.sortOrder)
        ? Math.max(0, Math.round(formState.sortOrder))
        : 0,
      published: formState.published,
    });
    setIsSaving(false);

    if (res.success) {
      toast({
        title: formState.id
          ? "Portofolio diperbarui"
          : "Portofolio baru ditambahkan",
        description: formState.name,
        variant: "success",
      });
      setIsFormOpen(false);
      router.refresh();
    } else {
      toast({
        title: "Gagal menyimpan portofolio",
        description: res.error,
        variant: "error",
      });
    }
  };

  const handleTogglePublish = async (record: AdminPortfolioRecord) => {
    setTogglingId(record.id);
    const res = await togglePortfolioPublishAction(
      record.id,
      !record.published
    );
    setTogglingId(null);

    if (res.success) {
      toast({
        title: !record.published
          ? "Portofolio dipublikasikan"
          : "Portofolio dijadikan draft",
        description: record.name,
        variant: "success",
      });
      router.refresh();
    } else {
      toast({
        title: "Gagal memperbarui status",
        description: res.error,
        variant: "error",
      });
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    const res = await deletePortfolioAction(deleteTarget.id);
    setIsDeleting(false);

    if (res.success) {
      toast({
        title: "Portofolio dihapus",
        description: deleteTarget.name,
        variant: "success",
      });
      setDeleteTarget(null);
      router.refresh();
    } else {
      toast({
        title: "Gagal menghapus portofolio",
        description: res.error,
        variant: "error",
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 sm:max-w-sm">
          <Search
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              mode === "mentoring"
                ? "Cari klien, kategori, kota..."
                : mode === "app"
                  ? "Cari aplikasi, klien, industri..."
                  : "Cari klien, domain, industri..."
            }
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm text-zinc-950 dark:text-zinc-50 placeholder-zinc-400 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
          />
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={openCreateModal}
          className="whitespace-nowrap shrink-0"
        >
          <Plus size={16} />
          <span>Tambah Portofolio</span>
        </Button>
      </div>

      {/* Portfolio Cards Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 overflow-hidden flex flex-col"
            >
              {/* Visual Preview */}
              {item.image ? (
                <div className="relative w-full aspect-video bg-zinc-100 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
                  <Image
                    src={item.image}
                    alt={item.imageAlt || item.name}
                    fill
                    unoptimized
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-zinc-950/75 text-white text-[11px] font-medium backdrop-blur-xs">
                    Urutan #{item.sortOrder + 1}
                  </span>
                </div>
              ) : (
                <div className="relative w-full aspect-video bg-zinc-50 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-zinc-200/80 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-[11px] font-medium">
                      Urutan #{item.sortOrder + 1}
                    </span>
                    {item.domain && (
                      <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 truncate">
                        {item.domain}
                      </span>
                    )}
                  </div>
                  <div className="my-auto text-center space-y-1">
                    <Globe
                      size={24}
                      className="mx-auto text-zinc-400 dark:text-zinc-500"
                    />
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Preview browser otomatis
                    </p>
                  </div>
                </div>
              )}

              {/* Body */}
              <div className="p-5 flex-1 flex flex-col gap-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 truncate">
                      {item.category}
                    </p>
                    <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50 mt-0.5 truncate">
                      {item.name}
                    </h3>
                  </div>

                  <button
                    type="button"
                    disabled={togglingId === item.id}
                    onClick={() => handleTogglePublish(item)}
                    title={
                      item.published
                        ? "Klik untuk sembunyikan ke Draft"
                        : "Klik untuk publikasikan"
                    }
                    className={cn(
                      "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0 cursor-pointer transition-opacity disabled:opacity-50",
                      item.published
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-900"
                        : "bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-900"
                    )}
                  >
                    {item.published ? (
                      <CheckCircle2 size={11} />
                    ) : (
                      <EyeOff size={11} />
                    )}
                    <span>{item.published ? "Published" : "Draft"}</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={12} />
                    <span>{item.location}</span>
                  </span>
                  {item.type === "mentoring" && item.period && (
                    <>
                      <span>·</span>
                      <span>{item.period}</span>
                    </>
                  )}
                  {item.type === "website" && item.domain && (
                    <>
                      <span>·</span>
                      <span className="font-mono text-zinc-700 dark:text-zinc-300">
                        {item.domain}
                      </span>
                    </>
                  )}
                  {item.type === "app" && (
                    <>
                      {item.badgeLabel && (
                        <>
                          <span>·</span>
                          <span className="font-mono text-zinc-700 dark:text-zinc-300">
                            {item.badgeLabel}
                          </span>
                        </>
                      )}
                      {item.gallery.length > 0 && (
                        <>
                          <span>·</span>
                          <span>{item.gallery.length} layar</span>
                        </>
                      )}
                    </>
                  )}
                </div>

                {(item.type === "mentoring" || item.type === "app") &&
                  item.resultMetric && (
                    <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3 py-2">
                      {item.resultMetric}
                    </p>
                  )}

                <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed flex-1">
                  {item.details}
                </p>

                <div className="pt-3 mt-auto border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-zinc-400 truncate">
                    /{item.slug}
                  </span>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => openEditModal(item)}
                    >
                      <Edit3 size={13} />
                      <span>Edit</span>
                    </Button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(item)}
                      aria-label={`Hapus ${item.name}`}
                      className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-red-600 hover:border-red-200 hover:bg-red-50 dark:hover:bg-red-950/40 dark:hover:text-red-400 transition-colors cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-14 text-center">
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            {search.trim()
              ? "Tidak ada portofolio yang cocok dengan pencarian."
              : "Belum ada item portofolio."}
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 mb-4">
            Klik tombol tambah untuk memasukkan portofolio terbaru.
          </p>
          <Button variant="primary" size="sm" onClick={openCreateModal}>
            <Plus size={14} />
            <span>Tambah Portofolio</span>
          </Button>
        </div>
      )}

      {/* Create / Edit Modal */}
      <Modal
        open={isFormOpen}
        onClose={() => !isSaving && setIsFormOpen(false)}
        title={
          formState.id
            ? `Edit: ${formState.name}`
            : mode === "mentoring"
              ? "Tambah Portofolio Pelatihan AI"
              : mode === "app"
                ? "Tambah Portofolio Web & Mobile App"
                : "Tambah Portofolio Website SEO & GEO"
        }
        description="Perubahan langsung tersimpan ke Neon DB dan diperbarui di halaman /portfolio serta layanan terkait."
        size="lg"
        footer={
          <>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isSaving}
              onClick={() => setIsFormOpen(false)}
            >
              Batal
            </Button>
            <Button
              type="submit"
              form="portfolio-editor-form"
              variant="primary"
              size="sm"
              disabled={isSaving}
            >
              {isSaving ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  <span>Menyimpan...</span>
                </>
              ) : (
                <span>
                  {formState.id ? "Simpan Perubahan" : "Simpan Portofolio"}
                </span>
              )}
            </Button>
          </>
        }
      >
        <form id="portfolio-editor-form" onSubmit={handleSave} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="pf-name"
                className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5"
              >
                Nama Klien / Bisnis *
              </label>
              <input
                id="pf-name"
                type="text"
                required
                value={formState.name}
                onChange={(e) => {
                  const nextName = e.target.value;
                  setFormState((prev) => ({
                    ...prev,
                    name: nextName,
                    slug: isSlugManual ? prev.slug : toSlug(nextName),
                  }));
                }}
                placeholder="Contoh: PT Maju Jaya Interior"
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
              />
            </div>

            <div>
              <label
                htmlFor="pf-slug"
                className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5"
              >
                Slug URL
              </label>
              <input
                id="pf-slug"
                type="text"
                value={formState.slug}
                onChange={(e) => {
                  setIsSlugManual(true);
                  setFormState((prev) => ({ ...prev, slug: e.target.value }));
                }}
                placeholder="otomatis-dari-nama"
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm font-mono text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
              />
            </div>

            <div>
              <label
                htmlFor="pf-category"
                className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5"
              >
                Industri / Niche *
              </label>
              <div className="relative">
                <select
                  id="pf-category"
                  required
                  value={formState.categorySelect}
                  onChange={(e) => {
                    const value = e.target.value;
                    setFormState((prev) => ({
                      ...prev,
                      categorySelect: value,
                      customCategory:
                        value === CUSTOM_INDUSTRY_VALUE ? prev.customCategory : "",
                    }));
                  }}
                  className="w-full appearance-none pl-3.5 pr-10 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400 cursor-pointer"
                >
                  <option value="">Pilih industri / niche...</option>
                  {PORTFOLIO_INDUSTRY_OPTIONS.map((industry) => (
                    <option key={industry} value={industry}>
                      {industry}
                    </option>
                  ))}
                  <option value={CUSTOM_INDUSTRY_VALUE}>
                    Lainnya (Tulis Sendiri...)
                  </option>
                </select>
                <ChevronDown
                  size={15}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
                />
              </div>

              {formState.categorySelect === CUSTOM_INDUSTRY_VALUE && (
                <input
                  id="pf-category-custom"
                  type="text"
                  required
                  value={formState.customCategory}
                  onChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      customCategory: e.target.value,
                    }))
                  }
                  placeholder="Ketik industri / niche (misal: Desain Grafis, Les Privat, EO, MUA, Rental...)"
                  className="mt-2 w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-sm text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
                />
              )}
            </div>

            <div>
              <label
                htmlFor="pf-location"
                className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5"
              >
                Kota / Lokasi
              </label>
              <input
                id="pf-location"
                type="text"
                value={formState.location}
                onChange={(e) =>
                  setFormState((prev) => ({
                    ...prev,
                    location: e.target.value,
                  }))
                }
                placeholder="Yogyakarta / Jakarta / Indonesia"
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
              />
            </div>

            {formState.type === "mentoring" ? (
              <>
                <div>
                  <label
                    htmlFor="pf-business"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5"
                  >
                    Tipe Bisnis
                  </label>
                  <input
                    id="pf-business"
                    type="text"
                    value={formState.businessType}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        businessType: e.target.value,
                      }))
                    }
                    placeholder="Contoh: Bisnis Desain Interior / Brand Fashion"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pf-metric"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5"
                  >
                    Dampak &amp; Hasil Utama
                  </label>
                  <input
                    id="pf-metric"
                    type="text"
                    value={formState.resultMetric}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        resultMetric: e.target.value,
                      }))
                    }
                    placeholder="Contoh: Sistem konten & tim berjalan mandiri"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pf-program"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5"
                  >
                    Program Pendampingan
                  </label>
                  <div className="relative">
                    <select
                      id="pf-program"
                      required
                      value={formState.programSelect}
                      onChange={(e) => {
                        const value = e.target.value;
                        setFormState((prev) => ({
                          ...prev,
                          programSelect: value,
                          customProgram:
                            value === CUSTOM_PROGRAM_VALUE
                              ? prev.customProgram
                              : "",
                        }));
                      }}
                      className="w-full appearance-none pl-3.5 pr-10 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400 cursor-pointer"
                    >
                      {programOptions.map((prog) => (
                        <option key={prog} value={prog}>
                          {prog}
                        </option>
                      ))}
                      <option value={CUSTOM_PROGRAM_VALUE}>
                        Lainnya (Tulis Sendiri...)
                      </option>
                    </select>
                    <ChevronDown
                      size={15}
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
                    />
                  </div>
                  {formState.programSelect === CUSTOM_PROGRAM_VALUE && (
                    <input
                      id="pf-program-custom"
                      type="text"
                      required
                      value={formState.customProgram}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          customProgram: e.target.value,
                        }))
                      }
                      placeholder="Ketik nama program (misal: Online Mentoring 8x Google Meet)"
                      className="mt-2 w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-sm text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
                    />
                  )}
                  <p className="mt-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                    Offline/In-House tampil di /services/offline-mentoring &amp;
                    tab Offline Mentoring · Online Mentoring tampil di
                    /services/online-mentoring &amp; tab Online Mentoring.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="pf-period"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5"
                  >
                    Periode / Tanggal Kelas
                  </label>
                  <input
                    id="pf-period"
                    type="text"
                    value={formState.period}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        period: e.target.value,
                      }))
                    }
                    placeholder="Contoh: Desember 2026"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
                  />
                </div>
              </>
            ) : formState.type === "app" ? (
              <>
                <div>
                  <label
                    htmlFor="pf-badge-label"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5"
                  >
                    Tipe Teknologi Sistem
                  </label>
                  <div className="relative">
                    <select
                      id="pf-badge-label"
                      value={formState.badgeLabel}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          badgeLabel: e.target.value,
                        }))
                      }
                      className="w-full appearance-none pl-3.5 pr-10 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400 cursor-pointer"
                    >
                      {APP_BADGE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={15}
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="pf-app-metric"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5"
                  >
                    Ringkasan Skala / Modul
                  </label>
                  <input
                    id="pf-app-metric"
                    type="text"
                    value={formState.resultMetric}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        resultMetric: e.target.value,
                      }))
                    }
                    placeholder="Contoh: 5 Modul ERP · 20 Layar + WA Cloud AI"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pf-video-url"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5"
                  >
                    Link Video Demo YouTube (Opsional)
                  </label>
                  <input
                    id="pf-video-url"
                    type="text"
                    value={formState.videoUrl}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        videoUrl: e.target.value,
                      }))
                    }
                    placeholder="https://youtu.be/..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm font-mono text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pf-app-website-url"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5"
                  >
                    URL Website / App Terkait (Opsional)
                  </label>
                  <input
                    id="pf-app-website-url"
                    type="text"
                    value={formState.websiteUrl}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        websiteUrl: e.target.value,
                      }))
                    }
                    placeholder="https://..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm font-mono text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <label
                    htmlFor="pf-domain"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5"
                  >
                    Domain Website *
                  </label>
                  <input
                    id="pf-domain"
                    type="text"
                    value={formState.domain}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        domain: e.target.value,
                      }))
                    }
                    placeholder="contoh: bisnisanda.co.id"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm font-mono text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pf-website-url"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5"
                  >
                    URL Live Website
                  </label>
                  <input
                    id="pf-website-url"
                    type="text"
                    value={formState.websiteUrl}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        websiteUrl: e.target.value,
                      }))
                    }
                    placeholder="https://bisnisanda.co.id/"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm font-mono text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
                  />
                </div>
              </>
            )}
          </div>

          {/* Image Upload & Picker */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/60 p-4 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                  {formState.type === "mentoring"
                    ? "Foto Dokumentasi Kelas / Bukti Hasil"
                    : formState.type === "app"
                      ? "Gambar Cover Utama Aplikasi"
                      : "Screenshot Website (Opsional)"}
                </p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {formState.type === "website"
                    ? "Kosongkan untuk menampilkan preview bingkai browser otomatis."
                    : "Upload langsung ke folder Portfolio atau pilih dari galeri."}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <input
                  ref={directFileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleDirectUpload}
                  className="hidden"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={isUploadingImage}
                  onClick={() => directFileInputRef.current?.click()}
                >
                  {isUploadingImage ? (
                    <Loader2 size={13} className="animate-spin" />
                  ) : (
                    <UploadCloud size={13} />
                  )}
                  <span>{isUploadingImage ? "Uploading..." : "Upload"}</span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsPickerOpen(true)}
                >
                  <ImageIcon size={13} />
                  <span>Pilih Media</span>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                value={formState.image}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, image: e.target.value }))
                }
                placeholder="/images/portfolio/... atau https://utfs.io/..."
                className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs font-mono text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
              />
              <input
                type="text"
                value={formState.imageAlt}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, imageAlt: e.target.value }))
                }
                placeholder="Alt text gambar (untuk SEO)"
                className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
              />
            </div>

            {formState.image && (
              <div className="relative w-full max-w-xs aspect-video rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900">
                <Image
                  src={formState.image}
                  alt={formState.imageAlt || formState.name || "Preview"}
                  fill
                  unoptimized
                  className="object-cover"
                  sizes="320px"
                />
              </div>
            )}
          </div>

          {formState.type === "app" && (
            <div>
              <label
                htmlFor="pf-gallery-text"
                className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5"
              >
                Daftar Galeri Layar Explorer (1 baris per layar: Modul | Judul | Path/URL | Keterangan)
              </label>
              <textarea
                id="pf-gallery-text"
                rows={4}
                value={formState.galleryText}
                onChange={(e) =>
                  setFormState((prev) => ({
                    ...prev,
                    galleryText: e.target.value,
                  }))
                }
                placeholder="Sales | Inbox WhatsApp Cloud AI | /images/portfolio/citilex-app/00-salesmodule-wa-cloud-ai-agent.png | Deskripsi singkat layar"
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs font-mono text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
              />
            </div>
          )}

          {/* Description & Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="pf-details"
                className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5"
              >
                Deskripsi / Ringkasan Portofolio *
              </label>
              <textarea
                id="pf-details"
                required
                rows={4}
                value={formState.details}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, details: e.target.value }))
                }
                placeholder="Ceritakan konteks tantangan klien, workflow yang dibangun, dan hasilnya..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
              />
            </div>

            <div>
              <label
                htmlFor="pf-highlights"
                className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5"
              >
                Poin Highlight (1 poin per baris)
              </label>
              <textarea
                id="pf-highlights"
                rows={4}
                value={formState.highlightsText}
                onChange={(e) =>
                  setFormState((prev) => ({
                    ...prev,
                    highlightsText: e.target.value,
                  }))
                }
                placeholder={
                  "Setup workflow riset angle konten berbasis AI\nSOP produksi mingguan tim konten internal\nOptimalisasi funnel bio TikTok & IG ke WA"
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm text-zinc-950 dark:text-zinc-50 outline-none focus:border-zinc-950 dark:focus:border-zinc-400"
              />
            </div>
          </div>

          {/* Sort Order & Status */}
          <div className="flex flex-wrap items-center gap-5 pt-3 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center gap-2">
              <label
                htmlFor="pf-sort"
                className="text-xs font-medium text-zinc-600 dark:text-zinc-400"
              >
                Urutan Tampil
              </label>
              <input
                id="pf-sort"
                type="number"
                min={0}
                max={9999}
                value={formState.sortOrder}
                onChange={(e) =>
                  setFormState((prev) => ({
                    ...prev,
                    sortOrder: Number.parseInt(e.target.value, 10) || 0,
                  }))
                }
                className="w-20 px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs text-zinc-950 dark:text-zinc-50 outline-none"
              />
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 cursor-pointer">
              <input
                type="checkbox"
                checked={formState.published}
                onChange={(e) =>
                  setFormState((prev) => ({
                    ...prev,
                    published: e.target.checked,
                  }))
                }
                className="rounded border-zinc-300 dark:border-zinc-700 accent-zinc-950 dark:accent-zinc-100 cursor-pointer"
              />
              <span>Publikasikan di halaman publik</span>
            </label>
          </div>
        </form>
      </Modal>

      {/* Media Picker Modal (Portfolio Folder) */}
      <MediaPickerModal
        open={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        media={mediaList}
        selectLabel="Gunakan Gambar"
        defaultFolder="portfolio"
        uploadEndpoint="portfolioUploader"
        onMediaUploaded={(item) =>
          setMediaList((prev) => [
            { ...item, folder: item.folder || "portfolio" },
            ...prev,
          ])
        }
        onSelectCover={(url) =>
          setFormState((prev) => ({
            ...prev,
            image: url,
            imageAlt:
              prev.imageAlt ||
              (prev.name ? `Dokumentasi ${prev.name} - RidleyLab` : prev.name),
          }))
        }
      />

      {/* Delete Confirmation Modal */}
      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => !isDeleting && setDeleteTarget(null)}
        title="Hapus Item Portofolio?"
        description="Item akan dihapus dari database dan tidak lagi tampil di halaman publik."
        size="sm"
        footer={
          <>
            <Button
              variant="outline"
              size="sm"
              disabled={isDeleting}
              onClick={() => setDeleteTarget(null)}
            >
              Batal
            </Button>
            <Button
              variant="primary"
              size="sm"
              disabled={isDeleting}
              onClick={handleConfirmDelete}
              className="bg-red-600 hover:bg-red-700 text-white dark:bg-red-600 dark:text-white dark:hover:bg-red-700"
            >
              {isDeleting ? "Menghapus..." : "Hapus Permanen"}
            </Button>
          </>
        }
      >
        <p className="text-sm text-zinc-700 dark:text-zinc-300">
          Yakin ingin menghapus portofolio{" "}
          <span className="font-semibold text-zinc-950 dark:text-zinc-50">
            &ldquo;{deleteTarget?.name}&rdquo;
          </span>
          ?
        </p>
      </Modal>
    </div>
  );
}
