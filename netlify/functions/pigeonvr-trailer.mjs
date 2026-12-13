const listing = "https://www.meta.com/experiences/pigeonvr-player/1457178164142179/";

// Meta rotates signed media URLs. Resolve the public listing's VideoObject
// and let the browser stream and seek directly on Meta's CDN.
export default async function () {
  try {
    const page = await fetch(listing, { signal: AbortSignal.timeout(8000) });
    if (!page.ok) throw new Error(`Store returned ${page.status}`);

    const html = await page.text();
    const scripts = html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi);
    for (const [, json] of scripts) {
      const data = JSON.parse(json);
      const video = (data["@graph"] ?? [data]).find(item =>
        item["@type"] === "VideoObject" && item.name === "PigeonVR Player"
      );
      if (!video?.contentUrl) continue;
      const url = new URL(video.contentUrl);
      if (url.protocol !== "https:" || !url.hostname.endsWith(".oculuscdn.com") ||
          !url.pathname.endsWith(".mp4")) continue;

      return new Response(null, {
        status: 302,
        headers: {
          Location: url.href,
          "Cache-Control": "public, max-age=300",
          "Netlify-CDN-Cache-Control": "public, durable, max-age=3600"
        }
      });
    }
    throw new Error("No PigeonVR trailer in the store listing");
  } catch (error) {
    console.error("Unable to resolve trailer", error.message);
    return new Response("Trailer unavailable", { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
