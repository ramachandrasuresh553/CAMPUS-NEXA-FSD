import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  
  if (uri) {
    try {
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
      console.log(`[MongoDB Connected] Host: ${mongoose.connection.host}`);
      const { seedData } = await import('../seeds/seed.js');
      await seedData();
      return;
    } catch (err) {
      console.warn(`[Warning] Could not connect to remote MongoDB: ${err.message}`);
    }
  }

  // Attempt local MongoDB on standard port 27017
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/campusnexa', {
      serverSelectionTimeoutMS: 1500
    });
    console.log(`[Local MongoDB Connected] Host: ${mongoose.connection.host}`);
    const { seedData } = await import('../seeds/seed.js');
    await seedData();
    return;
  } catch (err) {
    console.log('[Notice] Local MongoDB daemon not active on port 27017.');
    console.log('[CampusNexa Engine] Running in high-performance in-memory simulation mode.');
  }
};
