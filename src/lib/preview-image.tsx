import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteUrl } from "@/lib/site";

export const previewSize = { width: 1200, height: 630 };
const photoWidth = 480;
const largestPhoto = 15 * 1024 * 1024;

/** Loaded only while a picture is being made, so a problem with it can never stop an event or article page. */
async function loadSharp() {
  try {
    return (await import("sharp")).default;
  } catch (error) {
    console.error("The picture tool (sharp) could not start, so previews have no photo. Reinstalling the packages usually fixes this.", error);
    return null;
  }
}

type Sharp = NonNullable<Awaited<ReturnType<typeof loadSharp>>>;

/** Only CPSAR's own files are fetched: pictures on this site or in its Supabase storage. */
function ownPhotoUrl(image: string) {
  try {
    if (image.startsWith("/") && !image.startsWith("//")) return new URL(image, siteUrl);
    const url = new URL(image);
    const storage = new URL(process.env.SUPABASE_URL ?? "");
    return url.origin === storage.origin && url.pathname.startsWith("/storage/v1/object/public/") ? url : null;
  } catch {
    return null;
  }
}

/** Uploads are WebP, which the picture generator cannot read, so they are converted to JPEG. */
async function loadPhoto(image: string, sharp: Sharp) {
  const url = image ? ownPhotoUrl(image) : null;
  if (!url) return null;
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(6_000), redirect: "error" });
    if (!response.ok || Number(response.headers.get("content-length") ?? 0) > largestPhoto) return null;
    const jpeg = await sharp(Buffer.from(await response.arrayBuffer()), { limitInputPixels: 60_000_000 })
      .rotate()
      .resize(photoWidth, previewSize.height, { fit: "cover", position: sharp.strategy.attention })
      .jpeg({ quality: 82 })
      .toBuffer();
    return `data:image/jpeg;base64,${jpeg.toString("base64")}`;
  } catch {
    return null;
  }
}

function shorten(text: string, length: number) {
  return text.length <= length ? text : `${text.slice(0, length).replace(/\s+\S*$/, "")}…`;
}

/** The picture people see when they share an event or article on WhatsApp, Facebook or X. */
export async function previewImage({ label, title, details, image }: { label: string; title: string; details: string[]; image: string }) {
  const sharp = await loadSharp();
  const assets = join(process.cwd(), "src/assets/preview");
  const [bold, semiBold, logo, photo] = await Promise.all([
    readFile(join(assets, "Montserrat-Bold.ttf")),
    readFile(join(assets, "Montserrat-SemiBold.ttf")),
    readFile(join(assets, "logo.png")),
    sharp ? loadPhoto(image, sharp) : null,
  ]);
  const heading = shorten(title, 110);
  const headingSize = heading.length > 75 ? 46 : heading.length > 40 ? 54 : 66;

  const picture = new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#14365F", color: "#ffffff", fontFamily: "Montserrat" }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, padding: "52px 56px" }}>
        <div style={{ display: "flex", alignSelf: "flex-start", background: "#ffffff", borderRadius: 16, padding: "12px 20px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- next/image does not work inside a generated picture */}
          <img src={`data:image/png;base64,${logo.toString("base64")}`} width={262} height={60} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", color: "#5BC0DE", fontSize: 30, fontWeight: 700 }}>{label}</div>
          <div style={{ display: "flex", marginTop: 14, fontSize: headingSize, fontWeight: 700, lineHeight: 1.14, letterSpacing: "-0.03em" }}>{heading}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 29, fontWeight: 600, lineHeight: 1.45 }}>
          {details.filter(Boolean).map((detail) => <div key={detail} style={{ display: "flex" }}>{shorten(detail, 70)}</div>)}
        </div>
      </div>
      {photo
        // eslint-disable-next-line @next/next/no-img-element -- next/image does not work inside a generated picture
        ? <img src={photo} width={photoWidth} height={previewSize.height} alt="" />
        : <div style={{ display: "flex", width: 28, height: "100%", background: "#5BC0DE" }} />}
    </div>,
    {
      ...previewSize,
      fonts: [
        { name: "Montserrat", data: bold, weight: 700, style: "normal" },
        { name: "Montserrat", data: semiBold, weight: 600, style: "normal" },
      ],
    },
  );

  if (!sharp) return picture;

  // WhatsApp often ignores heavy pictures, and JPEG is several times lighter than the generated PNG.
  const jpeg = await sharp(Buffer.from(await picture.arrayBuffer())).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=300, s-maxage=300" } });
}
