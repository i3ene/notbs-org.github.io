// Refreshes the core star count and the contributor list shown on the website.
// Runs at build time only; visitors load the avatars from this site, not from GitHub.
// On any required request failing, the committed data stays as it is.
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const org = "notbs-org";
const api = "https://api.github.com";
const repos = ["core", "ui", "platform", "sdk", "notbs-org.github.io"];
export const dataFile = new URL("../src/community.json", import.meta.url);
export const avatarDir = new URL("../public/community/", import.meta.url);

// Automation and AI coding agents are not listed as people.
const bots =
  /\[bot\]$|^(dependabot(-preview)?|github-actions|copilot|claude|renovate|web-flow)$/i;
export const isPerson = (actor) =>
  ["User", "Organization"].includes(actor?.type) &&
  typeof actor.login === "string" &&
  /^[a-z\d](?:[a-z\d-]{0,38})$/i.test(actor.login) &&
  !bots.test(actor.login) &&
  Number.isSafeInteger(actor.id);

/** One list, deduplicated by login; most contributions first. */
export function merge(groups) {
  const people = new Map();
  for (const actor of groups.flat()) {
    if (!isPerson(actor)) continue;
    const key = actor.login.toLowerCase();
    const known = people.get(key);
    if (known) known.contributions += actor.contributions ?? 0;
    else
      people.set(key, {
        id: actor.id,
        login: actor.login,
        avatar_url: actor.avatar_url,
        contributions: actor.contributions ?? 0,
      });
  }
  return [...people.values()].sort(
    (a, b) =>
      b.contributions - a.contributions || a.login.localeCompare(b.login),
  );
}

function client(token) {
  return async (url, body) => {
    const response = await fetch(url, {
      method: body ? "POST" : "GET",
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body && JSON.stringify(body),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok)
      throw new Error(`${new URL(url).pathname}: HTTP ${response.status}`);
    return response;
  };
}

const json = async (send, path) => (await send(`${api}${path}`)).json();

async function sponsors(send) {
  const { data, errors } = await (
    await send(`${api}/graphql`, {
      query: `query($org:String!){organization(login:$org){sponsorshipsAsMaintainer(first:100,activeOnly:true){nodes{sponsorEntity{__typename ... on User{login databaseId avatarUrl} ... on Organization{login databaseId avatarUrl}}}}}}`,
      variables: { org },
    })
  ).json();
  if (errors?.length) throw new Error(errors[0].message);
  return data.organization.sponsorshipsAsMaintainer.nodes.map(
    ({ sponsorEntity: s }) => ({
      type: s.__typename,
      login: s.login,
      id: s.databaseId,
      avatar_url: s.avatarUrl,
    }),
  );
}

export async function collect(send, token) {
  const core = await json(send, `/repos/${org}/core`);
  if (!Number.isSafeInteger(core.stargazers_count))
    throw new Error("star count missing");
  const groups = [];
  for (const repo of repos)
    groups.push(
      await json(send, `/repos/${org}/${repo}/contributors?per_page=100`),
    );
  // Optional sources: skip them when the API does not answer.
  const optional = [
    [
      "public members",
      () => json(send, `/orgs/${org}/public_members?per_page=100`),
    ],
    ["sponsors", () => (token ? sponsors(send) : [])],
  ];
  let sponsorsRead = false;
  for (const [label, read] of optional) {
    try {
      groups.push(await read());
      if (label === "sponsors") sponsorsRead = Boolean(token);
    } catch (error) {
      console.warn(`Skipping ${label}: ${error.message}`);
    }
  }
  return { stars: core.stargazers_count, people: merge(groups), sponsorsRead };
}

const types = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/gif": "gif",
  "image/webp": "webp",
};

async function avatar(send, person) {
  const url = new URL(person.avatar_url);
  if (url.hostname !== "avatars.githubusercontent.com")
    throw new Error(`unexpected avatar host for ${person.login}`);
  url.searchParams.set("s", "64");
  const response = await send(url.href);
  const ext = types[response.headers.get("content-type")?.split(";")[0]];
  if (!ext) throw new Error(`unexpected avatar type for ${person.login}`);
  return {
    name: `${person.id}.${ext}`,
    bytes: Buffer.from(await response.arrayBuffer()),
  };
}

export async function refresh(send, token, now = new Date()) {
  const { stars, people, sponsorsRead } = await collect(send, token);
  const files = [];
  for (const person of people) files.push(await avatar(send, person));
  await mkdir(avatarDir, { recursive: true });
  for (const { name, bytes } of files)
    await writeFile(new URL(name, avatarDir), bytes);
  const keep = new Set(files.map(({ name }) => name));
  for (const name of await readdir(avatarDir))
    if (!keep.has(name)) await rm(new URL(name, avatarDir));
  const data = {
    updated: now.toISOString(),
    stars,
    people: people.map(({ login }, index) => ({
      login,
      avatar: `/community/${files[index].name}`,
    })),
  };
  await writeFile(dataFile, `${JSON.stringify(data, null, 2)}\n`);
  return { ...data, sponsorsRead };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const token = process.env.GITHUB_TOKEN;
  try {
    const data = await refresh(client(token), token);
    console.log(
      `Community: ${data.stars} stars, ${data.people.length} contributors, sponsors ${data.sponsorsRead ? "read" : "not read"}`,
    );
  } catch (error) {
    // Keep the committed data; a missing refresh must not stop the deployment.
    console.warn(`Community data not refreshed: ${error.message}`);
  }
}
