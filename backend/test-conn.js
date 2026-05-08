import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';
dotenv.config();

const uri = "mongodb://HrReferral:uFpnYfDQi7WP4r5D@ac-edw4h4v-shard-00-00.c3c18vd.mongodb.net:27017/modelconnect?ssl=true&authSource=admin";
console.log('Connecting to:', uri?.replace(/:([^@]+)@/, ':****@'));

const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log('Connected successfully to server');
    const db = client.db('modelconnect');
    const collections = await db.listCollections().toArray();
    console.log('Collections:', collections.map(c => c.name));
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await client.close();
  }
}

run();
