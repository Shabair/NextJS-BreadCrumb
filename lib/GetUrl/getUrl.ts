import { headers } from "next/headers";


export async function getFullUrl(): Promise<string> {

    const headersList = await headers();

    const host = headersList.get("host");

    const protocol = process.env.NODE_ENV === "development" ? "http:" : "https:";

    const fullUrl = headersList.get("referer") || `${protocol}//${host}${headersList.get("x-url")}`;

    return fullUrl;
}

export async function getPathname(safePathname:string = ""): Promise<string> {

  const fullUrl = await getFullUrl();

  try {

    return new URL(fullUrl).pathname || safePathname;

  } catch {

    return "/";

  }
}

