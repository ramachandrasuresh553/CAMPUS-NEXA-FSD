import Certificate from '../models/Certificate.js';
import Event from '../models/Event.js';
import User from '../models/User.js';
import Attendance from '../models/Attendance.js';
import Notification from '../models/Notification.js';

// @desc    Get current student's certificates
// @route   GET /api/certificates/my
// @access  Private
export const getMyCertificates = async (req, res, next) => {
  try {
    const certificates = await Certificate.find({ user: req.user.id })
      .populate('event', 'title category startDate endDate department')
      .sort({ issuedDate: -1 });

    res.json({
      success: true,
      count: certificates.length,
      data: certificates,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Public verification of a certificate
// @route   GET /api/certificates/verify/:certId
// @access  Public
export const verifyCertificate = async (req, res, next) => {
  try {
    const certificate = await Certificate.findOne({
      certificateId: req.params.certId.toUpperCase(),
    }).populate('event', 'title category startDate endDate department');

    if (!certificate) {
      return res.status(404).json({
        success: false,
        valid: false,
        message: 'No certificate found with this verification ID.',
      });
    }

    res.json({
      success: true,
      valid: certificate.status === 'VALID',
      certificate: {
        certificateId: certificate.certificateId,
        recipientName: certificate.recipientName,
        eventName: certificate.eventName,
        collegeName: certificate.collegeName,
        type: certificate.type,
        status: certificate.status,
        issuedDate: certificate.issuedDate,
        signatories: certificate.signatories,
        event: certificate.event,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Issue certificates (individual or bulk for event attendees)
// @route   POST /api/certificates/issue
// @access  Private (Organizer, Faculty, Admin)
export const issueCertificates = async (req, res, next) => {
  try {
    const { eventId, type, userIds } = req.body;
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    if (event.organizer.toString() !== req.user.id && req.user.role !== 'ADMIN') {
      return res.status(403).json({ success: false, message: 'Not authorized to issue certificates for this event.' });
    }

    let recipients = [];
    if (userIds && userIds.length > 0) {
      recipients = await User.find({ _id: { $in: userIds } });
    } else {
      // Default: issue to all attendees marked PRESENT
      const attendances = await Attendance.find({ event: eventId, status: 'PRESENT' }).populate('user');
      recipients = attendances.map(a => a.user);
    }

    const issuedCertificates = [];

    for (const recipient of recipients) {
      const existing = await Certificate.findOne({ event: eventId, user: recipient._id, type: type || 'PARTICIPATION' });
      if (existing) continue;

      const certId = `BMSCE-${event.department || 'CAMPUS'}-${Date.now().toString().slice(-4)}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

      const cert = await Certificate.create({
        certificateId: certId,
        event: event._id,
        user: recipient._id,
        type: type || 'PARTICIPATION',
        recipientName: recipient.name,
        collegeName: 'BMS College of Engineering',
        eventName: event.title,
        issuedDate: new Date(),
        signatories: [
          { name: 'Dr. Principal', designation: 'Principal, BMSCE' },
          { name: req.user.name, designation: 'Faculty Coordinator / Convener' },
        ],
        verificationUrl: `/verify-certificate?id=${certId}`,
      });

      issuedCertificates.push(cert);

      await Notification.create({
        user: recipient._id,
        title: 'New Certificate Issued! 📜',
        message: `Your ${type || 'Participation'} certificate for "${event.title}" is now available in your dashboard.`,
        type: 'CERTIFICATE',
        link: '/student/certificates',
      });
    }

    res.status(201).json({
      success: true,
      message: `Issued ${issuedCertificates.length} certificates successfully.`,
      count: issuedCertificates.length,
      certificates: issuedCertificates,
    });
  } catch (err) {
    next(err);
  }
};
