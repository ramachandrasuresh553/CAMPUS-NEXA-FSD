import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import { Sparkles, CheckCircle2, X, Palette } from 'lucide-react';
import {
  UserAvatar,
  AvatarPicker,
  GENDERS,
  normalizeGender,
  resolveAvatarId,
  getDefaultAvatarId,
  getAvatarMeta,
} from '../../components/avatars';

const StudentProfile = () => {
  const { user, updateProfile } = useAuth();
  const [editingAvatar, setEditingAvatar] = useState(false);
  const [pickerGender, setPickerGender] = useState(normalizeGender(user?.gender));
  const [selectedAvatarId, setSelectedAvatarId] = useState(
    resolveAvatarId(user?.avatarId, user?.gender)
  );
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    setPickerGender(normalizeGender(user?.gender));
    setSelectedAvatarId(resolveAvatarId(user?.avatarId, user?.gender));
  }, [user?.gender, user?.avatarId]);

  const handleOpenPicker = () => {
    setPickerGender(normalizeGender(user?.gender));
    setSelectedAvatarId(resolveAvatarId(user?.avatarId, user?.gender));
    setStatusMessage('');
    setEditingAvatar(true);
  };

  const handleGenderTabChange = (nextGender) => {
    setPickerGender(nextGender);
    if (
      (nextGender === GENDERS.FEMALE && !selectedAvatarId.startsWith('female-')) ||
      (nextGender === GENDERS.MALE && !selectedAvatarId.startsWith('male-'))
    ) {
      setSelectedAvatarId(getDefaultAvatarId(nextGender));
    }
  };

  const handleSaveAvatar = async () => {
    setSaving(true);
    setStatusMessage('');
    const res = await updateProfile({
      gender: pickerGender,
      avatarId: selectedAvatarId,
    });
    setSaving(false);

    if (res?.success) {
      const meta = getAvatarMeta(selectedAvatarId, pickerGender);
      setEditingAvatar(false);
      setStatusMessage(`Avatar updated to ${meta.title} (${selectedAvatarId}).`);
    } else {
      setStatusMessage(res?.message || 'Could not update avatar.');
    }
  };

  const currentMeta = getAvatarMeta(user?.avatarId, user?.gender);
  const displayUsn = user?.profile?.usn || user?.usn || '1BM24CS026';
  const displayDept = user?.profile?.department || user?.department || 'Computer Science and Engineering (CSE)';
  const displaySem = user?.profile?.semester || user?.semester || 3;
  const displayCollege = user?.profile?.collegeName || user?.collegeName || 'BMS College of Engineering';
  const displayPoints = user?.profile?.totalPoints ?? user?.points ?? 145;

  return (
    <DashboardLayout title="My Student Profile" subtitle="Academic credentials and engagement portfolio">
      <div className="max-w-4xl mx-auto space-y-6">

        {statusMessage && (
          <div className="p-3.5 rounded-2xl bg-emerald-950/60 border border-emerald-500/50 text-emerald-200 text-xs flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>{statusMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setStatusMessage('')}
              className="text-emerald-300 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Profile Card */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-purple-700/40 space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <UserAvatar
                avatarId={editingAvatar ? selectedAvatarId : user?.avatarId}
                gender={editingAvatar ? pickerGender : user?.gender}
                size="xl"
                name={user?.name}
              />
              <div className="text-center sm:text-left space-y-1">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <h2 className="text-2xl font-bold text-white">{user?.name || 'Ramachandra Naik'}</h2>
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500">
                    Verified Student
                  </span>
                </div>
                <p className="text-xs text-purple-300 font-mono">{user?.email || 'ramachandrasuresh.cs26@bmsce.ac.in'}</p>
                <p className="text-xs text-fuchsia-400 font-semibold">{displayCollege}</p>
                <p className="text-[11px] text-purple-300/80 pt-0.5">
                  Avatar: <span className="text-white font-semibold">{currentMeta.title}</span> ({currentMeta.id})
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={editingAvatar ? () => setEditingAvatar(false) : handleOpenPicker}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white shadow-lg shadow-purple-950 transition-all"
            >
              <Palette className="w-4 h-4" />
              <span>{editingAvatar ? 'Close Avatar Picker' : 'Change Avatar'}</span>
            </button>
          </div>

          {/* Built-in Avatar Selector Panel */}
          {editingAvatar && (
            <div className="p-5 rounded-2xl bg-purple-950/45 border border-purple-700/50 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-purple-900/50 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-fuchsia-400" />
                    <span>Select Your Professional Student Avatar</span>
                  </h3>
                  <p className="text-[11px] text-purple-300/80">
                    Choose from 12 built-in BMSCE student & placement-ready avatars
                  </p>
                </div>
              </div>

              <AvatarPicker
                gender={pickerGender}
                selectedAvatarId={selectedAvatarId}
                onGenderChange={handleGenderTabChange}
                onSelectAvatar={(id, g) => {
                  setSelectedAvatarId(id);
                  setPickerGender(g);
                }}
                showGenderToggle={true}
              />

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-purple-900/50">
                <button
                  type="button"
                  onClick={() => setEditingAvatar(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-purple-200 bg-purple-950 border border-purple-800/60 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleSaveAvatar}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white shadow-lg disabled:opacity-60"
                >
                  {saving ? 'Saving...' : 'Save Avatar'}
                </button>
              </div>
            </div>
          )}

          {/* Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-4 border-t border-purple-900/50 text-xs">
            <div className="p-3.5 rounded-xl bg-purple-950/40 border border-purple-900/40 space-y-1">
              <span className="text-[10px] uppercase font-bold text-purple-400">USN</span>
              <p className="font-mono font-bold text-white">{displayUsn}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-purple-950/40 border border-purple-900/40 space-y-1">
              <span className="text-[10px] uppercase font-bold text-purple-400">Department</span>
              <p className="font-bold text-white">{displayDept}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-purple-950/40 border border-purple-900/40 space-y-1">
              <span className="text-[10px] uppercase font-bold text-purple-400">Semester</span>
              <p className="font-bold text-white">Semester {displaySem}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-purple-950/40 border border-purple-900/40 space-y-1">
              <span className="text-[10px] uppercase font-bold text-purple-400">College</span>
              <p className="font-bold text-white">{displayCollege}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-purple-950/40 border border-purple-900/40 space-y-1">
              <span className="text-[10px] uppercase font-bold text-purple-400">Total Points</span>
              <p className="font-bold text-fuchsia-400">{displayPoints} Points</p>
            </div>
            <div className="p-3.5 rounded-xl bg-purple-950/40 border border-purple-900/40 space-y-1">
              <span className="text-[10px] uppercase font-bold text-purple-400">Account Type</span>
              <p className="font-bold text-purple-200">{user?.role || 'BMSCE Student'}</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default StudentProfile;
