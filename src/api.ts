// Static API reference, rendered from the OpenAPI contracts of core (see scripts/api.mjs).
import raw from "./api/contracts.json?raw";
import { path, type Locale } from "./site";

type Node = { [key: string]: any };
const snapshot = JSON.parse(raw) as {
  repository: string;
  commit: string;
  contracts: string[];
  documents: Record<string, Node>;
};
export const source = `https://github.com/${snapshot.repository}/blob/${snapshot.commit}/`;
export const commit = snapshot.commit;

export const services = [
  "master-data",
  "sales",
  "procurement",
  "inventory",
  "manufacturing",
  "documents",
  "registry",
  "diagnostics",
] as const;
export type Service = (typeof services)[number];

const methods = ["get", "put", "post", "patch", "delete", "head"];
const stem = (file: string) => file.replace(/^.*\//, "").replace(/\.\w+$/, "");

export const contracts = snapshot.contracts.map((file) => {
  const service = services.find((s) => stem(file).startsWith(`${s}-`));
  if (!service) throw Error(`No API reference page for ${file}`);
  const spec = snapshot.documents[file]!;
  return {
    file,
    service,
    spec,
    id: stem(file),
    major: /-(v\d+)$/.exec(stem(file))?.[1] ?? "",
    title: String(spec.info?.title ?? stem(file)).replace(
      /^Not Another Business System — /,
      "",
    ),
    operations: operations(file, spec),
    schemas: Object.entries((spec.components?.schemas ?? {}) as Node),
  };
});
export type Contract = (typeof contracts)[number];

export const apiPath = (locale: Locale, service?: Service) =>
  `${path(locale, "docs")}api/${service ? `${service}/` : ""}`;

function join(file: string, relative: string) {
  const parts = file.split("/").slice(0, -1);
  for (const part of relative.split("/")) {
    if (part === "..") parts.pop();
    else if (part !== "." && part) parts.push(part);
  }
  return parts.join("/");
}

function resolve(file: string, ref: string): { file: string; node: Node } {
  const [target, pointer = ""] = ref.split("#");
  const at = target ? join(file, target) : file;
  let node: any = snapshot.documents[at];
  for (const key of pointer.split("/").filter(Boolean))
    node = node?.[key.replaceAll("~1", "/").replaceAll("~0", "~")];
  if (node === undefined) throw Error(`Unresolved ${ref} in ${file}`);
  return { file: at, node };
}

/** Follow references to parameters, bodies and responses, not to schemas. */
function deref(file: string, node: Node): Node {
  if (!node?.$ref) return node;
  const target = resolve(file, node.$ref);
  // Remember where the target lives, so its own refs resolve there.
  return { _file: target.file, ...deref(target.file, target.node) };
}

function operations(file: string, spec: Node) {
  return Object.entries((spec.paths ?? {}) as Node).flatMap(([route, item]) =>
    methods
      .filter((method) => item[method])
      .map((method) => {
        const op = item[method];
        const parameters = new Map<string, Node>();
        for (const p of [
          ...(item.parameters ?? []),
          ...(op.parameters ?? []),
        ]) {
          const resolved = deref(file, p);
          parameters.set(`${resolved.in}:${resolved.name}`, resolved);
        }
        return {
          method: method.toUpperCase(),
          route,
          id: String(op.operationId ?? `${method}-${route}`),
          summary: String(op.summary ?? ""),
          description: String(op.description ?? ""),
          deprecated: !!op.deprecated,
          parameters: [...parameters.values()],
          body: op.requestBody && deref(file, op.requestBody),
          responses: Object.entries((op.responses ?? {}) as Node).map(
            ([status, response]) =>
              ({ status, ...deref(file, response) }) as Node,
          ),
        };
      }),
  );
}

const escape = (text: unknown) =>
  String(text).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!,
  );
/** Plain text with `code` spans, as in the contracts and the catalogs. */
export const prose = (text: unknown) =>
  escape(text).replace(/`([^`]+)`/g, "<code>$1</code>");

/** Renders schemas compactly; links named schemas of published contracts. */
export class Renderer {
  constructor(
    private locale: Locale,
    private service: Service,
    private labels: { required: string; oneOf: string },
  ) {}

  anchor(file: string, name: string) {
    return `${stem(file)}-${name}`;
  }

  /** Link target for a ref to a component schema of a published contract. */
  private link(file: string, ref: string) {
    const match = /^([^#]*)#\/components\/schemas\/([^/]+)$/.exec(ref);
    if (!match) return undefined;
    const at = match[1] ? join(file, match[1]) : file;
    const contract = contracts.find((c) => c.file === at);
    if (!contract || !contract.spec.components?.schemas?.[match[2]!])
      return undefined;
    const page =
      contract.service === this.service
        ? ""
        : apiPath(this.locale, contract.service);
    return {
      name: match[2]!,
      href: `${page}#${this.anchor(at, match[2]!)}`,
    };
  }

  /** One-line type, e.g. `Quantity[]` or `string (date)`. */
  type(file: string, node: Node | boolean | undefined, depth = 0): string {
    if (node === true || node === undefined) return "any";
    if (node === false) return "never";
    if (depth > 6) return "…";
    if (node.$ref) {
      const link = this.link(file, node.$ref);
      if (link) return `<a href="${link.href}">${escape(link.name)}</a>`;
      const target = resolve(file, node.$ref);
      const name = /\/(?:\$defs|schemas)\/([^/]+)$/.exec(node.$ref)?.[1];
      return name
        ? `<abbr title="${escape(node.$ref)}">${escape(name)}</abbr>`
        : this.type(target.file, target.node, depth + 1);
    }
    let text: string;
    if ("const" in node)
      text = `<code>${escape(JSON.stringify(node.const))}</code>`;
    else if (node.enum)
      text = node.enum
        .map((v: unknown) => `<code>${escape(JSON.stringify(v))}</code>`)
        .join(" | ");
    else if (node.oneOf || node.anyOf)
      text = (node.oneOf ?? node.anyOf)
        .map((n: Node) => this.type(file, n, depth + 1))
        .join(" | ");
    else if (node.allOf)
      text = node.allOf
        .map((n: Node) => this.type(file, n, depth + 1))
        .join(" &amp; ");
    else {
      const types = [node.type ?? (node.properties ? "object" : "any")].flat();
      text = types
        .map((type: string) =>
          type === "array"
            ? `${this.type(file, node.items, depth + 1)}[]`
            : type === "object" &&
                !node.properties &&
                typeof node.additionalProperties === "object"
              ? `map&lt;string, ${this.type(file, node.additionalProperties, depth + 1)}&gt;`
              : escape(type) + (node.format ? ` (${escape(node.format)})` : ""),
        )
        .join(" | ");
    }
    const limits = [
      node.pattern && `pattern ${node.pattern}`,
      node.minLength !== undefined && `min length ${node.minLength}`,
      node.maxLength !== undefined && `max length ${node.maxLength}`,
      node.minimum !== undefined && `≥ ${node.minimum}`,
      node.maximum !== undefined && `≤ ${node.maximum}`,
      node.minItems !== undefined && `min ${node.minItems} items`,
      node.maxItems !== undefined && `max ${node.maxItems} items`,
      node.default !== undefined && `default ${JSON.stringify(node.default)}`,
    ].filter(Boolean);
    return limits.length
      ? `${text} <span class="api-limits">${limits.map(escape).join(", ")}</span>`
      : text;
  }

  /** Inline schemas (not linked ones) expanded into a nested field list. */
  fields(file: string, node: Node | undefined, depth = 0): string {
    if (!node || typeof node !== "object" || depth > 3) return "";
    if (node.$ref && !this.link(file, node.$ref)) {
      const target = resolve(file, node.$ref);
      return this.fields(target.file, target.node, depth);
    }
    if (node.type === "array" || node.items)
      return this.fields(file, node.items, depth);
    const properties: [string, Node][] = [];
    const required = new Set<string>(node.required ?? []);
    for (const part of [node, ...(node.allOf ?? [])]) {
      let at = file;
      let schema = part;
      if (part !== node && part.$ref && !this.link(file, part.$ref)) {
        ({ file: at, node: schema } = resolve(file, part.$ref));
      }
      for (const name of schema.required ?? []) required.add(name);
      for (const [name, value] of Object.entries(schema.properties ?? {}))
        if (!properties.some(([n]) => n === name))
          properties.push([
            name,
            (at === file ? value : { ...(value as Node), _file: at }) as Node,
          ]);
    }
    const variants = node.oneOf ?? node.anyOf;
    const items = properties.map(([name, value]) => {
      const at = value._file ?? file;
      return `<li><code>${escape(name)}</code>${required.has(name) ? ` <span class="api-required">${this.labels.required}</span>` : ""} ${this.type(at, value)}${value.description ? ` — ${prose(value.description)}` : ""}${this.fields(at, value, depth + 1)}</li>`;
    });
    if (variants && !properties.length)
      items.push(
        `<li>${this.labels.oneOf}<ul>${variants
          .map(
            (v: Node) =>
              `<li>${this.type(file, v)}${v.description ? ` — ${prose(v.description)}` : ""}${this.fields(file, v, depth + 1)}</li>`,
          )
          .join("")}</ul></li>`,
      );
    return items.length ? `<ul class="api-fields">${items.join("")}</ul>` : "";
  }
}

export const apiPaths = (locale: Locale) =>
  [undefined, ...services].map((service) => ({
    params: { service },
    props: { locale, service },
  }));
