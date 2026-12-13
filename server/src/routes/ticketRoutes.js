import express from 'express';
import { getMyTickets, getTicketById } from '../controllers/ticketController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/my', protect, getMyTickets);
router.get('/:id', protect, getTicketById);

export default router;
