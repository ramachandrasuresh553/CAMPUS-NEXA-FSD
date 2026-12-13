import Club from '../models/Club.js';
import Event from '../models/Event.js';

// @desc    Get all clubs
// @route   GET /api/clubs
// @access  Public
export const getClubs = async (req, res, next) => {
  try {
    const { category } = req.query;
    let query = { isActive: true };
    if (category && category !== 'All') {
      query.category = category;
    }

    const clubs = await Club.find(query).sort({ membersCount: -1 });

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
    const club = await Club.findById(req.params.id);
    if (!club) {
      return res.status(404).json({ success: false, message: 'Club not found' });
    }

    const events = await Event.find({ clubName: club.name }).sort({ startDate: 1 });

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
    const club = await Club.findById(req.params.id);
    if (!club) {
      return res.status(404).json({ success: false, message: 'Club not found' });
    }

    club.membersCount = (club.membersCount || 0) + 1;
    await club.save();

    res.json({
      success: true,
      message: `You are now a registered member of ${club.name}!`,
      membersCount: club.membersCount,
    });
  } catch (err) {
    next(err);
  }
};
