import mongoose from "mongoose";

const connectDB = async () => {
   mongoose.connection.on("connected", () => {
      console.log("MongoDB connected successfully");
   });

   mongoose.connection.on("error", (err) => {
      console.error("MongoDB connection error:", err.message || err);
   });

   try {
      const rawUri = process.env.MONGODB_URI || "";
      const uri = rawUri.trim().replace(/^"(.*)"$/, "$1");
      if (!uri) throw new Error("MONGODB_URI is not set in environment");

      await mongoose.connect(uri, { dbName: process.env.MONGODB_DB || "Menu" });
   } catch (err) {
      console.error("Failed to connect to MongoDB:", err);
      process.exit(1);
   }
};

export default connectDB;