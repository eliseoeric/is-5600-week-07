import mongoose from "mongoose";

export async function connectDatabase() {
  return mongoose.connect(
    process.env.MONGODB_URI ||
      "mongodb://root:example@db:27017/products-db?authSource=admin",
    { serverSelectionTimeoutMS: 10000 }
  );
}
export default mongoose;
