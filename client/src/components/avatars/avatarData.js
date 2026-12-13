export const GENDERS = {
  FEMALE: 'FEMALE',
  MALE: 'MALE',
};

export const AVATAR_CATALOG = [
  // 6 Female Student & Professional Avatars
  {
    id: 'female-1',
    gender: GENDERS.FEMALE,
    title: 'Tech Innovator',
    subtitle: 'Smart blazer • Sleek bob • Glasses',
    bgFrom: '#4c1d95',
    bgTo: '#9d174d',
  },
  {
    id: 'female-2',
    gender: GENDERS.FEMALE,
    title: 'Software Developer',
    subtitle: 'Collared shirt • Long straight hair',
    bgFrom: '#312e81',
    bgTo: '#7e22ce',
  },
  {
    id: 'female-3',
    gender: GENDERS.FEMALE,
    title: 'AI & Data Researcher',
    subtitle: 'Structured cardigan • High ponytail • Round frames',
    bgFrom: '#1e3a8a',
    bgTo: '#6d28d9',
  },
  {
    id: 'female-4',
    gender: GENDERS.FEMALE,
    title: 'Campus Lead',
    subtitle: 'Button-down • Campus lanyard • Wavy hair',
    bgFrom: '#581c87',
    bgTo: '#be185d',
  },
  {
    id: 'female-5',
    gender: GENDERS.FEMALE,
    title: 'Product & Design Scholar',
    subtitle: 'Turtleneck & jacket • Neat bun',
    bgFrom: '#0f172a',
    bgTo: '#701a75',
  },
  {
    id: 'female-6',
    gender: GENDERS.FEMALE,
    title: 'Placement Ready',
    subtitle: 'Classic suit jacket • Side-parted hair',
    bgFrom: '#1e1b4b',
    bgTo: '#831843',
  },

  // 6 Male Student & Professional Avatars
  {
    id: 'male-1',
    gender: GENDERS.MALE,
    title: 'Full-Stack Engineer',
    subtitle: 'Collared shirt & blazer • Side-parted hair',
    bgFrom: '#1e1b4b',
    bgTo: '#6d28d9',
  },
  {
    id: 'male-2',
    gender: GENDERS.MALE,
    title: 'Data Scientist',
    subtitle: 'Crew-neck & open jacket • Rectangular glasses',
    bgFrom: '#0f172a',
    bgTo: '#4338ca',
  },
  {
    id: 'male-3',
    gender: GENDERS.MALE,
    title: 'Hackathon Builder',
    subtitle: 'Tailored button-down • Textured crop',
    bgFrom: '#312e81',
    bgTo: '#a21caf',
  },
  {
    id: 'male-4',
    gender: GENDERS.MALE,
    title: 'Club President',
    subtitle: 'Formal shirt & tie • Neat combed hair',
    bgFrom: '#172554',
    bgTo: '#7e22ce',
  },
  {
    id: 'male-5',
    gender: GENDERS.MALE,
    title: 'Engineering Scholar',
    subtitle: 'Structured sweater & collar • Classic frames',
    bgFrom: '#1e293b',
    bgTo: '#5b21b6',
  },
  {
    id: 'male-6',
    gender: GENDERS.MALE,
    title: 'Corporate Ready',
    subtitle: 'Charcoal suit & crisp white shirt',
    bgFrom: '#090d16',
    bgTo: '#4c1d95',
  },
];

export const FEMALE_AVATARS = AVATAR_CATALOG.filter((a) => a.gender === GENDERS.FEMALE);
export const MALE_AVATARS = AVATAR_CATALOG.filter((a) => a.gender === GENDERS.MALE);
export const VALID_AVATAR_IDS = AVATAR_CATALOG.map((a) => a.id);

export const normalizeGender = (gender) =>
  String(gender || '').toUpperCase() === GENDERS.FEMALE ? GENDERS.FEMALE : GENDERS.MALE;

export const getDefaultAvatarId = (gender) =>
  normalizeGender(gender) === GENDERS.FEMALE ? 'female-1' : 'male-1';

export const resolveAvatarId = (avatarId, gender) => {
  if (typeof avatarId === 'string' && VALID_AVATAR_IDS.includes(avatarId)) {
    return avatarId;
  }
  return getDefaultAvatarId(gender);
};

export const getAvatarMeta = (avatarId, gender) => {
  const resolved = resolveAvatarId(avatarId, gender);
  return AVATAR_CATALOG.find((a) => a.id === resolved) || AVATAR_CATALOG[0];
};
