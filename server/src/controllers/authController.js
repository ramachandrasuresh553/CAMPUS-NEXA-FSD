import bcrypt from 'bcryptjs';
import prisma from '../config/db.js';
import { generateToken } from '../utils/token.js';
import { ROLES, normalizeGender, resolveAvatarId } from '../config/constants.js';

const formatAuthUser = (user, profile = null) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  phone: user.phone,
  usn: user.usn || profile?.usn || null,
  department: user.department || profile?.department || null,
  semester: user.semester ?? profile?.semester ?? null,
  collegeName: user.collegeName || profile?.collegeName || null,
  gender: normalizeGender(user.gender),
  avatarId: resolveAvatarId(user.avatarId, user.gender),
  verificationStatus: user.verificationStatus,
  isVerified: user.isVerified,
  profile,
});

// @desc    Register a user
// @route   POST /api/auth/register
// @access  Public
export const registerUser = async (req, res, next) => {
  try {
    const {
      name,
      email,
      password,
      role,
      phone,
      usn,
      department,
      semester,
      collegeName,
      facultyId,
      designation,
      gender,
      avatarId,
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and password are required.',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const targetRole = role || ROLES.BMSCE_STUDENT;
    const normalizedUsn = usn ? usn.toUpperCase().trim() : null;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'A user with this email address already exists.',
      });
    }

    let verificationStatus = 'PENDING';
    let isVerified = false;

    if (targetRole === ROLES.BMSCE_STUDENT) {
      if (!normalizedEmail.endsWith('@bmsce.ac.in')) {
        return res.status(400).json({
          success: false,
          message: 'BMSCE Students must register with their official @bmsce.ac.in email address.',
        });
      }
      if (!normalizedUsn) {
        return res.status(400).json({
          success: false,
          message: 'USN is required for BMSCE student registration.',
        });
      }
      const existingUSN = await prisma.studentProfile.findUnique({
        where: { usn: normalizedUsn },
      });
      if (existingUSN) {
        return res.status(400).json({
          success: false,
          message: 'A student profile with this USN already exists.',
        });
      }
      verificationStatus = 'VERIFIED';
      isVerified = true;
    } else if (targetRole === ROLES.BMSCE_FACULTY) {
      if (!normalizedEmail.endsWith('@bmsce.ac.in')) {
        return res.status(400).json({
          success: false,
          message: 'BMSCE Faculty must register with an official @bmsce.ac.in email address.',
        });
      }
      verificationStatus = 'PENDING';
    } else if (targetRole === ROLES.EXTERNAL_STUDENT || targetRole === ROLES.EXTERNAL_GUEST) {
      verificationStatus = 'VERIFIED';
      isVerified = true;
    } else if (targetRole === ROLES.ADMIN || targetRole === ROLES.FACULTY_COORDINATOR) {
      return res.status(403).json({
        success: false,
        message: 'Administrator and Coordinator accounts must be provisioned by System Administration.',
      });
    }

    const normalizedGender = normalizeGender(gender);
    const resolvedAvatarId = resolveAvatarId(avatarId, normalizedGender);
    const hashedPassword = await bcrypt.hash(password, 10);

    const resolvedCollegeName =
      targetRole === ROLES.BMSCE_STUDENT
        ? 'BMS College of Engineering'
        : collegeName || (targetRole === ROLES.EXTERNAL_STUDENT ? 'External University' : 'BMS College of Engineering');

    const { user, profile } = await prisma.$transaction(async (tx) => {
      const createdUser = await tx.user.create({
        data: {
          name: name.trim(),
          email: normalizedEmail,
          password: hashedPassword,
          role: targetRole,
          phone: phone ? phone.trim() : null,
          usn: normalizedUsn,
          department: department || 'General',
          semester: semester ? Number(semester) : null,
          collegeName: resolvedCollegeName,
          gender: normalizedGender,
          avatarId: resolvedAvatarId,
          verificationStatus,
          isVerified,
        },
      });

      let createdProfile = null;
      if (targetRole === ROLES.BMSCE_STUDENT || targetRole === ROLES.EXTERNAL_STUDENT) {
        createdProfile = await tx.studentProfile.create({
          data: {
            userId: createdUser.id,
            usn: normalizedUsn,
            collegeName: resolvedCollegeName,
            department: department || 'General',
            semester: semester ? Number(semester) : 1,
            totalPoints: 10,
            badges: [
              {
                id: 'bmsce_welcome',
                name: 'Campus Pioneer',
                icon: 'Sparkles',
              },
            ],
          },
        });
      } else if (targetRole === ROLES.BMSCE_FACULTY) {
        createdProfile = await tx.facultyProfile.create({
          data: {
            userId: createdUser.id,
            facultyId: facultyId || `FAC-${Date.now().toString().slice(-4)}`,
            department: department || 'CSE',
            designation: designation || 'Assistant Professor',
          },
        });
      }

      return { user: createdUser, profile: createdProfile };
    });

    const token = generateToken(user.id, user.role);

    res.status(201).json({
      success: true,
      message: 'Registration successful!',
      token,
      user: formatAuthUser(user, profile),
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password.',
      });
    }

    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
      include: {
        studentProfile: true,
        facultyProfile: true,
      },
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const profile =
      user.role === ROLES.BMSCE_STUDENT || user.role === ROLES.EXTERNAL_STUDENT
        ? user.studentProfile
        : user.role === ROLES.BMSCE_FACULTY || user.role === ROLES.FACULTY_COORDINATOR
          ? user.facultyProfile
          : null;

    const token = generateToken(user.id, user.role);

    res.json({
      success: true,
      token,
      user: formatAuthUser(user, profile),
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: {
        studentProfile: true,
        facultyProfile: true,
      },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found.',
      });
    }

    const profile =
      user.role === ROLES.BMSCE_STUDENT || user.role === ROLES.EXTERNAL_STUDENT
        ? user.studentProfile
        : user.role === ROLES.BMSCE_FACULTY || user.role === ROLES.FACULTY_COORDINATOR
          ? user.facultyProfile
          : null;

    res.json({
      success: true,
      user: formatAuthUser(user, profile),
    });
  } catch (err) {
    next(err);
  }
};
