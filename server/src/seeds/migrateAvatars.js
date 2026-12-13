import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import User from '../models/User.js';
import { normalizeGender, resolveAvatarId } from '../config/constants.js';

dotenv.config();

/**
 * Scrubs legacy stored photo fields (`avatar`, `avatarUrl`, `profilePic`) from all
 * User records and assigns a valid `gender` + `avatarId` (`female-1`..`female-6` or
 * `male-1`..`male-6`).
 */
export const migrateUserAvatars = async () => {
  const docs = await User.collection.find({}).toArray();
  let updatedCount = 0;

  for (const doc of docs) {
    const gender = normalizeGender(doc.gender);
    const avatarId = resolveAvatarId(doc.avatarId, gender);
    const hasLegacyFields =
      doc.avatar !== undefined ||
      doc.avatarUrl !== undefined ||
      doc.profilePic !== undefined;
    const needsAvatarUpdate = doc.gender !== gender || doc.avatarId !== avatarId;

    if (hasLegacyFields || needsAvatarUpdate) {
      await User.collection.updateOne(
        { _id: doc._id },
        {
          $set: { gender, avatarId },
          $unset: { avatar: '', avatarUrl: '', profilePic: '' },
        }
      );
      updatedCount += 1;
    }
  }

  return { totalUsers: docs.length, updatedCount };
};

const isDirectExecution =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectExecution) {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/campusnexa';
  mongoose
    .connect(uri, { serverSelectionTimeoutMS: 3000 })
    .then(async () => {
      const result = await migrateUserAvatars();
      console.log(
        `[Avatar Migration] Checked ${result.totalUsers} users, migrated ${result.updatedCount} records.`
      );
      await mongoose.disconnect();
      process.exit(0);
    })
    .catch((err) => {
      console.error('[Avatar Migration] Could not connect to MongoDB:', err.message);
      process.exit(1);
    });
}
