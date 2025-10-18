import mongoose from "mongoose";
import "dotenv/config";

async function test() {
  try {
    await mongoose.connect(process.env.MONGO_URL!);
    console.log("✅ Connected to MongoDB");
    process.exit(0);
  } catch (err) {
    console.error("❌ Connection failed", err);
    process.exit(1);
  }
}

test();
