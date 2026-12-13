import prisma from '../config/db.js';

// @desc    Get current student's certificates
// @route   GET /api/certificates/my
// @access  Private
export const getMyCertificates = async (req, res, next) => {
  try {
    const certificates = await prisma.certificate.findMany({
      where: { userId: req.user.id },
      include: {
        event: {
          select: {
            id: true,
            title: true,
            category: true,
            startDate: true,
            endDate: true,
            department: true,
          },
        },
      },
      orderBy: { issuedDate: 'desc' },
    });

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
    const certificate = await prisma.certificate.findUnique({
      where: { certificateId: req.params.certId.toUpperCase() },
      include: {
        event: {
          select: {
            id: true,
            title: true,
            category: true,
            startDate: true,
            endDate: true,
            department: true,
          },
        },
      },
    });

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
        id: certificate.id,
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
    const event = await prisma.event.findUnique({ where: { id: eventId } });

    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    if (event.organizerId !== req.user.id && req.user.role !== 'ADMIN') {
      return res.status(403).json({ success: false, message: 'Not authorized to issue certificates for this event.' });
    }

    let recipients = [];
    if (userIds && userIds.length > 0) {
      recipients = await prisma.user.findMany({
        where: { id: { in: userIds } },
      });
    } else {
      const attendances = await prisma.attendance.findMany({
        where: { eventId, status: 'PRESENT' },
        include: { user: true },
      });
      recipients = attendances.map((a) => a.user);
    }

    const issuedCertificates = [];
    const certType = type || 'PARTICIPATION';

    for (const recipient of recipients) {
      const existing = await prisma.certificate.findFirst({
        where: { eventId, userId: recipient.id, type: certType },
      });
      if (existing) continue;

      const certId = `BMSCE-${event.department || 'CAMPUS'}-${Date.now().toString().slice(-4)}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

      const cert = await prisma.certificate.create({
        data: {
          certificateId: certId,
          eventId: event.id,
          userId: recipient.id,
          type: certType,
          recipientName: recipient.name,
          collegeName: 'BMS College of Engineering',
          eventName: event.title,
          issuedDate: new Date(),
          signatories: [
            { name: 'Dr. Principal', designation: 'Principal, BMSCE' },
            { name: req.user.name, designation: 'Faculty Coordinator / Convener' },
          ],
          verificationUrl: `/verify-certificate?id=${certId}`,
        },
      });

      issuedCertificates.push(cert);

      await prisma.notification.create({
        data: {
          userId: recipient.id,
          title: 'New Certificate Issued! 📜',
          message: `Your ${certType} certificate for "${event.title}" is now available in your dashboard.`,
          type: 'CERTIFICATE',
          link: '/student/certificates',
        },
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
