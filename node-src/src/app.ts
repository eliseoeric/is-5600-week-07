import express from "express";
import { promises as fs } from "fs";
import path from "path";
import api from "./api";
import * as middleware from "./middleware";
import * as Products from "./products";
import db, { connectDatabase } from "./db";

export const app = express();
app.use(middleware.cors);
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));
app.get("/products", api.listProducts);
app.get("/products/:id", api.getProduct);
app.post("/products", api.createProduct);
app.put("/products/:id", api.editProduct);
app.delete("/products/:id", api.deleteProduct);
app.get("/orders", api.listOrders);
app.post("/orders", api.createOrder);
app.use(middleware.notFound);
app.use(middleware.handleError);

export async function seedProducts() {
  const data: Products.ProductFields[] = JSON.parse(
    await fs.readFile(
      path.join(__dirname, "../data/full-products.json"),
      "utf8"
    )
  );
  let created = 0;
  for (const [index, product] of data.entries()) {
    const id =
      (product as Products.ProductFields & { id?: string }).id || product._id;
    if (await Products.get(id)) continue;
    await Products.create({
      ...product,
      _id: id,
      price: product.price ?? (index % 100) + 1,
    });
    created++;
  }
  return created;
}
if (require.main === module) {
  (async () => {
    try {
      await connectDatabase();
      console.log(`Imported ${await seedProducts()} products`);
      const port = Number(process.env.PORT || 3080);
      app.listen(port, "0.0.0.0", () =>
        console.log(`API listening on port ${port}`)
      );
    } catch (error) {
      console.error("API startup failed. Check MongoDB and MONGODB_URI.");
      await db.disconnect();
      process.exitCode = 1;
    }
  })();
}
