import React, { useId } from 'react';
import { getAvatarMeta } from './avatarData';

const AVATAR_STYLES = {
  'female-1': {
    skin: '#e8b496',
    skinShadow: '#d49777',
    hair: '#1f1629',
    hairHighlight: '#3b294d',
    hairStyle: 'bob',
    outfitStyle: 'blazerTop',
    jacketColor: '#312e81',
    jacketShade: '#1e1b4b',
    shirtColor: '#f8fafc',
    glasses: 'subtleRect',
    earrings: false,
    smile: 'confident',
  },
  'female-2': {
    skin: '#d99b78',
    skinShadow: '#bf7f5b',
    hair: '#18111c',
    hairHighlight: '#362640',
    hairStyle: 'longStraight',
    outfitStyle: 'collaredShirt',
    jacketColor: '#7e22ce',
    jacketShade: '#581c87',
    shirtColor: '#ede9fe',
    glasses: 'none',
    earrings: true,
    smile: 'warm',
  },
  'female-3': {
    skin: '#f0c4a8',
    skinShadow: '#d9a484',
    hair: '#2a1b18',
    hairHighlight: '#4a312c',
    hairStyle: 'highPonytail',
    outfitStyle: 'cardigan',
    jacketColor: '#4338ca',
    jacketShade: '#312e81',
    shirtColor: '#f5f3ff',
    glasses: 'round',
    earrings: false,
    smile: 'warm',
  },
  'female-4': {
    skin: '#c98863',
    skinShadow: '#ab6c48',
    hair: '#14101a',
    hairHighlight: '#2e243b',
    hairStyle: 'wavyShoulder',
    outfitStyle: 'lanyardShirt',
    jacketColor: '#a21caf',
    jacketShade: '#701a75',
    shirtColor: '#f8fafc',
    glasses: 'none',
    earrings: true,
    smile: 'confident',
  },
  'female-5': {
    skin: '#e6b89c',
    skinShadow: '#cf9878',
    hair: '#221520',
    hairHighlight: '#422a3f',
    hairStyle: 'neatBun',
    outfitStyle: 'turtleneckJacket',
    jacketColor: '#1e293b',
    jacketShade: '#0f172a',
    shirtColor: '#c084fc',
    glasses: 'none',
    earrings: true,
    smile: 'poised',
  },
  'female-6': {
    skin: '#d49672',
    skinShadow: '#b87956',
    hair: '#18121e',
    hairHighlight: '#362842',
    hairStyle: 'sidePartLong',
    outfitStyle: 'formalSuit',
    jacketColor: '#0f172a',
    jacketShade: '#020617',
    shirtColor: '#ffffff',
    glasses: 'none',
    earrings: true,
    smile: 'poised',
  },
  'male-1': {
    skin: '#dfa482',
    skinShadow: '#c28562',
    hair: '#17121e',
    hairHighlight: '#332842',
    hairStyle: 'sidePartShort',
    outfitStyle: 'blazerShirt',
    jacketColor: '#1e1b4b',
    jacketShade: '#0f172a',
    shirtColor: '#f8fafc',
    glasses: 'none',
    smile: 'confident',
  },
  'male-2': {
    skin: '#eec1a5',
    skinShadow: '#d4a081',
    hair: '#241a18',
    hairHighlight: '#45322e',
    hairStyle: 'neatShort',
    outfitStyle: 'crewOpenJacket',
    jacketColor: '#312e81',
    jacketShade: '#1e1b4b',
    shirtColor: '#e2e8f0',
    glasses: 'rect',
    smile: 'warm',
  },
  'male-3': {
    skin: '#c78864',
    skinShadow: '#a86b49',
    hair: '#141019',
    hairHighlight: '#2f243b',
    hairStyle: 'texturedCrop',
    outfitStyle: 'buttonDown',
    jacketColor: '#6d28d9',
    jacketShade: '#4c1d95',
    shirtColor: '#ddd6fe',
    glasses: 'none',
    smile: 'confident',
  },
  'male-4': {
    skin: '#d99a76',
    skinShadow: '#bc7d59',
    hair: '#1a131f',
    hairHighlight: '#382a42',
    hairStyle: 'combedLeadership',
    outfitStyle: 'shirtTie',
    jacketColor: '#1e293b',
    jacketShade: '#0f172a',
    shirtColor: '#f8fafc',
    glasses: 'none',
    smile: 'poised',
  },
  'male-5': {
    skin: '#e5b394',
    skinShadow: '#ca9372',
    hair: '#211818',
    hairHighlight: '#423030',
    hairStyle: 'scholarShort',
    outfitStyle: 'sweaterCollar',
    jacketColor: '#4c1d95',
    jacketShade: '#2e1065',
    shirtColor: '#f8fafc',
    glasses: 'classic',
    smile: 'warm',
  },
  'male-6': {
    skin: '#cfa082',
    skinShadow: '#b08063',
    hair: '#16121b',
    hairHighlight: '#31283d',
    hairStyle: 'polishedSide',
    outfitStyle: 'corporateSuit',
    jacketColor: '#111827',
    jacketShade: '#030712',
    shirtColor: '#ffffff',
    glasses: 'none',
    smile: 'poised',
  },
};

const renderHairBack = (style) => {
  switch (style.hairStyle) {
    case 'bob':
      return (
        <path
          d="M32 54 C30 30, 44 18, 60 18 C76 18, 90 30, 88 54 L89 72 C85 75, 80 75, 78 72 L78 52 L42 52 L42 72 C40 75, 35 75, 31 72 Z"
          fill={style.hair}
        />
      );
    case 'longStraight':
      return (
        <path
          d="M32 54 C31 28, 44 17, 60 17 C76 17, 89 28, 88 54 L92 104 L76 104 L77 56 L43 56 L44 104 L28 104 Z"
          fill={style.hair}
        />
      );
    case 'highPonytail':
      return (
        <g>
          <path
            d="M66 16 C82 12, 95 24, 92 44 C90 54, 83 60, 77 56 C78 42, 74 28, 64 23 Z"
            fill={style.hair}
          />
          <ellipse cx="66" cy="20" rx="7" ry="4" fill="#c084fc" />
          <circle cx="60" cy="40" r="24" fill={style.hair} />
        </g>
      );
    case 'wavyShoulder':
      return (
        <path
          d="M31 54 C30 28, 43 17, 60 17 C77 17, 90 28, 89 54 C92 66, 88 76, 91 88 C86 92, 79 90, 77 86 L77 55 L43 55 L43 86 C41 90, 34 92, 29 88 C32 76, 28 66, 31 54 Z"
          fill={style.hair}
        />
      );
    case 'neatBun':
      return (
        <g>
          <circle cx="60" cy="17" r="11" fill={style.hair} />
          <path d="M51 17 C54 11, 66 11, 69 17" stroke={style.hairHighlight} strokeWidth="2" fill="none" />
          <circle cx="60" cy="42" r="24" fill={style.hair} />
        </g>
      );
    case 'sidePartLong':
      return (
        <path
          d="M32 52 C31 27, 44 17, 60 17 C76 17, 89 27, 88 52 L90 92 C85 95, 79 94, 77 90 L77 54 L43 54 L43 90 C41 94, 35 95, 30 92 Z"
          fill={style.hair}
        />
      );
    default:
      return null;
  }
};

const renderHairFront = (style) => {
  switch (style.hairStyle) {
    case 'bob':
      return (
        <g>
          <path
            d="M35 45 C36 25, 48 20, 62 20 C75 20, 84 28, 85 45 C80 35, 70 30, 58 31 C48 32, 41 38, 35 45 Z"
            fill={style.hair}
          />
          <path d="M46 25 C54 22, 66 22, 74 26" stroke={style.hairHighlight} strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
      );
    case 'longStraight':
      return (
        <path
          d="M35 46 C36 26, 47 19, 60 19 C73 19, 84 26, 85 46 C78 33, 69 29, 60 28 C51 29, 42 33, 35 46 Z"
          fill={style.hair}
        />
      );
    case 'highPonytail':
      return (
        <path
          d="M36 45 C37 26, 48 20, 60 20 C72 20, 83 26, 84 45 C77 33, 69 29, 60 29 C51 29, 43 33, 36 45 Z"
          fill={style.hair}
        />
      );
    case 'wavyShoulder':
      return (
        <path
          d="M35 47 C36 25, 47 19, 61 19 C75 19, 84 26, 85 47 C79 35, 71 31, 63 31 C53 31, 43 36, 35 47 Z"
          fill={style.hair}
        />
      );
    case 'neatBun':
      return (
        <path
          d="M36 45 C37 26, 48 21, 60 21 C72 21, 83 26, 84 45 C78 35, 69 31, 60 31 C51 31, 42 35, 36 45 Z"
          fill={style.hair}
        />
      );
    case 'sidePartLong':
      return (
        <path
          d="M35 47 C36 25, 46 19, 59 19 C74 19, 84 26, 85 46 C77 34, 67 28, 52 31 C44 33, 39 39, 35 47 Z"
          fill={style.hair}
        />
      );
    case 'sidePartShort':
      return (
        <g>
          <path
            d="M35 46 C34 28, 44 17, 62 17 C76 17, 86 26, 85 46 C82 37, 77 32, 66 30 C54 28, 43 33, 35 46 Z"
            fill={style.hair}
          />
          <path d="M46 23 C56 20, 68 21, 76 25" stroke={style.hairHighlight} strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </g>
      );
    case 'neatShort':
      return (
        <path
          d="M36 45 C35 28, 45 19, 60 19 C75 19, 85 28, 84 45 C81 36, 73 30, 60 30 C47 30, 39 36, 36 45 Z"
          fill={style.hair}
        />
      );
    case 'texturedCrop':
      return (
        <g>
          <path
            d="M35 45 C34 26, 44 17, 60 17 C76 17, 86 26, 85 45 L80 35 L73 37 L66 32 L58 36 L50 32 L43 36 Z"
            fill={style.hair}
          />
          <path d="M47 23 L54 25 L62 22 L71 25" stroke={style.hairHighlight} strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
      );
    case 'combedLeadership':
      return (
        <g>
          <path
            d="M36 46 C35 26, 44 16, 61 16 C77 16, 86 26, 84 46 C81 35, 73 29, 61 28 C48 28, 40 35, 36 46 Z"
            fill={style.hair}
          />
          <path d="M45 22 C54 18, 67 18, 75 23" stroke={style.hairHighlight} strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
      );
    case 'scholarShort':
      return (
        <path
          d="M36 46 C35 27, 45 18, 60 18 C75 18, 85 27, 84 46 C80 36, 72 31, 60 31 C48 31, 40 36, 36 46 Z"
          fill={style.hair}
        />
      );
    case 'polishedSide':
      return (
        <g>
          <path
            d="M36 45 C35 25, 46 16, 63 16 C77 16, 85 25, 84 45 C81 34, 74 28, 62 28 C50 28, 41 34, 36 45 Z"
            fill={style.hair}
          />
          <path d="M48 21 C57 18, 69 19, 76 23" stroke={style.hairHighlight} strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
      );
    default:
      return null;
  }
};

const renderGlasses = (type) => {
  if (type === 'subtleRect') {
    return (
      <g stroke="#e2e8f0" strokeWidth="1.6" fill="rgba(255,255,255,0.08)">
        <rect x="43" y="45" width="14" height="9" rx="3" />
        <rect x="63" y="45" width="14" height="9" rx="3" />
        <line x1="57" y1="49" x2="63" y2="49" />
      </g>
    );
  }
  if (type === 'round') {
    return (
      <g stroke="#f5d0fe" strokeWidth="1.7" fill="rgba(255,255,255,0.08)">
        <circle cx="50" cy="49.5" r="6.5" />
        <circle cx="70" cy="49.5" r="6.5" />
        <line x1="56.5" y1="49.5" x2="63.5" y2="49.5" />
      </g>
    );
  }
  if (type === 'rect') {
    return (
      <g stroke="#cbd5e1" strokeWidth="1.9" fill="rgba(255,255,255,0.09)">
        <rect x="42.5" y="44.5" width="15" height="9.5" rx="2" />
        <rect x="62.5" y="44.5" width="15" height="9.5" rx="2" />
        <line x1="57.5" y1="48.5" x2="62.5" y2="48.5" />
      </g>
    );
  }
  if (type === 'classic') {
    return (
      <g stroke="#e9d5ff" strokeWidth="1.7" fill="rgba(255,255,255,0.08)">
        <rect x="43" y="44.5" width="14.5" height="9.5" rx="3.5" />
        <rect x="62.5" y="44.5" width="14.5" height="9.5" rx="3.5" />
        <line x1="57.5" y1="48.5" x2="62.5" y2="48.5" />
      </g>
    );
  }
  return null;
};

const renderOutfit = (style) => {
  switch (style.outfitStyle) {
    case 'collaredShirt':
      return (
        <g>
          <path d="M22 120 C24 94, 40 84, 60 84 C80 84, 96 94, 98 120 Z" fill={style.jacketColor} />
          <path d="M47 84 L60 98 L73 84 L67 80 L53 80 Z" fill={style.shirtColor} />
          <line x1="60" y1="98" x2="60" y2="120" stroke={style.jacketShade} strokeWidth="1.5" />
        </g>
      );
    case 'lanyardShirt':
      return (
        <g>
          <path d="M22 120 C24 94, 40 84, 60 84 C80 84, 96 94, 98 120 Z" fill={style.shirtColor} />
          <path d="M47 84 L60 98 L73 84 L67 80 L53 80 Z" fill="#e2e8f0" />
          {/* Campus Lead Lanyard */}
          <path d="M44 85 L56 120" stroke={style.jacketColor} strokeWidth="4.5" strokeLinecap="round" />
          <path d="M76 85 L64 120" stroke={style.jacketColor} strokeWidth="4.5" strokeLinecap="round" />
          <rect x="54" y="108" width="12" height="10" rx="2" fill="#f59e0b" />
        </g>
      );
    case 'turtleneckJacket':
      return (
        <g>
          <path d="M22 120 C24 93, 40 84, 60 84 C80 84, 96 93, 98 120 Z" fill={style.jacketColor} />
          <path d="M48 79 L72 79 L70 120 L50 120 Z" fill={style.shirtColor} />
          <path d="M45 84 L52 120 L34 120 Z" fill={style.jacketShade} />
          <path d="M75 84 L68 120 L86 120 Z" fill={style.jacketShade} />
        </g>
      );
    case 'crewOpenJacket':
      return (
        <g>
          <path d="M22 120 C24 93, 40 84, 60 84 C80 84, 96 93, 98 120 Z" fill={style.jacketColor} />
          <path d="M46 84 C52 94, 68 94, 74 84 L71 120 L49 120 Z" fill={style.shirtColor} />
          <path d="M44 84 L51 120" stroke={style.jacketShade} strokeWidth="3" />
          <path d="M76 84 L69 120" stroke={style.jacketShade} strokeWidth="3" />
        </g>
      );
    case 'buttonDown':
      return (
        <g>
          <path d="M22 120 C24 94, 40 84, 60 84 C80 84, 96 94, 98 120 Z" fill={style.jacketColor} />
          <path d="M48 84 L60 95 L72 84 L68 80 L52 80 Z" fill={style.shirtColor} />
          <line x1="60" y1="95" x2="60" y2="120" stroke={style.jacketShade} strokeWidth="1.5" />
          <circle cx="60" cy="102" r="1.2" fill={style.shirtColor} />
          <circle cx="60" cy="110" r="1.2" fill={style.shirtColor} />
        </g>
      );
    case 'shirtTie':
      return (
        <g>
          <path d="M22 120 C24 93, 40 84, 60 84 C80 84, 96 93, 98 120 Z" fill={style.shirtColor} />
          <path d="M47 83 L60 95 L73 83 L68 80 L52 80 Z" fill="#e2e8f0" />
          {/* Leadership Tie */}
          <polygon points="57,91 63,91 65,120 55,120" fill="#7c3aed" />
          <polygon points="56,88 64,88 62,94 58,94" fill="#5b21b6" />
        </g>
      );
    case 'sweaterCollar':
      return (
        <g>
          <path d="M22 120 C24 93, 40 84, 60 84 C80 84, 96 93, 98 120 Z" fill={style.jacketColor} />
          <path d="M46 84 L60 99 L74 84 L69 80 L51 80 Z" fill={style.shirtColor} />
          <path d="M46 84 L60 100 L74 84" fill="none" stroke={style.jacketShade} strokeWidth="2.5" />
        </g>
      );
    default:
      // blazerTop, cardigan, formalSuit, blazerShirt, corporateSuit
      return (
        <g>
          <path d="M22 120 C24 93, 40 84, 60 84 C80 84, 96 93, 98 120 Z" fill={style.jacketColor} />
          <polygon points="48,84 72,84 60,115" fill={style.shirtColor} />
          <polygon points="45,84 53,84 58,116 42,108" fill={style.jacketShade} />
          <polygon points="75,84 67,84 62,116 78,108" fill={style.jacketShade} />
          {(style.outfitStyle === 'corporateSuit' || style.outfitStyle === 'formalSuit') && (
            <polygon points="58,91 62,91 63,115 57,115" fill="#7c3aed" />
          )}
        </g>
      );
  }
};

const AvatarIllustration = ({ avatarId, gender, className = 'w-full h-full' }) => {
  const uid = useId().replace(/:/g, '');
  const meta = getAvatarMeta(avatarId, gender);
  const style = AVATAR_STYLES[meta.id] || AVATAR_STYLES['male-1'];
  const bgGradId = `avatar-bg-${meta.id}-${uid}`;
  const glowGradId = `avatar-glow-${meta.id}-${uid}`;

  return (
    <svg
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={`${meta.title} avatar`}
    >
      <defs>
        <linearGradient id={bgGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={meta.bgFrom} />
          <stop offset="100%" stopColor={meta.bgTo} />
        </linearGradient>
        <radialGradient id={glowGradId} cx="50%" cy="38%" r="55%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Background */}
      <rect width="120" height="120" fill={`url(#${bgGradId})`} />
      <circle cx="60" cy="48" r="52" fill={`url(#${glowGradId})`} />

      {/* Back Hair Layer (for long/ponytail/bun/bob styles) */}
      {renderHairBack(style)}

      {/* Shoulders & Professional Attire */}
      {renderOutfit(style)}

      {/* Neck & Chin Shadow */}
      <path d="M52 72 L68 72 L69 89 C64 93, 56 93, 51 89 Z" fill={style.skinShadow} />
      <path d="M52 72 L68 72 L68 83 C63 86, 57 86, 52 83 Z" fill={style.skin} />

      {/* Ears */}
      <circle cx="38.5" cy="52" r="4.5" fill={style.skinShadow} />
      <circle cx="81.5" cy="52" r="4.5" fill={style.skinShadow} />
      {style.earrings && (
        <g fill="#f5d0fe">
          <circle cx="38.5" cy="56.5" r="1.6" />
          <circle cx="81.5" cy="56.5" r="1.6" />
        </g>
      )}

      {/* Face */}
      <path
        d="M39 48 C39 32, 48 25, 60 25 C72 25, 81 32, 81 48 C81 63, 72 75, 60 75 C48 75, 39 63, 39 48 Z"
        fill={style.skin}
      />

      {/* Subtle Cheek Highlights */}
      <ellipse cx="47" cy="57" rx="4" ry="2.2" fill="#fb7185" fillOpacity="0.18" />
      <ellipse cx="73" cy="57" rx="4" ry="2.2" fill="#fb7185" fillOpacity="0.18" />

      {/* Eyebrows */}
      <path d="M44.5 43.5 Q50 41 55 43" stroke={style.hair} strokeWidth="2.1" strokeLinecap="round" fill="none" />
      <path d="M65 43 Q70 41 75.5 43.5" stroke={style.hair} strokeWidth="2.1" strokeLinecap="round" fill="none" />

      {/* Eyes */}
      <g>
        <ellipse cx="50" cy="49.5" rx="2.6" ry="2.9" fill="#18121e" />
        <ellipse cx="70" cy="49.5" rx="2.6" ry="2.9" fill="#18121e" />
        <circle cx="50.9" cy="48.5" r="0.9" fill="#ffffff" />
        <circle cx="70.9" cy="48.5" r="0.9" fill="#ffffff" />
      </g>

      {/* Nose */}
      <path d="M60 49 L58.5 56.5 Q60 58 62 56.5" stroke={style.skinShadow} strokeWidth="1.6" strokeLinecap="round" fill="none" />

      {/* Expression / Smile */}
      {style.smile === 'warm' ? (
        <path d="M52.5 62.5 Q60 68.5 67.5 62.5" stroke="#88393b" strokeWidth="2" strokeLinecap="round" fill="none" />
      ) : style.smile === 'confident' ? (
        <path d="M53.5 63 Q60 67.5 67 62" stroke="#88393b" strokeWidth="2" strokeLinecap="round" fill="none" />
      ) : (
        <path d="M54 63 Q60 66.5 66 63" stroke="#88393b" strokeWidth="1.9" strokeLinecap="round" fill="none" />
      )}

      {/* Glasses */}
      {renderGlasses(style.glasses)}

      {/* Front Hair Layer */}
      {renderHairFront(style)}
    </svg>
  );
};

export default AvatarIllustration;
