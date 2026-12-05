import cuid from "cuid";
import { Schema, model } from "mongoose";

export interface ProductFields {
  _id: string;
  description?: string;
  alt_description?: string;
  likes: number;
  urls: { regular: string; small: string; thumb: string };
  links: { self: string; html: string };
  user: {
    id: string;
    first_name: string;
    last_name?: string;
    portfolio_url?: string;
    username: string;
  };
  tags: { title: string }[];
  price: number;
}
const Product = model<ProductFields>(
  "Product",
  new Schema<ProductFields>({
    _id: { type: String, default: cuid },
    description: String,
    alt_description: String,
    likes: { type: Number, required: true },
    urls: {
      regular: { type: String, required: true },
      small: { type: String, required: true },
      thumb: { type: String, required: true },
    },
    links: {
      self: { type: String, required: true },
      html: { type: String, required: true },
    },
    user: {
      id: { type: String, required: true },
      first_name: { type: String, required: true },
      last_name: String,
      portfolio_url: String,
      username: { type: String, required: true },
    },
    tags: [{ title: { type: String, required: true } }],
    price: { type: Number, required: true, min: 0 },
  })
);
export async function list({
  offset = 0,
  limit = 25,
  tag,
}: { offset?: number; limit?: number; tag?: string } = {}) {
  if (limit === 0) return [];
  return Product.find(tag ? { "tags.title": tag } : {})
    .sort({ _id: 1 })
    .skip(offset)
    .limit(limit)
    .exec();
}
export async function get(id: string) {
  return Product.findById(id).exec();
}
export async function create(fields: Partial<ProductFields>) {
  return Product.create(fields);
}
export async function edit(id: string, changes: Partial<ProductFields>) {
  const product = await get(id);
  if (!product) return null;
  const { _id, ...editable } = changes;
  product.set(editable);
  return product.save();
}
export async function destroy(id: string) {
  return Product.findByIdAndDelete(id).exec();
}
