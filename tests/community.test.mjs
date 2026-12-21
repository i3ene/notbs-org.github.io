import assert from "node:assert/strict";
import test from "node:test";
import { isPerson, merge } from "../scripts/community.mjs";

const user = (login, id, contributions = 1, type = "User") => ({
  login,
  id,
  type,
  contributions,
  avatar_url: `https://avatars.githubusercontent.com/u/${id}?v=4`,
});

test("bots and agents are not people", () => {
  for (const login of [
    "dependabot[bot]",
    "github-actions",
    "Copilot",
    "claude",
  ])
    assert.equal(isPerson(user(login, 1)), false, login);
  assert.equal(isPerson(user("helper", 2, 1, "Bot")), false);
  assert.equal(isPerson(user("deed-ee", 3)), true);
});

test("contributors, members and sponsors become one list", () => {
  const people = merge([
    [user("a", 1, 2), user("dependabot[bot]", 9, 50)],
    [user("B", 2, 5), user("A", 1, 4)],
    [{ ...user("c", 3), contributions: undefined }],
  ]);
  assert.deepEqual(
    people.map(({ login, contributions }) => [login, contributions]),
    [
      ["a", 6],
      ["B", 5],
      ["c", 0],
    ],
  );
});
