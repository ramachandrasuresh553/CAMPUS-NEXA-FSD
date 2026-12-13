import prisma from '../config/db.js';

// @desc    Get current student's points & engagement summary
// @route   GET /api/points/my
// @access  Private
export const getMyPointsSummary = async (req, res, next) => {
  try {
    const profile = await prisma.studentProfile.findUnique({
      where: { userId: req.user.id },
    });

    if (!profile) {
      return res.status(404).json({ success: false, message: 'Student profile not found.' });
    }

    const history = await prisma.points.findMany({
      where: { userId: req.user.id },
      include: {
        event: {
          select: { id: true, title: true, category: true },
        },
      },
      orderBy: { awardedAt: 'desc' },
    });

    const higherCount = await prisma.studentProfile.count({
      where: { totalPoints: { gt: profile.totalPoints } },
    });
    const rank = higherCount + 1;

    const deptHigher = await prisma.studentProfile.count({
      where: {
        department: profile.department,
        totalPoints: { gt: profile.totalPoints },
      },
    });
    const departmentRank = deptHigher + 1;

    res.json({
      success: true,
      data: {
        totalPoints: profile.totalPoints,
        rank,
        departmentRank,
        streak: profile.streak || 1,
        badges: profile.badges || [],
        history,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get College Leaderboard
// @route   GET /api/points/leaderboard
// @access  Public
export const getLeaderboard = async (req, res, next) => {
  try {
    const { department, semester, limit = 20 } = req.query;

    const where = {};
    if (department && department !== 'All') {
      where.department = department;
    }
    if (semester && semester !== 'All') {
      where.semester = Number(semester);
    }

    const leaders = await prisma.studentProfile.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            gender: true,
            avatarId: true,
            role: true,
          },
        },
      },
      orderBy: { totalPoints: 'desc' },
      take: Number(limit),
    });

    res.json({
      success: true,
      count: leaders.length,
      data: leaders.map((leader, index) => ({
        rank: index + 1,
        id: leader.id,
        user: leader.user,
        usn: leader.usn,
        collegeName: leader.collegeName,
        department: leader.department,
        semester: leader.semester,
        totalPoints: leader.totalPoints,
        badgesCount: Array.isArray(leader.badges) ? leader.badges.length : 0,
      })),
    });
  } catch (err) {
    next(err);
  }
};
