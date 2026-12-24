"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Image from "next/image";
import { createClient } from "@supabase/supabase-js";
import { cmsCollections, type CmsCollection } from "@/lib/admin-cms";
import { getProgrammeFacts, setProgrammeFacts } from "@/lib/programme-metadata";

type Item = Record<string, unknown> & { id: string };
const labels: Record<string, string> = {
  value: "Figure (for example 1,200+)", label: "What it counts (for example Active members)", note: "Short explanation (optional, for example Since 2002)",
  short_summary: "One sentence for the home page (optional)", title: "Title", name: "Name", slug: "URL slug", summary: "Summary", body: "Description / abstract", category: "Category", location: "Location", starts_at: "Starts", ends_at: "Ends (the home page advert stops at this time)", published_at: "Publish date", publication_date: "Publication date", authors: "Authors", journal: "Journal or conference", doi: "DOI", author: "Author", role: "Role", bio: "Biography", quote: "Story / quote", image_url: "Content image", gallery_images: "Photo gallery", logo_url: "Logo URL", website: "Website", resource_url: "Document URL or PDF", storage_path: "Video file", poster_path: "Video poster frame", programme_id: "Programme", graduation_year: "Graduation year", current_role: "Current role", display_order: "Display order",
};
/** The form saves local time, so it must also show local time. */
function toLocalInput(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? "" : new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
}

const multiline = new Set(["body", "bio", "summary", "quote"]);
const booleans = new Set(["published", "featured"]);

async function optimizeImageForUpload(file: File) {
  const bitmap = await createImageBitmap(file);
  const encode = async (maxDimension: number, quality: number) => {
    const scale = Math.min(1, maxDimension / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("This browser could not prepare the image. Try a JPG, PNG, or WebP file.");
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", quality));
    if (!blob) throw new Error("This image could not be prepared. Try another file.");
    return blob;
  };

  try {
    let blob = await encode(2560, 0.88);
    if (blob.size > 4 * 1024 * 1024) blob = await encode(1920, 0.82);
    if (blob.size > 4 * 1024 * 1024) blob = await encode(1600, 0.76);
    if (blob.size > 4 * 1024 * 1024) throw new Error("This image is still too large after optimization. Choose a smaller image.");
    const filename = file.name.replace(/\.[^.]+$/, "") || "cpsar-image";
    return new File([blob], `${filename}.webp`, { type: "image/webp" });
  } finally {
    bitmap.close();
  }
}

function ContentGalleryField({
  images,
  busy,
  upload,
  onChange,
  onBusyChange,
  onError,
}: {
  images: string[];
  busy: boolean;
  upload: (file: File, kind: "image") => Promise<string>;
  onChange: (images: string[]) => void;
  onBusyChange: (busy: boolean) => void;
  onError: (message: string) => void;
}) {
  async function addFiles(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const files = Array.from(input.files ?? []);
    input.value = "";
    if (!files.length) return;
    if (images.length + files.length > 24) {
      onError("A gallery can contain up to 24 photos.");
      return;
    }

    onBusyChange(true);
    onError("");
    const uploaded: string[] = [];
    const failed: string[] = [];
    try {
      for (const file of files) {
        try {
          uploaded.push(await upload(file, "image"));
        } catch {
          failed.push(file.name);
        }
      }
      if (uploaded.length) onChange([...images, ...uploaded]);
      if (failed.length) {
        const firstFailure = failed[0];
        onError(`${uploaded.length ? `${uploaded.length} photo${uploaded.length === 1 ? "" : "s"} uploaded. ` : ""}${failed.length} photo${failed.length === 1 ? "" : "s"} failed to upload${firstFailure ? ` (starting with “${firstFailure}”)` : ""}. Check image storage settings and try again.`);
      }
    } finally {
      onBusyChange(false);
    }
  }

  return (
    <div className="mt-1.5 space-y-3 sm:col-span-2">
      <input type="hidden" name="gallery_images" value={JSON.stringify(images)} />
      <p className="text-sm text-slate-600">Upload several photos to show a gallery on this item’s public page.</p>
      <input type="file" accept="image/png,image/jpeg,image/webp" multiple disabled={busy || images.length >= 24} aria-label="Upload gallery photos" className="block w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:font-semibold file:text-[#173a60]" onChange={addFiles} />
      <p className="text-xs text-slate-500">JPG, PNG, or WebP. Photos are optimized before upload. Maximum 24 photos.</p>
      {images.length > 0 && <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{images.map((image, index) => <li key={`${image}-${index}`} className="relative overflow-hidden rounded-lg border border-slate-200"><Image src={image} alt={`Gallery photo ${index + 1}`} width={320} height={128} unoptimized className="h-32 w-full object-cover" /><button type="button" disabled={busy} onClick={() => onChange(images.filter((_, imageIndex) => imageIndex !== index))} className="absolute right-2 top-2 rounded-md bg-white/95 px-2 py-1 text-xs font-semibold text-slate-800 shadow hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#24578E]" aria-label={`Remove photo ${index + 1}`}>Remove</button></li>)}</ul>}
    </div>
  );
}

function ProgrammeVideoFileField({
  inputId,
  path,
  posterPath,
  busy,
  onChange,
  onPosterChange,
  onBusyChange,
  onError,
}: {
  inputId: string;
  path: string;
  posterPath: string;
  busy: boolean;
  onChange: (path: string) => void;
  onPosterChange: (path: string) => void;
  onBusyChange: (busy: boolean) => void;
  onError: (message: string) => void;
}) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [videoPreviewUrl, setVideoPreviewUrl] = useState("");
  const [posterFile, setPosterFile] = useState<File | null>(null);
  const [posterPreviewUrl, setPosterPreviewUrl] = useState("");
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => () => {
    if (videoPreviewUrl) URL.revokeObjectURL(videoPreviewUrl);
  }, [videoPreviewUrl]);

  useEffect(() => () => {
    if (posterPreviewUrl) URL.revokeObjectURL(posterPreviewUrl);
  }, [posterPreviewUrl]);

  async function chooseVideo(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    const allowed = new Set(["video/mp4", "video/webm", "video/quicktime"]);
    if (!allowed.has(file.type) || file.size > 100 * 1024 * 1024) {
      onError("Choose an MP4, WebM, or MOV video up to 100 MB.");
      return;
    }
    const header = new Uint8Array(await file.slice(0, 12).arrayBuffer());
    const signatureMatches = file.type === "video/webm"
      ? header[0] === 0x1a && header[1] === 0x45 && header[2] === 0xdf && header[3] === 0xa3
      : String.fromCharCode(...header.slice(4, 8)) === "ftyp";
    if (!signatureMatches) {
      onError("This file does not appear to match its MP4, WebM, or MOV format.");
      return;
    }

    setSelectedFile(file);
    setPosterFile(null);
    setPosterPreviewUrl("");
    setVideoReady(false);
    setVideoPreviewUrl(URL.createObjectURL(file));
    onError("");
  }

  async function capturePosterFrame() {
    const video = videoRef.current;
    if (!selectedFile || !video || !video.videoWidth || !video.videoHeight || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
      onError("Wait for the video preview to load, then pause on the frame you want to use.");
      return;
    }

    video.pause();
    const scale = Math.min(1, 1600 / Math.max(video.videoWidth, video.videoHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
    canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) {
      onError("This browser could not create a video preview image.");
      return;
    }
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", 0.86));
    if (!blob || blob.type !== "image/webp" || blob.size > 3 * 1024 * 1024) {
      onError("Could not prepare a small WebP poster from this frame. Try another frame or video format.");
      return;
    }

    const preview = new File([blob], `${selectedFile.name.replace(/\.[^.]+$/, "")}-poster.webp`, { type: "image/webp" });
    setPosterFile(preview);
    setPosterPreviewUrl(URL.createObjectURL(preview));
    onError("");
  }

  async function requestSignedUpload(payload: Record<string, unknown>) {
    const response = await fetch("/api/admin/video-upload", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not prepare this media upload.");
    return result as { bucket: string; path: string; token: string; supabaseUrl: string; publishableKey: string };
  }

  async function uploadVideo() {
    if (!selectedFile || !posterFile) {
      onError("Choose a frame from the video to use as its poster before uploading.");
      return;
    }

    onBusyChange(true);
    onError("");
    const uploadedPaths: string[] = [];
    try {
      const videoUpload = await requestSignedUpload({ name: selectedFile.name, contentType: selectedFile.type, size: selectedFile.size });
      const posterUpload = await requestSignedUpload({ kind: "poster", videoPath: videoUpload.path, contentType: posterFile.type, size: posterFile.size });
      const supabase = createClient(videoUpload.supabaseUrl, videoUpload.publishableKey, {
        auth: { autoRefreshToken: false, detectSessionInUrl: false, persistSession: false },
      });
      const { error: posterError } = await supabase.storage.from(posterUpload.bucket)
        .uploadToSignedUrl(posterUpload.path, posterUpload.token, posterFile, { contentType: posterFile.type, cacheControl: "31536000" });
      if (posterError) throw new Error("The video preview frame could not be uploaded. Check the video storage migration and try again.");
      uploadedPaths.push(posterUpload.path);

      const { error: uploadError } = await supabase.storage.from(videoUpload.bucket)
        .uploadToSignedUrl(videoUpload.path, videoUpload.token, selectedFile, { contentType: selectedFile.type, cacheControl: "31536000" });
      if (uploadError) throw new Error("The video could not be uploaded. Check the video storage migration and try again.");
      uploadedPaths.push(videoUpload.path);
      onChange(videoUpload.path);
      onPosterChange(posterUpload.path);
    } catch (cause) {
      if (uploadedPaths.length) {
        await fetch("/api/admin/video-upload", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ paths: uploadedPaths }),
        }).catch(() => undefined);
      }
      onError(cause instanceof Error ? cause.message : "Video upload failed.");
    } finally {
      onBusyChange(false);
    }
  }

  return <div className="mt-1.5 space-y-3 sm:col-span-2">
    <input type="hidden" name="storage_path" value={path} required />
    <input type="hidden" name="poster_path" value={posterPath} />
    <input id={inputId} type="file" accept="video/mp4,video/webm,video/quicktime" disabled={busy} aria-label="Choose programme video file" className="block w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:font-semibold file:text-[#173a60]" onChange={chooseVideo} />
    <p className="text-xs leading-5 text-slate-500">MP4, WebM, or MOV up to 100 MB. Preview the video, pause on a clear moment, then capture that frame for its thumbnail.</p>
    {videoPreviewUrl && <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:grid-cols-[minmax(0,1.3fr)_minmax(12rem,0.7fr)] sm:p-4">
      <div className="min-w-0">
        <video ref={videoRef} src={videoPreviewUrl} controls preload="metadata" onLoadedData={() => setVideoReady(true)} className="aspect-video w-full rounded-lg bg-black" aria-label="Preview the selected programme video and choose a poster frame" />
        <button type="button" disabled={busy || !videoReady} onClick={capturePosterFrame} className="mt-3 inline-flex min-h-10 items-center justify-center rounded-lg border border-[#24578E] px-3 py-2 text-sm font-semibold text-[#24578E] hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]">Capture paused frame</button>
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-[#173a60]">Video thumbnail</p>
        <div className="relative mt-2 aspect-video overflow-hidden rounded-lg border border-slate-200 bg-[#dcebf3]">
          {posterPreviewUrl ? <Image src={posterPreviewUrl} alt="Selected frame that will appear before the video plays" fill unoptimized className="object-cover" /> : <p className="flex size-full items-center justify-center px-4 text-center text-xs leading-5 text-slate-500">Pause on a representative frame, then capture it to preview the thumbnail.</p>}
        </div>
      </div>
    </div>}
    {path && !posterPath && <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-900">This saved video does not have its own preview frame yet, so the public page uses a programme photo. Select this video again, capture a clear moment, and upload it to give this highlight its own image.</p>}
    {videoReady && <button type="button" disabled={busy || !posterFile} onClick={uploadVideo} className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#24578E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#14365F] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]">Upload video and thumbnail</button>}
    {busy && <p role="status" className="text-sm font-medium text-[#24578E]">Uploading video and its selected thumbnail… Keep this page open until both finish.</p>}
    {path && <p className="break-all rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-800">Video uploaded and ready to save: {path.split("/").at(-1)}</p>}
  </div>;
}

export function ContentManager({ collection }: { collection: CmsCollection }) {
  const config = cmsCollections[collection];
  const [items, setItems] = useState<Item[]>([]);
  const [editing, setEditing] = useState<Item | null>(null);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [programmeOptions, setProgrammeOptions] = useState<{ id: string; title: string }[]>([]);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const response = await fetch(`/api/admin/content?collection=${collection}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load content.");
      setItems(data.items ?? []);
      setProgrammeOptions(data.programmes ?? []);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Could not load content."); }
    finally { setLoading(false); }
  }, [collection]);
  useEffect(() => { const timer = window.setTimeout(() => void load(), 0); return () => window.clearTimeout(timer); }, [load]);

  const fields = useMemo(() => config.fields as readonly string[], [config.fields]);
  function newItem() {
    const initial: Item = { id: "" };
    fields.forEach((field) => { initial[field] = booleans.has(field) ? false : field === "gallery_images" ? [] : ""; });
    if (collection === "programmes") {
      initial.programme_audience = "";
      initial.programme_cadence = "";
      initial.programme_scale = "";
    }
    initial.published = false;
    setEditing(initial); setNotice(""); setError("");
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!editing) return;
    setBusy(true); setError(""); setNotice("");
    const form = new FormData(event.currentTarget);
    const data: Record<string, unknown> = {};
    fields.forEach((field) => {
      if (booleans.has(field)) data[field] = form.get(field) === "on";
      else if (field === "gallery_images") {
        try { data[field] = JSON.parse(String(form.get(field) ?? "[]")); }
        catch { data[field] = []; }
      } else {
        const value = String(form.get(field) ?? "");
        data[field] = field.endsWith("_at") && value ? new Date(value).toISOString() : value;
      }
    });
    if (collection === "programmes") {
      data.body = setProgrammeFacts(String(data.body ?? ""), {
        audience: String(form.get("programme_audience") ?? ""),
        cadence: String(form.get("programme_cadence") ?? ""),
        scale: String(form.get("programme_scale") ?? ""),
      });
    }
    try {
      const response = await fetch("/api/admin/content", { method: editing.id ? "PATCH" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ collection, ...(editing.id ? { id: editing.id } : {}), data }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not save content.");
      setEditing(null); setNotice("Changes saved."); await load();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Could not save content."); }
    finally { setBusy(false); }
  }

  async function remove(item: Item) {
    if (!window.confirm(`Permanently delete “${String(item.title ?? item.name ?? item.label ?? "this item")}”?`)) return;
    setBusy(true); setError(""); setNotice("");
    try {
      const response = await fetch("/api/admin/content", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ collection, id: item.id }) });
      const result = await response.json(); if (!response.ok) throw new Error(result.error || "Could not delete item.");
      setNotice("Item deleted."); await load();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Could not delete item."); }
    finally { setBusy(false); }
  }

  async function upload(file: File, kind: "document" | "partner-logo" | "image" = "document") {
    const uploadFile = kind === "image" ? await optimizeImageForUpload(file) : file;
    const form = new FormData(); form.set("file", uploadFile); form.set("kind", kind);
    const response = await fetch("/api/admin/upload", { method: "POST", body: form });
    const result = await response.json(); if (!response.ok) throw new Error(result.error || "Upload failed.");
    return result.url as string;
  }

  return <>
    <header className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-wider text-[#24578E]">Website content</p><h1 className="cpsar-type-page mt-1 font-bold">{config.label}</h1><p className="mt-2 text-slate-600">{collection === "programme_videos" ? "Upload video files for any programme here. Published highlights appear below the programme directory." : `${collection === "impact" ? "Add only figures CPSAR can prove. They appear on the home page once published. " : ""}Create, edit, publish, or remove ${config.label.toLowerCase()}.`}</p></div><button onClick={newItem} disabled={collection === "programme_videos" && programmeOptions.length === 0} title={collection === "programme_videos" && programmeOptions.length === 0 ? "Add a programme first" : undefined} className="rounded-lg bg-[#24578E] px-4 py-2.5 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50">Add {collection === "programme_videos" ? "Video highlight" : config.label.replace(/s$/, "")}</button></header>
    {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-red-800">{error}</p>}{notice && <p role="status" className="mb-4 rounded-lg bg-green-50 p-3 text-green-800">{notice}</p>}
    {editing && <form onSubmit={save} className="mb-7 grid gap-4 rounded-xl bg-white p-5 shadow-sm sm:grid-cols-2">
      <h2 className="cpsar-type-section font-bold sm:col-span-2">{editing.id ? "Edit item" : "New item"}</h2>
      {collection === "programmes" && <fieldset className="rounded-xl border border-[#c7dce9] bg-[#f5fafc] p-4 sm:col-span-2">
        <legend className="px-2 text-sm font-bold text-[#14365F]">Programme facts</legend>
        <p className="mb-4 text-sm leading-6 text-slate-600">Add confirmed details here. These appear near the top of the programme page and on its card. Leave a field blank if CPSAR has not confirmed it.</p>
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block text-sm font-medium text-slate-700">Designed for
            <input name="programme_audience" defaultValue={String(editing.programme_audience ?? "")} placeholder="e.g. Clinical psychology students" maxLength={500} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2" />
          </label>
          <label className="block text-sm font-medium text-slate-700">Cadence
            <input name="programme_cadence" defaultValue={String(editing.programme_cadence ?? "")} placeholder="e.g. Annual; dates announced by CPSAR" maxLength={500} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2" />
          </label>
          <label className="block text-sm font-medium text-slate-700">Scale / reach
            <input name="programme_scale" defaultValue={String(editing.programme_scale ?? "")} placeholder="Only enter a verified figure" maxLength={500} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2" />
          </label>
        </div>
      </fieldset>}
      {fields.map((field) => {
        if (field === "poster_path" && collection === "programme_videos") return null;
        if (booleans.has(field)) return <label key={field} className="flex items-center gap-2 text-sm font-medium sm:col-span-2"><input type="checkbox" name={field} defaultChecked={Boolean(editing[field])} className="size-4 accent-[#24578E]" />{field === "published" ? "Published on the public website" : "Feature this item"}</label>;
        const fieldId = `content-${collection}-${field}`;
        const fullWidth = multiline.has(field) || field === "gallery_images" || field === "storage_path";
        return <div key={field} className={`text-sm font-medium text-slate-700 ${fullWidth ? "sm:col-span-2" : ""}`}>
          {field !== "gallery_images" && <label htmlFor={fieldId}>{field === "body" && collection === "programmes" ? "Programme details" : labels[field] ?? field}</label>}
          {field === "gallery_images" && (collection === "programmes" || collection === "events") ? <ContentGalleryField images={Array.isArray(editing.gallery_images) ? editing.gallery_images.filter((image): image is string => typeof image === "string") : typeof editing.image_url === "string" && editing.image_url ? [editing.image_url] : []} busy={busy} upload={upload} onChange={(images) => setEditing((current) => current ? { ...current, gallery_images: images } : current)} onBusyChange={setBusy} onError={setError} />
            : field === "programme_id" && collection === "programme_videos" ? <div><select id={fieldId} name={field} defaultValue={String(editing[field] ?? "")} required disabled={!programmeOptions.length} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 disabled:bg-slate-100"><option value="">Choose a programme</option>{programmeOptions.map((programme) => <option key={programme.id} value={programme.id}>{programme.title}</option>)}</select>{!programmeOptions.length && <p className="mt-2 text-xs font-normal text-amber-700">Create a programme first, then add a highlight for it here.</p>}</div>
            : field === "storage_path" && collection === "programme_videos" ? <ProgrammeVideoFileField inputId={fieldId} path={String(editing.storage_path ?? "")} posterPath={String(editing.poster_path ?? "")} busy={busy} onChange={(path) => setEditing((current) => current ? { ...current, storage_path: path } : current)} onPosterChange={(path) => setEditing((current) => current ? { ...current, poster_path: path } : current)} onBusyChange={setBusy} onError={setError} />
            : field === "image_url" ? <div className="mt-1.5 space-y-3"><input id={fieldId} name={field} defaultValue={String(editing[field] ?? "")} placeholder="Paste an image URL or upload a file below" className="w-full rounded-lg border border-slate-300 px-3 py-2" required={config.required.includes(field as never)} /><p className="text-xs font-semibold text-[#173a60]">Upload an image from your device</p><input type="file" accept="image/png,image/jpeg,image/webp" aria-label="Upload image" className="block w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:font-semibold file:text-[#173a60]" onChange={async (event) => { const file = event.currentTarget.files?.[0]; if (!file) return; const input = event.currentTarget.form?.elements.namedItem(field) as HTMLInputElement; setBusy(true); setError(""); try { const url = await upload(file, "image"); if (input) input.value = url; setEditing((current) => current ? { ...current, image_url: url } : current); } catch (cause) { setError(cause instanceof Error ? cause.message : "Upload failed."); } finally { setBusy(false); } }} />{typeof editing.image_url === "string" && editing.image_url && <Image src={editing.image_url} alt={`${String(editing.name ?? editing.title ?? "Content")} preview`} width={720} height={480} unoptimized className="max-h-56 w-auto rounded-xl border border-slate-200 object-cover" />}<p className="text-xs text-slate-500">JPG, PNG, or WebP. Large photos are optimized automatically before upload.</p></div>
            : field === "resource_url" ? <div className="mt-1.5 space-y-2"><input id={fieldId} name={field} defaultValue={String(editing[field] ?? "")} placeholder="https://… or /path" className="w-full rounded-lg border border-slate-300 px-3 py-2" /><input type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" aria-label="Upload document" className="block w-full text-sm" onChange={async (event) => { const file = event.currentTarget.files?.[0]; if (!file) return; const input = event.currentTarget.form?.elements.namedItem(field) as HTMLInputElement; setBusy(true); setError(""); try { const url = await upload(file); if (input) input.value = url; } catch (cause) { setError(cause instanceof Error ? cause.message : "Upload failed."); } finally { setBusy(false); } }} /></div>
            : field === "logo_url" && collection === "partners" ? <div className="mt-1.5 space-y-3"><input id={fieldId} name={field} defaultValue={String(editing[field] ?? "")} placeholder="Logo URL (or upload below)" className="w-full rounded-lg border border-slate-300 px-3 py-2" /><input type="file" accept="image/png,image/jpeg,image/webp" aria-label="Upload partner logo" className="block w-full text-sm" onChange={async (event) => { const file = event.currentTarget.files?.[0]; if (!file) return; const input = event.currentTarget.form?.elements.namedItem(field) as HTMLInputElement; setBusy(true); setError(""); try { const url = await upload(file, "partner-logo"); if (input) input.value = url; setEditing((current) => current ? { ...current, logo_url: url } : current); } catch (cause) { setError(cause instanceof Error ? cause.message : "Upload failed."); } finally { setBusy(false); } }} />{typeof editing.logo_url === "string" && editing.logo_url && <Image src={editing.logo_url} alt="Current partner logo preview" width={192} height={64} unoptimized className="h-16 max-w-48 rounded border border-slate-200 bg-white p-2 object-contain" />}<p className="text-xs text-slate-500">PNG, JPG, or WebP, up to 5 MB. Uploaded files are stored in CPSAR media storage.</p></div>
            : multiline.has(field) ? <><textarea id={fieldId} name={field} defaultValue={String(editing[field] ?? "")} rows={field === "body" || field === "bio" ? 7 : 3} maxLength={20_000} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2" />{field === "body" && collection === "programmes" && <p className="mt-2 text-xs font-normal leading-5 text-slate-500">Use headings such as ## What the programme does, ## How it works, and ## Why it matters. The audience, cadence, and reach fields above are saved separately and shown on the public page.</p>}</>
            : <input id={fieldId} name={field} type={field === "publication_date" ? "date" : field.endsWith("_at") ? "datetime-local" : field === "graduation_year" || field === "display_order" ? "number" : "text"} defaultValue={field.endsWith("_at") && editing[field] ? toLocalInput(String(editing[field])) : String(editing[field] ?? "")} required={config.required.includes(field as never)} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2" />}
        </div>;
      })}
      <div className="flex gap-3 sm:col-span-2"><button disabled={busy} className="rounded-lg bg-[#24578E] px-4 py-2 text-white disabled:opacity-60">{busy ? "Saving…" : "Save"}</button><button type="button" onClick={() => setEditing(null)} className="rounded-lg border px-4 py-2">Cancel</button></div>
    </form>}
    {loading ? <p role="status" className="text-slate-600">Loading content…</p> : items.length === 0 ? <p className="rounded-xl bg-white p-8 text-center text-slate-600">No content yet. Add the first item when it is ready for the website.</p> : <div className="space-y-3">{items.map((item) => <article key={item.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-4 shadow-sm"><div className="min-w-0"><h2 className="cpsar-type-card truncate font-semibold">{collection === "impact" ? `${String(item.value)} · ${String(item.label)}` : String(item.title ?? item.name ?? "Untitled")}</h2><p className="mt-1 text-sm text-slate-600">{collection === "programme_videos" ? `Programme: ${programmeOptions.find((programme) => programme.id === item.programme_id)?.title ?? "Unavailable"}` : String(item.summary ?? item.role ?? item.category ?? "")}</p>{collection === "programme_videos" && <p className={`mt-1 text-xs font-semibold ${item.poster_path ? "text-emerald-700" : "text-amber-800"}`}>{item.poster_path ? "Video frame thumbnail saved" : "Needs its own video frame thumbnail"}</p>}</div><div className="flex items-center gap-3"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${item.published ? "bg-green-100 text-green-800" : "bg-slate-100 text-slate-600"}`}>{item.published ? "Published" : "Draft"}</span><button onClick={() => { const facts = collection === "programmes" ? getProgrammeFacts(String(item.body ?? "")) : null; setEditing({ ...item, ...(facts ? { body: facts.body, programme_audience: facts.audience, programme_cadence: facts.cadence, programme_scale: facts.scale } : {}) }); setNotice(""); setError(""); }} className="text-sm font-medium text-[#24578E] underline">Edit</button><button disabled={busy} onClick={() => void remove(item)} className="text-sm font-medium text-red-700 underline disabled:opacity-50">Delete</button></div></article>)}</div>}
  </>;
}
