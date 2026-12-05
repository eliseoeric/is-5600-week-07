import cuid from "cuid";
import { Schema, model } from "mongoose";
import * as Products from "./products";
export type OrderStatus = "CREATED" | "PENDING" | "COMPLETED";
export interface OrderFields {
  _id: string;
  buyerEmail: string;
  products: string[];
  status: OrderStatus;
}
const Order = model<OrderFields>(
  "Order",
  new Schema<OrderFields>({
    _id: { type: String, default: cuid },
    buyerEmail: {
      type: String,
      required: true,
      trim: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    products: {
      type: [{ type: String, ref: "Product" }],
      required: true,
      validate: {
        validator: (ids: string[]) => ids.length > 0 && ids.length <= 10000,
        message: "Order must have 1 to 10000 products",
      },
    },
    status: {
      type: String,
      index: true,
      default: "CREATED",
      enum: ["CREATED", "PENDING", "COMPLETED"],
    },
  })
);
export async function list({
  offset = 0,
  limit = 25,
}: { offset?: number; limit?: number } = {}) {
  if (limit === 0) return [];
  return Order.find().sort({ _id: -1 }).skip(offset).limit(limit).exec();
}
export async function get(id: string) {
  return Order.findById(id).populate("products").exec();
}
export async function create(fields: Partial<OrderFields>) {
  if (Array.isArray(fields.products)) {
    const ids = Array.from(new Set(fields.products));
    for (const id of ids) {
      if (!(await Products.get(id)))
        throw Object.assign(new Error("Order contains an unknown product"), {
          status: 400,
        });
    }
  }
  const order = await Order.create(fields);
  return order.populate("products");
}
