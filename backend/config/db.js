import mongoose from "mongoose";

const connectDB = async () => {
  const rawMongoUri = process.env.MONGO_URI;
  const mongoPassword = process.env.MONGO_PASSWORD;
  let mongoUri = rawMongoUri;

  if (!rawMongoUri) {
    throw new Error("MONGO_URI is missing. Add it in backend/.env.");
  }

  if (mongoUri.includes("<password>")) {
    if (!mongoPassword) {
      throw new Error("MONGO_PASSWORD is missing. Add it in backend/.env.");
    }

    mongoUri = mongoUri.replace("<password>", encodeURIComponent(mongoPassword));
  }

  await mongoose.connect(mongoUri);
  console.log("MongoDB connected");
};

export default connectDB;
