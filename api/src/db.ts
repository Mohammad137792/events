import mongoose from 'mongoose';

export async function connectToDB(uri?: string) {
  if (!uri) throw new Error('MONGO_URL is not set');
  mongoose.set('strictQuery', true);
  await mongoose.connect(uri, { dbName: 'eventsdb' });
  console.log('[db] connected');
}