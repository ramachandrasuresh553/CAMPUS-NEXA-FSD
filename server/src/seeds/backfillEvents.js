import { fileURLToPath } from 'url';
import path from 'path';
import prisma from '../config/db.js';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Safely backfills `startDate`, `endDate`, `registrationDeadline`, `eventDate`,
 * and free/paid flags on existing MySQL Event rows without deleting or resetting
 * any existing records.
 */
export const backfillEvents = async () => {
  const events = await prisma.event.findMany({
    select: {
      id: true,
      title: true,
      eventDate: true,
      startDate: true,
      endDate: true,
      registrationDeadline: true,
      registrationFee: true,
      isFree: true,
      isPaid: true,
      createdAt: true,
    },
  });

  let updatedCount = 0;

  for (const ev of events) {
    const fallbackDate = ev.eventDate ?? ev.startDate ?? ev.createdAt ?? new Date();
    const updateData = {};

    if (!ev.eventDate) {
      updateData.eventDate = ev.startDate ?? fallbackDate;
    }
    if (!ev.startDate) {
      updateData.startDate = ev.eventDate ?? fallbackDate;
    }
    if (!ev.endDate) {
      updateData.endDate = ev.startDate ?? ev.eventDate ?? fallbackDate;
    }
    if (!ev.registrationDeadline) {
      updateData.registrationDeadline = ev.startDate ?? ev.eventDate ?? fallbackDate;
    }

    const hasFee = Number(ev.registrationFee || 0) > 0;
    if (hasFee && (!ev.isPaid || ev.isFree)) {
      updateData.isPaid = true;
      updateData.isFree = false;
    } else if (!hasFee && (ev.isPaid || !ev.isFree)) {
      updateData.isPaid = false;
      updateData.isFree = true;
    }

    if (Object.keys(updateData).length > 0) {
      await prisma.event.update({
        where: { id: ev.id },
        data: updateData,
      });
      updatedCount += 1;
    }
  }

  return { totalEvents: events.length, updatedCount };
};

const isDirectExecution =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectExecution) {
  backfillEvents()
    .then(async (result) => {
      console.log(
        `[Backfill] Checked ${result.totalEvents} Event rows, updated ${result.updatedCount} rows safely.`
      );
      await prisma.$disconnect();
      process.exit(0);
    })
    .catch(async (err) => {
      console.error('[Backfill Error]:', err);
      await prisma.$disconnect();
      process.exit(1);
    });
}
