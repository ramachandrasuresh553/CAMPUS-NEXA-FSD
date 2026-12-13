import prisma from '../config/db.js';

// @desc    Get all clubs
// @route   GET /api/clubs
// @access  Public
export const getClubs = async (req, res, next) => {
  try {
    const { category } = req.query;
    const where = { isActive: true };
    if (category && category !== 'All') {
      where.category = category;
    }

    const clubs = await prisma.club.findMany({
      where,
      orderBy: { membersCount: 'desc' },
    });

    res.json({
      success: true,
      count: clubs.length,
      data: clubs,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get club by ID
// @route   GET /api/clubs/:id
// @access  Public
export const getClubById = async (req, res, next) => {
  try {
    const club = await prisma.club.findUnique({
      where: { id: req.params.id },
    });
    if (!club) {
      return res.status(404).json({ success: false, message: 'Club not found' });
    }

    const events = await prisma.event.findMany({
      where: { clubName: club.name },
      orderBy: { startDate: 'asc' },
    });

    res.json({
      success: true,
      data: club,
      events,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Join club / toggle membership
// @route   POST /api/clubs/:id/join
// @access  Private
export const joinClub = async (req, res, next) => {
  try {
    const club = await prisma.club.findUnique({
      where: { id: req.params.id },
    });
    if (!club) {
      return res.status(404).json({ success: false, message: 'Club not found' });
    }

    const updated = await prisma.club.update({
      where: { id: req.params.id },
      data: { membersCount: { increment: 1 } },
    });

    res.json({
      success: true,
      message: `You are now a registered member of ${updated.name}!`,
      membersCount: updated.membersCount,
    });
  } catch (err) {
    next(err);
  }
};
