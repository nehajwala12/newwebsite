import { readFile } from "node:fs/promises";
import path from "node:path";

const homepage = path.join(process.cwd(), "public", "index.html");

export async function GET() {
  const html = await readFile(homepage);
  return new Response(html, {
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

export async function HEAD() {
  const html = await readFile(homepage);
  return new Response(null, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "content-length": String(html.byteLength),
    },
  });
}
