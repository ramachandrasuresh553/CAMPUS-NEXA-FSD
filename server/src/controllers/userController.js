import prisma from '../config/db.js';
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
    const userId = req.user.id;
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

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

    const nextGender =
      gender !== undefined
        ? normalizeGender(gender)
        : avatarId
          ? avatarId.startsWith('female-')
            ? 'FEMALE'
            : 'MALE'
          : normalizeGender(user.gender);

    const nextAvatarId =
      avatarId !== undefined
        ? avatarId
        : gender !== undefined && normalizeGender(user.gender) !== nextGender
          ? resolveAvatarId(null, nextGender)
          : resolveAvatarId(user.avatarId, nextGender);

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        name: name !== undefined && String(name).trim() ? String(name).trim() : user.name,
        phone: phone !== undefined ? String(phone).trim() : user.phone,
        gender: nextGender,
        avatarId: nextAvatarId,
        department: department !== undefined ? department : user.department,
        semester: semester !== undefined ? Number(semester) : user.semester,
        collegeName: collegeName !== undefined ? collegeName : user.collegeName,
      },
    });

    let profile = null;
    if (user.role === ROLES.BMSCE_STUDENT || user.role === ROLES.EXTERNAL_STUDENT) {
      const existingProfile = await prisma.studentProfile.findUnique({
        where: { userId },
      });
      if (existingProfile) {
        profile = await prisma.studentProfile.update({
          where: { userId },
          data: {
            department: department !== undefined ? department : existingProfile.department,
            semester: semester !== undefined ? Number(semester) : existingProfile.semester,
            collegeName: collegeName !== undefined ? collegeName : existingProfile.collegeName,
          },
        });
      }
    } else if (user.role === ROLES.BMSCE_FACULTY || user.role === ROLES.FACULTY_COORDINATOR) {
      const existingFaculty = await prisma.facultyProfile.findUnique({
        where: { userId },
      });
      if (existingFaculty) {
        profile = await prisma.facultyProfile.update({
          where: { userId },
          data: {
            department: department !== undefined ? department : existingFaculty.department,
            designation: designation !== undefined ? designation : existingFaculty.designation,
          },
        });
      }
    }

    res.json({
      success: true,
      message: 'Profile updated successfully.',
      user: {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        phone: updatedUser.phone,
        usn: updatedUser.usn,
        department: updatedUser.department,
        semester: updatedUser.semester,
        collegeName: updatedUser.collegeName,
        gender: updatedUser.gender,
        avatarId: updatedUser.avatarId,
        verificationStatus: updatedUser.verificationStatus,
        isVerified: updatedUser.isVerified,
        profile,
      },
    });
  } catch (err) {
    next(err);
  }
};
