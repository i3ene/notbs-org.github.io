// Refreshes src/api/contracts.json from the OpenAPI contracts on the core main branch.
// The API reference pages are rendered from this file; main builds refresh it first.
import { writeFile } from "node:fs/promises";
import { posix } from "node:path";
import { gunzipSync } from "node:zlib";
import { parse } from "yaml";

const ref = process.env.CORE_REF || "main";
const source = `https://codeload.github.com/notbs-org/core/tar.gz/${ref}`;
const target = new URL("../src/api/contracts.json", import.meta.url);

/** Files of a ustar archive; the global pax header carries the commit. */
export function untar(buffer) {
  const files = new Map();
  let commit = "";
  for (let at = 0; at + 512 <= buffer.length;) {
    const header = buffer.subarray(at, at + 512);
    if (header.every((byte) => byte === 0)) break;
    const field = (start, length) =>
      header
        .subarray(start, start + length)
        .toString()
        .replace(/\0.*$/s, "");
    const size = parseInt(field(124, 12).trim() || "0", 8);
    const name = [field(345, 155), field(0, 100)].filter(Boolean).join("/");
    const body = buffer.subarray(at + 512, at + 512 + size);
    const type = field(156, 1);
    if (type === "g") commit = /comment=([0-9a-f]{40})/.exec(body)?.[1] ?? "";
    else if (type === "0" || type === "") files.set(name, body.toString());
    at += 512 + Math.ceil(size / 512) * 512;
  }
  return { commit, files };
}

export async function refresh() {
  const response = await fetch(source);
  if (!response.ok) throw new Error(`${source}: HTTP ${response.status}`);
  const { commit, files } = untar(
    gunzipSync(Buffer.from(await response.arrayBuffer())),
  );
  if (!/^[0-9a-f]{40}$/.test(commit)) throw new Error("No commit in archive");
  const texts = new Map(
    [...files].map(([name, text]) => [name.replace(/^[^/]+\//, ""), text]),
  );
  const contracts = [...texts.keys()]
    .filter((name) => /^contracts\/openapi\/[^/]+\.yaml$/.test(name))
    .filter((name) => !name.includes("preview"))
    .sort();
  if (!contracts.length) throw new Error("No OpenAPI contracts found");
  // Keep every file a published contract refers to, so refs resolve offline.
  const documents = {};
  const visit = (file) => {
    if (file in documents) return;
    const text = texts.get(file);
    if (text === undefined) throw new Error(`Missing referenced file ${file}`);
    documents[file] = file.endsWith(".json") ? JSON.parse(text) : parse(text);
    const refs = JSON.stringify(documents[file]).matchAll(/"\$ref":"([^"#]+)/g);
    for (const [, ref] of refs) visit(posix.join(posix.dirname(file), ref));
  };
  contracts.forEach(visit);
  await writeFile(
    target,
    JSON.stringify({
      repository: "notbs-org/core",
      commit,
      contracts,
      documents,
    }) + "\n",
  );
  console.log(`${contracts.length} contracts from core ${commit}`);
}

if (import.meta.url === `file://${process.argv[1]}`) await refresh();
