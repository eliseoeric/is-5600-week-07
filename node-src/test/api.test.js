const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const { MongoMemoryServer } = require("mongodb-memory-server");
const { app, seedProducts } = require("../dist/app");
const { default: db, connectDatabase } = require("../dist/db");
let mongo, server, base, dbPath;
async function request(route, method = "GET", data) {
  const response = await fetch(base + route, {
    method,
    headers: { "Content-Type": "application/json" },
    body: data === undefined ? undefined : JSON.stringify(data),
  });
  return { status: response.status, data: await response.json() };
}
before(async () => {
  dbPath = await fs.mkdtemp(path.join(process.cwd(), ".mongo-test-"));
  mongo = await MongoMemoryServer.create({
    instance: { dbPath, args: ["--nounixsocket"] },
  });
  process.env.MONGODB_URI = mongo.getUri("lab07-test");
  await connectDatabase();
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(async () => {
  if (server) await new Promise((resolve) => server.close(resolve));
  await db.disconnect();
  if (mongo) await mongo.stop();
  if (dbPath) await fs.rm(dbPath, { recursive: true, force: true });
});
test("seeds real MongoDB and pages and filters products", async () => {
  assert.equal(await seedProducts(), 346);
  assert.equal(await seedProducts(), 0);
  const first = await request("/products?limit=11&offset=0");
  const next = await request("/products?limit=11&offset=10");
  assert.equal(first.status, 200);
  assert.equal(first.data.length, 11);
  assert.equal(first.data[10]._id, next.data[0]._id);
  const filtered = await request("/products?tag=texture&limit=11");
  assert.ok(filtered.data.length > 0);
  assert.ok(
    filtered.data.every((p) => p.tags.some((t) => t.title === "texture"))
  );
  const detail = await request("/products/" + first.data[0]._id);
  assert.equal(detail.data.price, first.data[0].price);
  assert.equal((await request("/products/missing")).status, 404);
  assert.equal((await request("/products?offset=-1")).status, 400);
});
test("creates persistent orders retaining repeated product IDs as quantities", async () => {
  const products = (await request("/products?limit=2")).data;
  const ids = [products[0]._id, products[0]._id, products[1]._id];
  const order = await request("/orders", "POST", {
    buyerEmail: "student@example.com",
    products: ids,
    status: "PENDING",
  });
  assert.equal(order.status, 200);
  assert.equal(order.data.products.length, 3);
  await db.disconnect();
  await connectDatabase();
  const orders = (await request("/orders?offset=0&limit=26")).data;
  assert.equal(orders[0]._id, order.data._id);
  assert.deepEqual(orders[0].products, ids);
  assert.equal(
    (
      await request("/orders", "POST", {
        buyerEmail: "x@y.com",
        products: [],
        status: "PENDING",
      })
    ).status,
    400
  );
  assert.equal(
    (
      await request("/orders", "POST", {
        buyerEmail: "x@y.com",
        products: ["missing"],
      })
    ).status,
    400
  );
  assert.equal(
    (await request("/orders", "POST", { buyerEmail: "invalid", products: ids }))
      .status,
    400
  );
});
