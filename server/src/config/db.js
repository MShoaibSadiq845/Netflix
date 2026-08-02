import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
        dbName: 'streaming_platform',
      family: 4, // IPv4 force karta hai
      serverSelectionTimeoutMS: 5000 // 5 seconds timeout before throwing error
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;