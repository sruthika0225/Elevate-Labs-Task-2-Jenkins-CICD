const test = require("node:test");
const assert = require("node:assert");
const { createServer } = require("node:http");
const app = require("./app");

test("Health check endpoint returns healthy status", async () => {
  const server = createServer(app);

  await new Promise((resolve) => {
    server.listen(0, "127.0.0.1", resolve);
  });

  try {
    const port = server.address().port;
    const response = await fetch(`http://127.0.0.1:${port}/health`);

    assert.strictEqual(response.status, 200);

    const data = await response.json();

    assert.strictEqual(data.status, "healthy");
    assert.strictEqual(data.message, "Application is running");
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) reject(error);
        else resolve();
      });
    });
  }
});
