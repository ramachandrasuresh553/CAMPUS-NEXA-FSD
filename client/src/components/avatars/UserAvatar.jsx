import React from 'react';
import AvatarIllustration from './AvatarIllustrations';
import { getAvatarMeta } from './avatarData';

const SIZE_CLASSES = {
  xs: 'w-7 h-7',
  sm: 'w-8 h-8',
  md: 'w-11 h-11',
  lg: 'w-16 h-16',
  xl: 'w-28 h-28',
};

const RING_CLASSES = {
  xs: 'border border-purple-400/60',
  sm: 'border border-purple-400',
  md: 'border-2 border-purple-500/60 shadow-md',
  lg: 'border-2 border-fuchsia-400/70 shadow-lg',
  xl: 'border-4 border-fuchsia-500 shadow-2xl',
};

const UserAvatar = ({
  avatarId,
  gender,
  size = 'md',
  className = '',
  showRing = true,
  name,
}) => {
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;
  const ringClass = showRing ? RING_CLASSES[size] || RING_CLASSES.md : '';
  const meta = getAvatarMeta(avatarId, gender);

  return (
    <div
      className={`relative rounded-full overflow-hidden flex-shrink-0 bg-purple-950 ${sizeClass} ${ringClass} ${className}`}
      title={name ? `${name} • ${meta.title}` : meta.title}
    >
      <AvatarIllustration avatarId={meta.id} gender={meta.gender} className="w-full h-full block" />
    </div>
  );
};

export default UserAvatar;
