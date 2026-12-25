import assert from "node:assert";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const client = new Client({ name: "test", version: "1.0.0" });
before(() => client.connect(new StdioClientTransport({ command: process.execPath, args: [fileURLToPath(new URL("../src/cli.js", import.meta.url))] })));
after(() => client.close());

const call = async (name, args) => {
  const result = await client.callTool({ name, arguments: args });
  return { text: result.content[0].text, failed: Boolean(result.isError) };
};

test("offers its six tools", async () => {
  const { tools } = await client.listTools();
  assert.deepStrictEqual(tools.map((t) => t.name).sort(), ["chart_guide", "create_avatar", "create_chart", "get_icon", "list_avatar_styles", "search_icons"]);
});

test("finds and returns icons", async () => {
  assert.strictEqual(JSON.parse((await call("search_icons", { query: "touch id" })).text)[0].name, "fingerprint");
  assert.match((await call("get_icon", { name: "bell", size: 32 })).text, /^<svg[^>]*width="32"/);
  assert.match((await call("get_icon", { name: "bell", format: "react", color: "red" })).text, /<BellIcon size=\{24\} color="red" \/>/);
});

test("creates avatars", async () => {
  assert.ok(JSON.parse((await call("list_avatar_styles", {})).text).includes("ink"));
  assert.ok(JSON.parse((await call("list_avatar_styles", { style: "ink" })).text).hair.length > 5);
  assert.match((await call("create_avatar", { seed: "sam", style: "candy" })).text, /^<svg/);
  assert.match((await call("create_avatar", { seed: "sam", format: "react" })).text, /<Avatar seed=\{"sam"\}/);
});

test("bad input comes back as a readable error, and the server keeps running", async () => {
  for (const [name, args] of [["get_icon", { name: "nope" }], ["get_icon", { name: "bell", color: '"><script>' }],
    ["create_avatar", { seed: "x", style: "nope" }], ["create_avatar", { seed: "x", background: '"/><script>' }],
    ["list_avatar_styles", { style: "constructor" }], ["get_icon", { name: "bell", size: -1 }]]) {
    assert.ok((await call(name, args)).failed, `${name} ${JSON.stringify(args)}`);
  }
  assert.match((await call("get_icon", { name: "home" })).text, /^<svg/);
});

test("draws charts, and says what to correct", async () => {
  assert.match((await call("chart_guide", {})).text, /^# firchart/);
  assert.match((await call("create_chart", { spec: { type: "donut", data: { Pro: 46, Team: 28 } } })).text, /^<svg/);
  const bad = await call("create_chart", { spec: { type: "pie", data: [1] } });
  assert.ok(bad.failed);
  assert.match(bad.text, /unknown chart type "pie"/);
});
