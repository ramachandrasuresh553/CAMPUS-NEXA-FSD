import User from '../models/User.js';
import StudentProfile from '../models/StudentProfile.js';
import FacultyProfile from '../models/FacultyProfile.js';
import { generateToken } from '../utils/token.js';
import { ROLES, POINTS_SYSTEM, normalizeGender, resolveAvatarId } from '../config/constants.js';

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
      avatarId
    } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'A user with this email address already exists.',
      });
    }

    // Role-specific validation rules
    let verificationStatus = 'PENDING';
    let isVerified = false;

    if (role === ROLES.BMSCE_STUDENT) {
      // Validate BMSCE email domain requirement
      if (!email.toLowerCase().endsWith('@bmsce.ac.in')) {
        return res.status(400).json({
          success: false,
          message: 'BMSCE Students must register with their official @bmsce.ac.in email address.',
        });
      }
      if (!usn) {
        return res.status(400).json({
          success: false,
          message: 'USN is required for BMSCE student registration.',
        });
      }
      // Check duplicate USN
      const existingUSN = await StudentProfile.findOne({ usn: usn.toUpperCase() });
      if (existingUSN) {
        return res.status(400).json({
          success: false,
          message: 'A student profile with this USN already exists.',
        });
      }
      verificationStatus = 'VERIFIED'; // Auto-verify with valid domain or admin check
      isVerified = true;
    } else if (role === ROLES.BMSCE_FACULTY) {
      if (!email.toLowerCase().endsWith('@bmsce.ac.in')) {
        return res.status(400).json({
          success: false,
          message: 'BMSCE Faculty must register with an official @bmsce.ac.in email address.',
        });
      }
      verificationStatus = 'PENDING'; // Requires admin approval
    } else if (role === ROLES.EXTERNAL_STUDENT || role === ROLES.EXTERNAL_GUEST) {
      verificationStatus = 'VERIFIED';
      isVerified = true;
    } else if (role === ROLES.ADMIN || role === ROLES.FACULTY_COORDINATOR) {
      // Privileged roles cannot self-register without admin intervention
      return res.status(403).json({
        success: false,
        message: 'Administrator and Coordinator accounts must be provisioned by System Administration.',
      });
    }

    const normalizedGender = normalizeGender(gender);
    const resolvedAvatarId = resolveAvatarId(avatarId, normalizedGender);

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      role: role || ROLES.BMSCE_STUDENT,
      phone,
      gender: normalizedGender,
      avatarId: resolvedAvatarId,
      verificationStatus,
      isVerified,
    });

    // Create profile based on role
    if (role === ROLES.BMSCE_STUDENT || role === ROLES.EXTERNAL_STUDENT) {
      await StudentProfile.create({
        user: user._id,
        usn: usn ? usn.toUpperCase() : undefined,
        collegeName: role === ROLES.BMSCE_STUDENT ? 'BMS College of Engineering' : (collegeName || 'External University'),
        department: department || 'General',
        semester: semester ? Number(semester) : 1,
        totalPoints: 10, // Welcome signup bonus!
        badges: [{
          id: 'bmsce_welcome',
          name: 'Campus Pioneer',
          icon: 'Sparkles',
        }]
      });
    } else if (role === ROLES.BMSCE_FACULTY) {
      await FacultyProfile.create({
        user: user._id,
        facultyId: facultyId || `FAC-${Date.now().toString().slice(-4)}`,
        department: department || 'CSE',
        designation: designation || 'Assistant Professor',
      });
    }

    const token = generateToken(user._id, user.role);

    res.status(201).json({
      success: true,
      message: 'Registration successful!',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        gender: user.gender,
        avatarId: user.avatarId,
        verificationStatus: user.verificationStatus,
        isVerified: user.isVerified,
      },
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

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    let profile = null;
    if (user.role === ROLES.BMSCE_STUDENT || user.role === ROLES.EXTERNAL_STUDENT) {
      profile = await StudentProfile.findOne({ user: user._id });
    } else if (user.role === ROLES.BMSCE_FACULTY || user.role === ROLES.FACULTY_COORDINATOR) {
      profile = await FacultyProfile.findOne({ user: user._id });
    }

    const token = generateToken(user._id, user.role);

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        verificationStatus: user.verificationStatus,
        isVerified: user.isVerified,
        gender: normalizeGender(user.gender),
        avatarId: resolveAvatarId(user.avatarId, user.gender),
        profile,
      },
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
    const user = await User.findById(req.user.id);
    let profile = null;

    if (user.role === ROLES.BMSCE_STUDENT || user.role === ROLES.EXTERNAL_STUDENT) {
      profile = await StudentProfile.findOne({ user: user._id });
    } else if (user.role === ROLES.BMSCE_FACULTY || user.role === ROLES.FACULTY_COORDINATOR) {
      profile = await FacultyProfile.findOne({ user: user._id });
    }

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        verificationStatus: user.verificationStatus,
        isVerified: user.isVerified,
        gender: normalizeGender(user.gender),
        avatarId: resolveAvatarId(user.avatarId, user.gender),
        profile,
      },
    });
  } catch (err) {
    next(err);
  }
};
