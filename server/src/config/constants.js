export const ROLES = {
  BMSCE_STUDENT: 'BMSCE_STUDENT',
  BMSCE_FACULTY: 'BMSCE_FACULTY',
  ORGANIZER: 'ORGANIZER',
  FACULTY_COORDINATOR: 'FACULTY_COORDINATOR',
  ADMIN: 'ADMIN',
  EXTERNAL_STUDENT: 'EXTERNAL_STUDENT',
  EXTERNAL_GUEST: 'EXTERNAL_GUEST'
};

export const BMSCE_DEPARTMENTS = [
  { code: 'CSE', name: 'Computer Science and Engineering', type: 'Engineering' },
  { code: 'ISE', name: 'Information Science and Engineering', type: 'Engineering' },
  { code: 'AIML', name: 'Artificial Intelligence & Machine Learning', type: 'Engineering' },
  { code: 'ECE', name: 'Electronics and Communication Engineering', type: 'Engineering' },
  { code: 'EEE', name: 'Electrical and Electronics Engineering', type: 'Engineering' },
  { code: 'ME', name: 'Mechanical Engineering', type: 'Engineering' },
  { code: 'CV', name: 'Civil Engineering', type: 'Engineering' },
  { code: 'BT', name: 'Biotechnology', type: 'Engineering' },
  { code: 'CH', name: 'Chemical Engineering', type: 'Engineering' },
  { code: 'ETE', name: 'Electronics and Telecommunication', type: 'Engineering' },
  { code: 'EIE', name: 'Electronics and Instrumentation', type: 'Engineering' },
  { code: 'MBA', name: 'Management Studies (MBA)', type: 'Management' },
  { code: 'MCA', name: 'Computer Applications (MCA)', type: 'Computer Applications' }
];

export const EVENT_CATEGORIES = [
  'Technical Events',
  'Cultural Events',
  'Sports and Fitness',
  'Academic Events',
  'Social and Community Events',
  'College Festivals',
  'Hackathons',
  'Competitions',
  'Club Activities',
  'Open Intercollege Events'
];

export const POINTS_SYSTEM = {
  ATTEND_WORKSHOP: 10,
  PARTICIPATE_TECHNICAL: 20,
  PARTICIPATE_HACKATHON: 30,
  WIN_COMPETITION: 50,
  VOLUNTEER: 20,
  PARTICIPATE_CULTURAL_FEST: 15,
  COMPLETE_FEEDBACK: 5,
  ORGANIZER_HOST: 40
};

export const GENDERS = {
  FEMALE: 'FEMALE',
  MALE: 'MALE',
};

export const VALID_AVATAR_IDS = [
  'female-1',
  'female-2',
  'female-3',
  'female-4',
  'female-5',
  'female-6',
  'male-1',
  'male-2',
  'male-3',
  'male-4',
  'male-5',
  'male-6',
];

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
