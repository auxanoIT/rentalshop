import { getSiteUrl } from "@/lib/utils";

const INDEXNOW_KEY = "a27ae5272c7a4a6eafe43f70abb9009e";
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

/**
 * Notify search engines (Bing, Yandex, and others supporting IndexNow)
 * that one or more URLs have been updated and should be re-crawled.
 *
 * Docs: https://www.indexnow.org/documentation
 */
export async function submitUrlsToIndexNow(paths: string[]): Promise<{ ok: boolean; status: number }> {
  if (paths.length === 0) return { ok: true, status: 200 };

  const siteUrl = getSiteUrl();
  const host = new URL(siteUrl).host;
  const urlList = paths.map((p) => new URL(p, siteUrl).toString());

  try {
    const response = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host,
        key: INDEXNOW_KEY,
        keyLocation: `${siteUrl}/${INDEXNOW_KEY}.txt`,
        urlList
      })
    });

    return { ok: response.ok || response.status === 202, status: response.status };
  } catch {
    return { ok: false, status: 0 };
  }
}

/** Convenience: submit a single path */
export async function pingIndexNow(path: string) {
  return submitUrlsToIndexNow([path]);
}
