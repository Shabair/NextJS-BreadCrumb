// src/lib/api.ts


type FetchParams = {
    url: string;
    id?: number | string;
};

function joinUrl(base: string, id?: number | string) {
if (id == null) return base; // no ID provided

// ensure base ends with a slash
const safeBase = base.endsWith("/") ? base : base + "/";

return `${safeBase}${id}`;
}

export async function APICall({url, id}:FetchParams) {
    const res = await fetch(joinUrl(url, id), {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      // Important: server fetch caches by default
      cache: "no-store"
    });
  
    if (!res.ok) throw new Error("Failed to fetch products");
    return res.json();
}
  