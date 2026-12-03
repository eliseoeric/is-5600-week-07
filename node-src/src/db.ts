import mongoose, { Document as MongooseDocument } from 'mongoose';

// Extend mongoose.Document to include any additional properties
export interface Document extends MongooseDocument {
  [key: string]: any;
}

/**
 * In this example we are connecting to a local MongoDB instance. This instance is running via docker-compose in our GitHub Codespaces environment.
 * In a real-world application, you would want to use a cloud-based MongoDB service like MongoDB Atlas.
 */
// Codespaces uses the Docker hostname "db". On your own PC, MongoDB listens on localhost.
const mongoUri = process.env.MONGODB_URI
  || (process.env.CODESPACES
    ? 'mongodb://root:example@db:27017/?authSource=admin'
    : 'mongodb://127.0.0.1:27017/products-db');

mongoose.connect(
  mongoUri,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true
  }
);

export const model = mongoose.model.bind(mongoose);
export const Schema = mongoose.Schema;
export default mongoose;
