import { fileURLToPath } from 'url';
import path from 'path';
import prisma from '../config/db.js';
import { normalizeGender, resolveAvatarId } from '../config/constants.js';

/**
 * Ensures every User record in MySQL has a valid `gender` ("FEMALE" | "MALE")
 * and `avatarId` (`female-1`..`female-6` or `male-1`..`male-6`, defaulting to
 * `female-1` if `gender === "FEMALE"` and `male-1` otherwise).
 */
export const migrateUserAvatars = async () => {
  const users = await prisma.user.findMany({
    select: { id: true, gender: true, avatarId: true },
  });

  let updatedCount = 0;

  for (const user of users) {
    const gender = normalizeGender(user.gender);
    const avatarId = resolveAvatarId(user.avatarId, gender);

    if (user.gender !== gender || user.avatarId !== avatarId) {
      await prisma.user.update({
        where: { id: user.id },
        data: { gender, avatarId },
      });
      updatedCount += 1;
    }
  }

  return { totalUsers: users.length, updatedCount };
};

const isDirectExecution =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectExecution) {
  migrateUserAvatars()
    .then(async (result) => {
      console.log(
        `[Avatar Migration] Checked ${result.totalUsers} MySQL users, updated ${result.updatedCount} records.`
      );
      await prisma.$disconnect();
      process.exit(0);
    })
    .catch(async (err) => {
      console.error('[Avatar Migration Error]:', err);
      await prisma.$disconnect();
      process.exit(1);
    });
}
