import StudentProfile from '../models/StudentProfile.js';
import PointsTransaction from '../models/PointsTransaction.js';
import User from '../models/User.js';

// @desc    Get current student's points & engagement summary
// @route   GET /api/points/my
// @access  Private
export const getMyPointsSummary = async (req, res, next) => {
  try {
    const profile = await StudentProfile.findOne({ user: req.user.id });
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Student profile not found.' });
    }

    const history = await PointsTransaction.find({ user: req.user.id })
      .populate('event', 'title category')
      .sort({ awardedAt: -1 });

    // Calculate leaderboard rank across college
    const higherCount = await StudentProfile.countDocuments({
      totalPoints: { $gt: profile.totalPoints },
    });
    const rank = higherCount + 1;

    // Calculate department rank
    const deptHigher = await StudentProfile.countDocuments({
      department: profile.department,
      totalPoints: { $gt: profile.totalPoints },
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

    let match = {};
    if (department && department !== 'All') {
      match.department = department;
    }
    if (semester && semester !== 'All') {
      match.semester = Number(semester);
    }

    const leaders = await StudentProfile.find(match)
      .populate('user', 'name email gender avatarId role')
      .sort({ totalPoints: -1 })
      .limit(Number(limit));

    res.json({
      success: true,
      count: leaders.length,
      data: leaders.map((leader, index) => ({
        rank: index + 1,
        id: leader._id,
        user: leader.user,
        usn: leader.usn,
        collegeName: leader.collegeName,
        department: leader.department,
        semester: leader.semester,
        totalPoints: leader.totalPoints,
        badgesCount: leader.badges ? leader.badges.length : 0,
      })),
    });
  } catch (err) {
    next(err);
  }
};
