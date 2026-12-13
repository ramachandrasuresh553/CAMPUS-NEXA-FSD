import express from 'express';
import { getClubs, getClubById, joinClub } from '../controllers/clubController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getClubs);
router.get('/:id', getClubById);
router.post('/:id/join', protect, joinClub);

export default router;
