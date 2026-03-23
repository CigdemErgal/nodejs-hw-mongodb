import mongoose from 'mongoose';

import { env } from '../utils/env.js';

export const initMongoConnection = async () => {
  const uri = process.env.MONGODB_URI;

  const connectionString =
    uri ||
    `mongodb+srv://${env('MONGODB_USER')}:${env('MONGODB_PASSWORD')}@${env('MONGODB_URL')}/${env('MONGODB_DB')}?retryWrites=true&w=majority&appName=Cluster0`;

  await mongoose.connect(connectionString);
  console.log('Mongo connection successfully established!');
};
