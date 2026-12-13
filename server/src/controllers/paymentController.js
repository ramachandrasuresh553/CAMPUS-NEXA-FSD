import crypto from 'crypto';
import Payment from '../models/Payment.js';
import Registration from '../models/Registration.js';
import Event from '../models/Event.js';
import Ticket from '../models/Ticket.js';
import Notification from '../models/Notification.js';
import { generateTicketQR } from '../utils/generateQR.js';

// @desc    Initiate payment order
// @route   POST /api/payments/create-order
// @access  Private
export const createPaymentOrder = async (req, res, next) => {
  try {
    const { registrationId } = req.body;
    const registration = await Registration.findById(registrationId).populate('event');

    if (!registration) {
      return res.status(404).json({ success: false, message: 'Registration not found' });
    }

    const event = registration.event;
    if (!event.isPaid) {
      return res.status(400).json({ success: false, message: 'This event is free of charge.' });
    }

    const amount = event.registrationFee;
    const orderId = `order_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`;

    const payment = await Payment.create({
      transactionId: `TXN-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
      event: event._id,
      user: req.user.id,
      registration: registration._id,
      amount,
      currency: 'INR',
      paymentGateway: 'RAZORPAY',
      gatewayOrderId: orderId,
      status: 'PENDING',
    });

    res.json({
      success: true,
      order: {
        id: orderId,
        amount: amount * 100, // in paise
        currency: 'INR',
        paymentId: payment._id,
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
      simulated, // Support realistic test checkout
    } = req.body;

    const registration = await Registration.findById(registrationId).populate('event');
    if (!registration) {
      return res.status(404).json({ success: false, message: 'Registration record not found' });
    }

    const event = registration.event;
    let isValid = false;

    // Cryptographic signature verification
    if (process.env.RAZORPAY_KEY_SECRET && !simulated) {
      const generatedSignature = crypto
        .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest('hex');

      isValid = generatedSignature === razorpay_signature;
    } else {
      // In sandbox/development test mode
      isValid = true;
    }

    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: 'Payment verification failed: Invalid transaction signature.',
      });
    }

    // Update payment record
    const payment = await Payment.findOne({
      registration: registration._id,
      status: 'PENDING',
    }) || await Payment.create({
      transactionId: `TXN-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
      event: event._id,
      user: req.user.id,
      registration: registration._id,
      amount: event.registrationFee,
      currency: 'INR',
      status: 'SUCCESS',
      paidAt: new Date(),
    });

    payment.gatewayPaymentId = razorpay_payment_id || `pay_${Date.now()}`;
    payment.gatewaySignature = razorpay_signature || 'simulated_sig_bmsce';
    payment.status = 'SUCCESS';
    payment.paidAt = new Date();
    await payment.save();

    // Confirm registration
    registration.status = 'CONFIRMED';
    registration.paymentStatus = 'PAID';
    registration.amountPaid = payment.amount;
    await registration.save();

    // Generate digital ticket with secure QR code
    const ticketId = `TKT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    const { token: qrToken, qrDataUrl } = await generateTicketQR(
      registration.registrationNumber,
      event._id,
      req.user.id
    );

    const ticket = await Ticket.create({
      ticketId,
      event: event._id,
      user: req.user.id,
      registration: registration._id,
      qrToken,
      qrCodeDataUrl: qrDataUrl,
      status: 'ACTIVE',
    });

    // Notify user
    await Notification.create({
      user: req.user.id,
      title: 'Payment Successful & Ticket Issued! 🎟️',
      message: `Your payment of ₹${payment.amount} for "${event.title}" was confirmed. Digital ticket generated.`,
      type: 'SUCCESS',
      link: '/student/tickets',
    });

    res.json({
      success: true,
      message: 'Payment confirmed successfully and digital ticket issued.',
      ticket,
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
    const payments = await Payment.find({ user: req.user.id })
      .populate('event', 'title startDate venue')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: payments.length,
      data: payments,
    });
  } catch (err) {
    next(err);
  }
};
