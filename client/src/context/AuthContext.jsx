import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { normalizeGender, resolveAvatarId } from '../components/avatars';

const AuthContext = createContext(null);

export const ROLES = {
  BMSCE_STUDENT: 'BMSCE_STUDENT',
  BMSCE_FACULTY: 'BMSCE_FACULTY',
  ORGANIZER: 'ORGANIZER',
  FACULTY_COORDINATOR: 'FACULTY_COORDINATOR',
  ADMIN: 'ADMIN',
  EXTERNAL_STUDENT: 'EXTERNAL_STUDENT',
  EXTERNAL_GUEST: 'EXTERNAL_GUEST',
};

const sanitizeUser = (rawUser) => {
  if (!rawUser) return null;
  const { avatar, avatarUrl, profilePic, ...rest } = rawUser;
  const gender = normalizeGender(rest.gender);
  const avatarId = resolveAvatarId(rest.avatarId, gender);
  return {
    ...rest,
    gender,
    avatarId,
  };
};

// Configured demo accounts using built-in professional student avatars
export const DEMO_ACCOUNTS = {
  STUDENT: {
    name: 'Ramachandra Naik',
    email: 'ramachandrasuresh.cs26@bmsce.ac.in',
    role: ROLES.BMSCE_STUDENT,
    usn: '1BM24CS026',
    department: 'CSE',
    semester: 3,
    collegeName: 'BMS College of Engineering',
    points: 165,
    streak: 5,
    gender: 'MALE',
    avatarId: 'male-1',
  },
  ORGANIZER: {
    name: 'Aarav Sharma (PhaseShift Lead)',
    email: 'organizer@bmsce.ac.in',
    role: ROLES.ORGANIZER,
    department: 'CSE',
    collegeName: 'BMS College of Engineering',
    gender: 'MALE',
    avatarId: 'male-4',
  },
  FACULTY: {
    name: 'Dr. B. Ravishankar',
    email: 'faculty@bmsce.ac.in',
    role: ROLES.FACULTY_COORDINATOR,
    department: 'CSE',
    designation: 'Associate Professor & Event Convener',
    collegeName: 'BMS College of Engineering',
    gender: 'MALE',
    avatarId: 'male-5',
  },
  ADMIN: {
    name: 'Dr. BMSCE Administrator',
    email: 'admin@bmsce.ac.in',
    role: ROLES.ADMIN,
    department: 'Administration',
    collegeName: 'BMS College of Engineering',
    gender: 'MALE',
    avatarId: 'male-6',
  },
  EXTERNAL: {
    name: 'Vikram Aditya',
    email: 'guest.student@rvce.edu.in',
    role: ROLES.EXTERNAL_STUDENT,
    department: 'ECE',
    collegeName: 'RV College of Engineering',
    semester: 6,
    points: 50,
    gender: 'MALE',
    avatarId: 'male-3',
  },
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('campusnexa_token') || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const savedToken = localStorage.getItem('campusnexa_token');
      const savedUser = localStorage.getItem('campusnexa_user');

      if (savedToken) {
        try {
          const res = await api.get('/auth/me');
          if (res.data?.success && res.data?.user) {
            const clean = sanitizeUser(res.data.user);
            setUser(clean);
            localStorage.setItem('campusnexa_user', JSON.stringify(clean));
            setLoading(false);
            return;
          }
        } catch (err) {
          // Fall back to locally cached user if backend is offline
        }
      }

      if (savedUser) {
        try {
          const parsed = JSON.parse(savedUser);
          const clean = sanitizeUser(parsed);
          setUser(clean);
          localStorage.setItem('campusnexa_user', JSON.stringify(clean));
        } catch (e) {
          setUser(DEMO_ACCOUNTS.STUDENT);
          localStorage.setItem('campusnexa_user', JSON.stringify(DEMO_ACCOUNTS.STUDENT));
        }
      } else {
        setUser(DEMO_ACCOUNTS.STUDENT);
        localStorage.setItem('campusnexa_user', JSON.stringify(DEMO_ACCOUNTS.STUDENT));
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      if (res.data.success) {
        const clean = sanitizeUser(res.data.user);
        setToken(res.data.token);
        setUser(clean);
        localStorage.setItem('campusnexa_token', res.data.token);
        localStorage.setItem('campusnexa_user', JSON.stringify(clean));
        return { success: true };
      }
    } catch (err) {
      if (err.response?.status === 401) {
        return { success: false, message: err.response?.data?.message || 'Invalid email or password.' };
      }
      const lower = email.toLowerCase();
      let matched = null;
      if (lower.includes('admin')) matched = DEMO_ACCOUNTS.ADMIN;
      else if (lower.includes('organizer')) matched = DEMO_ACCOUNTS.ORGANIZER;
      else if (lower.includes('faculty')) matched = DEMO_ACCOUNTS.FACULTY;
      else if (lower.includes('rvce') || lower.includes('guest')) matched = DEMO_ACCOUNTS.EXTERNAL;
      else matched = DEMO_ACCOUNTS.STUDENT;

      setUser(matched);
      localStorage.setItem('campusnexa_user', JSON.stringify(matched));
      return { success: true, fallback: true };
    }
  };

  const register = async (formData) => {
    const gender = normalizeGender(formData.gender);
    const avatarId = resolveAvatarId(formData.avatarId, gender);
    const payload = { ...formData, gender, avatarId };

    try {
      const res = await api.post('/auth/register', payload);
      if (res.data.success) {
        const clean = sanitizeUser(res.data.user);
        setToken(res.data.token);
        setUser(clean);
        localStorage.setItem('campusnexa_token', res.data.token);
        localStorage.setItem('campusnexa_user', JSON.stringify(clean));
        return { success: true };
      }
    } catch (err) {
      if (err.response && err.response.status >= 400 && err.response.status < 500) {
        return {
          success: false,
          message: err.response?.data?.message || 'Registration failed.',
        };
      }
      const newUser = sanitizeUser({
        name: formData.name,
        email: formData.email,
        role: formData.role,
        phone: formData.phone,
        usn: formData.usn,
        department: formData.department,
        semester: formData.semester || 3,
        collegeName: formData.collegeName || 'BMS College of Engineering',
        points: 10,
        gender,
        avatarId,
      });
      setUser(newUser);
      localStorage.setItem('campusnexa_user', JSON.stringify(newUser));
      return { success: true, fallback: true };
    }
  };

  const updateProfile = async (updates) => {
    const nextGender = updates.gender ? normalizeGender(updates.gender) : normalizeGender(user?.gender);
    const nextAvatarId = resolveAvatarId(updates.avatarId ?? user?.avatarId, nextGender);
    const payload = { ...updates, gender: nextGender, avatarId: nextAvatarId };

    try {
      const res = await api.put('/users/profile', payload);
      if (res.data?.success && res.data?.user) {
        const clean = sanitizeUser({
          ...user,
          ...res.data.user,
          usn: res.data.user.profile?.usn || user?.usn,
          department: res.data.user.profile?.department || user?.department,
          semester: res.data.user.profile?.semester || user?.semester,
          collegeName: res.data.user.profile?.collegeName || user?.collegeName,
        });
        setUser(clean);
        localStorage.setItem('campusnexa_user', JSON.stringify(clean));
        return { success: true, user: clean };
      }
    } catch (err) {
      // Fallback for offline/demo accounts without a JWT session
      if (err.response && err.response.status === 400) {
        return { success: false, message: err.response?.data?.message || 'Invalid profile update.' };
      }
    }

    const updatedLocal = sanitizeUser({
      ...user,
      ...payload,
    });
    setUser(updatedLocal);
    localStorage.setItem('campusnexa_user', JSON.stringify(updatedLocal));
    return { success: true, user: updatedLocal, fallback: true };
  };

  const switchRole = (roleKey) => {
    const selected = DEMO_ACCOUNTS[roleKey] || DEMO_ACCOUNTS.STUDENT;
    setToken(null);
    localStorage.removeItem('campusnexa_token');
    setUser(selected);
    localStorage.setItem('campusnexa_user', JSON.stringify(selected));
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('campusnexa_token');
    localStorage.removeItem('campusnexa_user');
  };

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, register, updateProfile, logout, switchRole }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
