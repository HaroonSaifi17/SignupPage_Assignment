const test = require("node:test");
const assert = require("node:assert/strict");
const express = require("express");
const router = require("./dist/routes/user").default;
const User = require("./dist/models/user").default;

test("signup validates inputs, salts credentials and projects public fields", async t => {
  const saved = [];
  t.mock.method(User.prototype, "save", async function () {
    saved.push(this.password);
  });
  let projection;
  t.mock.method(User, "find", () => ({
    select(fields) {
      projection = fields.split(" ");
      return [];
    },
  }));

  const app = express().use(express.json()).use(router);
  const server = app.listen(0, "127.0.0.1");
  t.after(() => server.close());
  await new Promise(resolve => server.once("listening", resolve));
  const base = "http://127.0.0.1:" + server.address().port;
  const signup = password => fetch(base + "/addUser", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Test", email: "example@example.org", mobileNumber: "0123456789",
      dateOfBirth: "1990-01-01", password,
    }),
  });

  assert.equal((await signup("short")).status, 400);
  assert.equal((await signup("sample-password")).status, 200);
  assert.equal((await signup("sample-password")).status, 200);
  assert.equal(saved.length, 2);
  assert.match(saved[0], /^scrypt:[0-9a-f]{32}:[0-9a-f]{128}$/);
  assert.notEqual(saved[0], saved[1]);
  assert.equal((await fetch(base + "/getUsers")).status, 200);
  assert.deepEqual(projection, ["name", "mobileNumber", "dateOfBirth", "email"]);
});
