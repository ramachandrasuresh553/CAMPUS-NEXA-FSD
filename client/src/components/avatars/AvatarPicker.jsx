import React from 'react';
import { Check } from 'lucide-react';
import AvatarIllustration from './AvatarIllustrations';
import { FEMALE_AVATARS, MALE_AVATARS, GENDERS, normalizeGender } from './avatarData';

const AvatarPicker = ({
  gender = GENDERS.MALE,
  selectedAvatarId,
  onSelectAvatar,
  onGenderChange,
  showGenderToggle = true,
  allowClear = false,
  onClear,
}) => {
  const activeGender = normalizeGender(gender);
  const avatars = activeGender === GENDERS.FEMALE ? FEMALE_AVATARS : MALE_AVATARS;

  return (
    <div className="space-y-4">
      {showGenderToggle && onGenderChange && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-xl bg-purple-950/70 p-1 border border-purple-800/60">
            <button
              type="button"
              onClick={() => onGenderChange(GENDERS.FEMALE)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeGender === GENDERS.FEMALE
                  ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow'
                  : 'text-purple-300 hover:text-white'
              }`}
            >
              Female Avatars (6)
            </button>
            <button
              type="button"
              onClick={() => onGenderChange(GENDERS.MALE)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeGender === GENDERS.MALE
                  ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow'
                  : 'text-purple-300 hover:text-white'
              }`}
            >
              Male Avatars (6)
            </button>
          </div>

          {allowClear && selectedAvatarId && onClear && (
            <button
              type="button"
              onClick={onClear}
              className="text-[11px] font-semibold text-purple-300 hover:text-fuchsia-300 underline"
            >
              Use Default ({activeGender === GENDERS.FEMALE ? 'female-1' : 'male-1'})
            </button>
          )}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {avatars.map((item) => {
          const isSelected = selectedAvatarId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectAvatar(item.id, activeGender)}
              className={`group relative flex flex-col items-center text-center p-3 rounded-2xl border transition-all ${
                isSelected
                  ? 'bg-purple-800/50 border-fuchsia-400 shadow-lg shadow-purple-950/60 ring-2 ring-fuchsia-400/50'
                  : 'bg-purple-950/40 border-purple-800/50 hover:border-purple-500 hover:bg-purple-900/40'
              }`}
            >
              {isSelected && (
                <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-fuchsia-500 text-white flex items-center justify-center shadow">
                  <Check className="w-3 h-3" />
                </span>
              )}
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-purple-400/50 group-hover:border-fuchsia-400 transition-all mb-2">
                <AvatarIllustration avatarId={item.id} gender={item.gender} />
              </div>
              <span className="text-xs font-bold text-white leading-tight">{item.title}</span>
              <span className="text-[10px] text-purple-300/80 mt-0.5 line-clamp-1">
                {item.subtitle}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default AvatarPicker;
