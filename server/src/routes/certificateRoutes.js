import express from 'express';
import {
  getMyCertificates,
  verifyCertificate,
  issueCertificates,
} from '../controllers/certificateController.js';
import { protect, authorize } from '../middleware/auth.js';
import { ROLES } from '../config/constants.js';

const router = express.Router();

router.get('/my', protect, getMyCertificates);
router.get('/verify/:certId', verifyCertificate);
router.post(
  '/issue',
  protect,
  authorize(ROLES.ORGANIZER, ROLES.BMSCE_FACULTY, ROLES.FACULTY_COORDINATOR, ROLES.ADMIN),
  issueCertificates
);

export default router;
