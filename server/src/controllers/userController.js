import User from '../models/User.js';
import StudentProfile from '../models/StudentProfile.js';
import FacultyProfile from '../models/FacultyProfile.js';
import {
  ROLES,
  VALID_AVATAR_IDS,
  normalizeGender,
  resolveAvatarId,
} from '../config/constants.js';

// @desc    Update current user profile & avatar selection
// @route   PUT /api/users/profile
// @access  Private
export const updateProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id || req.user._id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found.',
      });
    }

    const { name, phone, gender, avatarId, department, semester, collegeName, designation } = req.body;

    if (avatarId !== undefined && !VALID_AVATAR_IDS.includes(avatarId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid avatarId. Choose one of the 12 built-in student avatars (female-1..6 or male-1..6).',
      });
    }

    const nextGender = gender !== undefined
      ? normalizeGender(gender)
      : avatarId
        ? (avatarId.startsWith('female-') ? 'FEMALE' : 'MALE')
        : normalizeGender(user.gender);

    const nextAvatarId = avatarId !== undefined
      ? avatarId
      : gender !== undefined && normalizeGender(user.gender) !== nextGender
        ? resolveAvatarId(null, nextGender)
        : resolveAvatarId(user.avatarId, nextGender);

    if (name !== undefined && String(name).trim()) {
      user.name = String(name).trim();
    }
    if (phone !== undefined) {
      user.phone = String(phone).trim();
    }
    user.gender = nextGender;
    user.avatarId = nextAvatarId;

    await user.save();

    // Ensure any legacy stored photo fields are scrubbed from the MongoDB document
    await User.collection.updateOne(
      { _id: user._id },
      { $unset: { avatar: '', avatarUrl: '', profilePic: '' } }
    );

    let profile = null;
    if (user.role === ROLES.BMSCE_STUDENT || user.role === ROLES.EXTERNAL_STUDENT) {
      profile = await StudentProfile.findOne({ user: user._id });
      if (profile) {
        if (department !== undefined) profile.department = department;
        if (semester !== undefined) profile.semester = Number(semester);
        if (collegeName !== undefined) profile.collegeName = collegeName;
        await profile.save();
      }
    } else if (user.role === ROLES.BMSCE_FACULTY || user.role === ROLES.FACULTY_COORDINATOR) {
      profile = await FacultyProfile.findOne({ user: user._id });
      if (profile) {
        if (department !== undefined) profile.department = department;
        if (designation !== undefined) profile.designation = designation;
        await profile.save();
      }
    }

    res.json({
      success: true,
      message: 'Profile updated successfully.',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        gender: user.gender,
        avatarId: user.avatarId,
        verificationStatus: user.verificationStatus,
        isVerified: user.isVerified,
        profile,
      },
    });
  } catch (err) {
    next(err);
  }
};
