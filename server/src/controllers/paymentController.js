import crypto from 'crypto';
import prisma from '../config/db.js';
import { generateTicketQR } from '../utils/generateQR.js';

// @desc    Initiate payment order
// @route   POST /api/payments/create-order
// @access  Private
export const createPaymentOrder = async (req, res, next) => {
  try {
    const { registrationId } = req.body;
    const registration = await prisma.registration.findUnique({
      where: { id: registrationId },
      include: { event: true },
    });

    if (!registration) {
      return res.status(404).json({ success: false, message: 'Registration not found' });
    }

    const event = registration.event;
    if (!event.isPaid && event.isFree) {
      return res.status(400).json({ success: false, message: 'This event is free of charge.' });
    }

    const amount = event.registrationFee;
    const orderId = `order_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`;

    const payment = await prisma.payment.create({
      data: {
        transactionId: `TXN-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
        eventId: event.id,
        userId: req.user.id,
        registrationId: registration.id,
        amount,
        currency: 'INR',
        paymentGateway: 'RAZORPAY',
        gatewayOrderId: orderId,
        status: 'PENDING',
      },
    });

    res.json({
      success: true,
      order: {
        id: orderId,
        amount: amount * 100,
        currency: 'INR',
        paymentId: payment.id,
        eventTitle: event.title,
        key: process.env.RAZORPAY_KEY_ID || 'rzp_test_bmsce_campusnexa',
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Verify payment signature & issue confirmed ticket
// @route   POST /api/payments/verify
// @access  Private
export const verifyPayment = async (req, res, next) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      registrationId,
      simulated,
    } = req.body;

    const registration = await prisma.registration.findUnique({
      where: { id: registrationId },
      include: { event: true },
    });

    if (!registration) {
      return res.status(404).json({ success: false, message: 'Registration record not found' });
    }

    const event = registration.event;
    let isValid = false;

    if (process.env.RAZORPAY_KEY_SECRET && !simulated) {
      const generatedSignature = crypto
        .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest('hex');

      isValid = generatedSignature === razorpay_signature;
    } else {
      isValid = true;
    }

    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: 'Payment verification failed: Invalid transaction signature.',
      });
    }

    const existingPending = await prisma.payment.findFirst({
      where: {
        registrationId: registration.id,
        status: 'PENDING',
      },
    });

    const payment = existingPending
      ? await prisma.payment.update({
          where: { id: existingPending.id },
          data: {
            gatewayPaymentId: razorpay_payment_id || `pay_${Date.now()}`,
            gatewaySignature: razorpay_signature || 'simulated_sig_bmsce',
            status: 'SUCCESS',
            paidAt: new Date(),
          },
        })
      : await prisma.payment.create({
          data: {
            transactionId: `TXN-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
            eventId: event.id,
            userId: req.user.id,
            registrationId: registration.id,
            amount: event.registrationFee,
            currency: 'INR',
            gatewayPaymentId: razorpay_payment_id || `pay_${Date.now()}`,
            gatewaySignature: razorpay_signature || 'simulated_sig_bmsce',
            status: 'SUCCESS',
            paidAt: new Date(),
          },
        });

    await prisma.registration.update({
      where: { id: registration.id },
      data: {
        status: 'CONFIRMED',
        paymentStatus: 'PAID',
        amountPaid: payment.amount,
      },
    });

    const ticketCode = `TKT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    const { token: qrToken, qrDataUrl } = await generateTicketQR(
      registration.registrationNumber,
      event.id,
      req.user.id
    );

    const createdTicket = await prisma.ticket.create({
      data: {
        ticketCode,
        eventId: event.id,
        userId: req.user.id,
        registrationId: registration.id,
        qrToken,
        qrCodeDataUrl: qrDataUrl,
        status: 'ACTIVE',
      },
      include: {
        event: true,
        user: {
          select: { id: true, name: true, email: true, gender: true, avatarId: true },
        },
      },
    });

    await prisma.notification.create({
      data: {
        userId: req.user.id,
        title: 'Payment Successful & Ticket Issued! 🎟️',
        message: `Your payment of ₹${payment.amount} for "${event.title}" was confirmed. Digital ticket generated.`,
        type: 'SUCCESS',
        link: '/student/tickets',
      },
    });

    res.json({
      success: true,
      message: 'Payment confirmed successfully and digital ticket issued.',
      ticket: { ...createdTicket, ticketId: createdTicket.ticketCode },
      payment,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get user payments
// @route   GET /api/payments/my
// @access  Private
export const getMyPayments = async (req, res, next) => {
  try {
    const payments = await prisma.payment.findMany({
      where: { userId: req.user.id },
      include: {
        event: {
          select: { id: true, title: true, startDate: true, venue: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({
      success: true,
      count: payments.length,
      data: payments,
    });
  } catch (err) {
    next(err);
  }
};
