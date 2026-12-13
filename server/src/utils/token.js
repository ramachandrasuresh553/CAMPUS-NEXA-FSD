import jwt from 'jsonwebtoken';

export const generateToken = (userId, role) => {
  return jwt.sign(
    { id: userId, role },
    process.env.JWT_SECRET || 'campusnexa_secret_jwt_key_bmsce_2026',
    {
      expiresIn: '30d',
    }
  );
};
