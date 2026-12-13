import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth, ROLES } from '../../context/AuthContext';
import { UserCheck, ShieldCheck, Building, GraduationCap, ArrowRight, Sparkles } from 'lucide-react';
import {
  AvatarPicker,
  UserAvatar,
  GENDERS,
  getDefaultAvatarId,
  resolveAvatarId,
  getAvatarMeta,
} from '../../components/avatars';

const Register = () => {
  const [selectedRole, setSelectedRole] = useState(ROLES.BMSCE_STUDENT);
  const [gender, setGender] = useState(GENDERS.MALE);
  const [selectedAvatarId, setSelectedAvatarId] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    usn: '',
    department: 'CSE',
    semester: 6,
    collegeName: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleGenderChange = (nextGender) => {
    setGender(nextGender);
    // Clear selected avatar if it belonged to the other gender so skipping defaults cleanly
    if (
      selectedAvatarId &&
      ((nextGender === GENDERS.FEMALE && !selectedAvatarId.startsWith('female-')) ||
        (nextGender === GENDERS.MALE && !selectedAvatarId.startsWith('male-')))
    ) {
      setSelectedAvatarId('');
    }
  };

  const effectiveAvatarId = resolveAvatarId(selectedAvatarId, gender);
  const effectiveMeta = getAvatarMeta(effectiveAvatarId, gender);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    // BMSCE Student Domain Validation
    if (selectedRole === ROLES.BMSCE_STUDENT) {
      if (!formData.email.toLowerCase().endsWith('@bmsce.ac.in')) {
        setError('BMSCE Students must register with their official @bmsce.ac.in email address.');
        return;
      }
      if (!formData.usn.trim()) {
        setError('USN (e.g. 1BM22CS089) is required for BMSCE student verification.');
        return;
      }
    }

    setLoading(true);
    const res = await register({
      ...formData,
      role: selectedRole,
      gender,
      avatarId: selectedAvatarId || getDefaultAvatarId(gender),
    });
    setLoading(false);

    if (res?.success) {
      navigate('/student/dashboard');
    } else {
      setError(res?.message || 'Registration failed.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 space-y-8">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <img src="/bmsce-logo.webp" alt="BMSCE" className="w-14 h-14 object-contain mx-auto filter drop-shadow-md" />
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Create Your CampusNexa Account
        </h1>
        <p className="text-xs text-purple-300">
          Identify your role to unlock appropriate event permissions and tickets
        </p>
      </div>

      {/* Role Selection Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          type="button"
          onClick={() => setSelectedRole(ROLES.BMSCE_STUDENT)}
          className={`p-3 rounded-2xl border text-center transition-all ${
            selectedRole === ROLES.BMSCE_STUDENT
              ? 'bg-purple-700/60 border-fuchsia-400 text-white shadow-lg'
              : 'bg-purple-950/40 border-purple-900/60 text-purple-300 hover:text-white'
          }`}
        >
          <GraduationCap className="w-5 h-5 mx-auto mb-1 text-fuchsia-400" />
          <span className="text-xs font-bold block">BMSCE Student</span>
        </button>

        <button
          type="button"
          onClick={() => setSelectedRole(ROLES.EXTERNAL_STUDENT)}
          className={`p-3 rounded-2xl border text-center transition-all ${
            selectedRole === ROLES.EXTERNAL_STUDENT
              ? 'bg-purple-700/60 border-fuchsia-400 text-white shadow-lg'
              : 'bg-purple-950/40 border-purple-900/60 text-purple-300 hover:text-white'
          }`}
        >
          <Building className="w-5 h-5 mx-auto mb-1 text-blue-400" />
          <span className="text-xs font-bold block">Other College</span>
        </button>

        <button
          type="button"
          onClick={() => setSelectedRole(ROLES.ORGANIZER)}
          className={`p-3 rounded-2xl border text-center transition-all ${
            selectedRole === ROLES.ORGANIZER
              ? 'bg-purple-700/60 border-fuchsia-400 text-white shadow-lg'
              : 'bg-purple-950/40 border-purple-900/60 text-purple-300 hover:text-white'
          }`}
        >
          <UserCheck className="w-5 h-5 mx-auto mb-1 text-amber-400" />
          <span className="text-xs font-bold block">Organizer</span>
        </button>

        <button
          type="button"
          onClick={() => setSelectedRole(ROLES.BMSCE_FACULTY)}
          className={`p-3 rounded-2xl border text-center transition-all ${
            selectedRole === ROLES.BMSCE_FACULTY
              ? 'bg-purple-700/60 border-fuchsia-400 text-white shadow-lg'
              : 'bg-purple-950/40 border-purple-900/60 text-purple-300 hover:text-white'
          }`}
        >
          <ShieldCheck className="w-5 h-5 mx-auto mb-1 text-emerald-400" />
          <span className="text-xs font-bold block">Faculty Member</span>
        </button>
      </div>

      {/* Form Container */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6 border border-purple-600/40">
        
        {error && (
          <p className="text-xs text-red-300 bg-red-950/60 p-3 rounded-xl border border-red-500/40">
            {error}
          </p>
        )}

        <form onSubmit={handleRegister} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-purple-200">Full Name</label>
              <input
                type="text"
                required
                placeholder="e.g., Ananya Rao"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full glass-input px-3 py-2.5 rounded-xl text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-purple-200">
                {selectedRole === ROLES.BMSCE_STUDENT || selectedRole === ROLES.BMSCE_FACULTY
                  ? 'Official BMSCE Email (@bmsce.ac.in)'
                  : 'Email Address (Gmail / Personal)'}
              </label>
              <input
                type="email"
                required
                placeholder={selectedRole === ROLES.BMSCE_STUDENT ? 'studentname@bmsce.ac.in' : 'yourname@gmail.com'}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full glass-input px-3 py-2.5 rounded-xl text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-purple-200">Password</label>
              <input
                type="password"
                required
                placeholder="Minimum 6 characters"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full glass-input px-3 py-2.5 rounded-xl text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-purple-200">Phone Number</label>
              <input
                type="tel"
                required
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full glass-input px-3 py-2.5 rounded-xl text-xs"
              />
            </div>
          </div>

          {/* Gender Selector & Optional Professional Avatar Picker */}
          <div className="space-y-4 pt-3 border-t border-purple-900/50">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <label className="text-xs font-bold text-purple-200 block">Gender</label>
                <p className="text-[11px] text-purple-300/75">
                  Select Female or Male to preview matching student avatars
                </p>
              </div>
              <div className="inline-flex rounded-xl bg-purple-950/70 p-1 border border-purple-800/60 self-start">
                <button
                  type="button"
                  onClick={() => handleGenderChange(GENDERS.FEMALE)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    gender === GENDERS.FEMALE
                      ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow'
                      : 'text-purple-300 hover:text-white'
                  }`}
                >
                  Female
                </button>
                <button
                  type="button"
                  onClick={() => handleGenderChange(GENDERS.MALE)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    gender === GENDERS.MALE
                      ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow'
                      : 'text-purple-300 hover:text-white'
                  }`}
                >
                  Male
                </button>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-purple-950/35 border border-purple-800/40 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <UserAvatar
                    avatarId={effectiveAvatarId}
                    gender={gender}
                    size="md"
                    name={formData.name || effectiveMeta.title}
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
                      <h3 className="text-xs font-bold text-white">
                        Choose Your Avatar <span className="text-purple-300/70 font-normal">(Optional)</span>
                      </h3>
                    </div>
                    <p className="text-[11px] text-purple-300/80">
                      {selectedAvatarId
                        ? `Selected: ${effectiveMeta.title} (${selectedAvatarId})`
                        : `Skip to automatically use default: ${effectiveMeta.title} (${effectiveAvatarId})`}
                    </p>
                  </div>
                </div>
              </div>

              <AvatarPicker
                gender={gender}
                selectedAvatarId={selectedAvatarId}
                onSelectAvatar={(id) =>
                  setSelectedAvatarId((prev) => (prev === id ? '' : id))
                }
                showGenderToggle={false}
                allowClear={true}
                onClear={() => setSelectedAvatarId('')}
              />
            </div>
          </div>

          {/* BMSCE Student Specific Fields */}
          {selectedRole === ROLES.BMSCE_STUDENT && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-purple-900/50">
              <div className="space-y-1">
                <label className="text-xs font-bold text-purple-200">USN</label>
                <input
                  type="text"
                  required
                  placeholder="1BM22CS089"
                  value={formData.usn}
                  onChange={(e) => setFormData({ ...formData, usn: e.target.value.toUpperCase() })}
                  className="w-full glass-input px-3 py-2 rounded-xl text-xs uppercase"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-purple-200">Department</label>
                <select
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="w-full glass-input px-3 py-2 rounded-xl text-xs"
                >
                  <option value="CSE">CSE</option>
                  <option value="ISE">ISE</option>
                  <option value="AIML">AIML</option>
                  <option value="ECE">ECE</option>
                  <option value="EEE">EEE</option>
                  <option value="ME">Mechanical</option>
                  <option value="CV">Civil</option>
                  <option value="BT">Biotechnology</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-purple-200">Semester</label>
                <select
                  value={formData.semester}
                  onChange={(e) => setFormData({ ...formData, semester: Number(e.target.value) })}
                  className="w-full glass-input px-3 py-2 rounded-xl text-xs"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                    <option key={s} value={s}>Sem {s}</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* External Student Fields */}
          {selectedRole === ROLES.EXTERNAL_STUDENT && (
            <div className="space-y-4 pt-2 border-t border-purple-900/50">
              <div className="space-y-1">
                <label className="text-xs font-bold text-purple-200">College / University Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. RV College of Engineering, PES University, NITK"
                  value={formData.collegeName}
                  onChange={(e) => setFormData({ ...formData, collegeName: e.target.value })}
                  className="w-full glass-input px-3 py-2.5 rounded-xl text-xs"
                />
              </div>
              <div className="p-3 bg-purple-950/50 rounded-xl border border-purple-800/40 text-xs text-purple-300 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-fuchsia-400 flex-shrink-0" />
                <span>External students can register for open intercollege events and present their college ID at event check-in.</span>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-bold text-xs bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white shadow-xl shadow-purple-950 transition-all transform active:scale-95"
          >
            <span>{loading ? 'Creating Account...' : 'Complete Registration'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        <div className="text-center text-xs text-purple-300/80 pt-2 border-t border-purple-950">
          <span>Already registered on CampusNexa? </span>
          <Link to="/login" className="font-bold text-fuchsia-400 hover:underline">
            Sign In here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
