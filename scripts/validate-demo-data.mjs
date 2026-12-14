import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../src/data/demo.ts", import.meta.url), "utf8");
const proposals = new Map();
const proposalLines = source.split(/\r?\n/).filter((line) => line.includes('id: "proposal-'));
for (const line of proposalLines) {
  const match = line.match(/id: "(proposal-[^"]+)".*?status: "([^"]+)"/);
  if (match) proposals.set(match[1], match[2]);
}

const collaborations = source.split(/\r?\n/).filter((line) => line.trimStart().startsWith('["collab-'));
assert.ok(collaborations.length > 0, "seed collaborations should exist");
for (const line of collaborations) {
  const match = line.match(/^\s*\["(collab-[^"]+)",\s*"[^"]+",\s*"(concern-[^"]+)",\s*"(proposal-[^"]+)"/);
  assert.ok(match, `could not parse collaboration seed: ${line}`);
  assert.equal(proposals.get(match[3]), "Accepted", `${match[1]} must reference an Accepted proposal`);
  assert.ok(source.includes(`id: "${match[2]}"`), `${match[1]} must reference an existing concern`);
}

console.log(`Validated ${collaborations.length} seeded collaborations against accepted proposals and existing concerns.`);
