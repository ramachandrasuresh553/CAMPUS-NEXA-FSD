import User from '../models/User.js';
import StudentProfile from '../models/StudentProfile.js';
import FacultyProfile from '../models/FacultyProfile.js';
import Event from '../models/Event.js';
import EventCategory from '../models/EventCategory.js';
import Department from '../models/Department.js';
import Club from '../models/Club.js';
import Registration from '../models/Registration.js';
import Ticket from '../models/Ticket.js';
import Certificate from '../models/Certificate.js';
import PointsTransaction from '../models/PointsTransaction.js';
import Announcement from '../models/Announcement.js';
import { ROLES, BMSCE_DEPARTMENTS, EVENT_CATEGORIES, POINTS_SYSTEM } from '../config/constants.js';
import { generateTicketQR } from '../utils/generateQR.js';
import { migrateUserAvatars } from './migrateAvatars.js';

export const seedData = async () => {
  try {
    const userCount = await User.countDocuments();
    if (userCount > 0) {
      const migration = await migrateUserAvatars();
      if (migration.updatedCount > 0) {
        console.log(`[Seed] Migrated ${migration.updatedCount} existing users to built-in avatars.`);
      } else {
        console.log('[Seed] Database already contains records. Skipping initial seeding.');
      }
      return;
    }

    console.log('[Seed] Seeding database with BMS College of Engineering data...');

    // 1. Departments
    await Department.deleteMany({});
    for (const dept of BMSCE_DEPARTMENTS) {
      await Department.create(dept);
    }

    // 2. Event Categories
    await EventCategory.deleteMany({});
    for (const cat of EVENT_CATEGORIES) {
      await EventCategory.create({ name: cat });
    }

    // 3. Demo Users
    await User.deleteMany({});
    await StudentProfile.deleteMany({});
    await FacultyProfile.deleteMany({});

    // Admin
    const adminUser = await User.create({
      name: 'Dr. BMSCE Administrator',
      email: 'admin@bmsce.ac.in',
      password: 'password123',
      role: ROLES.ADMIN,
      phone: '+91 80 2662 2130',
      gender: 'MALE',
      avatarId: 'male-6',
      isVerified: true,
      verificationStatus: 'VERIFIED',
    });

    // Faculty Coordinator
    const facultyUser = await User.create({
      name: 'Dr. B. Ravishankar',
      email: 'faculty@bmsce.ac.in',
      password: 'password123',
      role: ROLES.FACULTY_COORDINATOR,
      phone: '+91 98450 12345',
      gender: 'MALE',
      avatarId: 'male-5',
      isVerified: true,
      verificationStatus: 'VERIFIED',
    });
    await FacultyProfile.create({
      user: facultyUser._id,
      facultyId: 'FAC-CSE-104',
      department: 'CSE',
      designation: 'Associate Professor & Event Convener',
      isCoordinator: true,
    });

    // Organizer
    const organizerUser = await User.create({
      name: 'Aarav Sharma (PhaseShift Lead)',
      email: 'organizer@bmsce.ac.in',
      password: 'password123',
      role: ROLES.ORGANIZER,
      phone: '+91 99000 54321',
      gender: 'MALE',
      avatarId: 'male-4',
      isVerified: true,
      verificationStatus: 'VERIFIED',
    });

    // BMSCE Primary Student (RAMACHANDRA NAIK - CSE 3RD SEM)
    const studentUser = await User.create({
      name: 'Ramachandra Naik',
      email: 'ramachandrasuresh.cs26@bmsce.ac.in',
      password: 'password123',
      role: ROLES.BMSCE_STUDENT,
      phone: '+91 98888 77665',
      gender: 'MALE',
      avatarId: 'male-1',
      isVerified: true,
      verificationStatus: 'VERIFIED',
    });
    const studentProfile = await StudentProfile.create({
      user: studentUser._id,
      usn: '1BM24CS026',
      collegeName: 'BMS College of Engineering',
      department: 'CSE',
      semester: 3,
      totalPoints: 165,
      streak: 5,
      badges: [
        { id: 'pioneer', name: 'Campus Pioneer', icon: 'Sparkles' },
        { id: 'code_warrior', name: 'Hackathon Warrior', icon: 'Code' },
        { id: 'century', name: '100 Club Champion', icon: 'Award' }
      ]
    });

    // Reference candidates: Rakshita, Sinchana N R, Ekatha
    const rakshita = await User.create({
      name: 'Rakshita',
      email: 'rakshita.cs23@bmsce.ac.in',
      password: 'password123',
      role: ROLES.BMSCE_STUDENT,
      gender: 'FEMALE',
      avatarId: 'female-1',
      isVerified: true,
      verificationStatus: 'VERIFIED',
    });
    await StudentProfile.create({
      user: rakshita._id,
      usn: '1BM23CS078',
      collegeName: 'BMS College of Engineering',
      department: 'CSE',
      semester: 5,
      totalPoints: 140,
    });

    const sinchana = await User.create({
      name: 'Sinchana N R',
      email: 'sinchana.is23@bmsce.ac.in',
      password: 'password123',
      role: ROLES.BMSCE_STUDENT,
      gender: 'FEMALE',
      avatarId: 'female-2',
      isVerified: true,
      verificationStatus: 'VERIFIED',
    });
    await StudentProfile.create({
      user: sinchana._id,
      usn: '1BM23IS045',
      collegeName: 'BMS College of Engineering',
      department: 'ISE',
      semester: 5,
      totalPoints: 125,
    });

    const ekatha = await User.create({
      name: 'Ekatha',
      email: 'ekatha.ai24@bmsce.ac.in',
      password: 'password123',
      role: ROLES.BMSCE_STUDENT,
      gender: 'FEMALE',
      avatarId: 'female-3',
      isVerified: true,
      verificationStatus: 'VERIFIED',
    });
    await StudentProfile.create({
      user: ekatha._id,
      usn: '1BM24AI012',
      collegeName: 'BMS College of Engineering',
      department: 'AIML',
      semester: 3,
      totalPoints: 110,
    });

    // External Student
    const externalStudent = await User.create({
      name: 'Vikram Aditya',
      email: 'guest.student@rvce.edu.in',
      password: 'password123',
      role: ROLES.EXTERNAL_STUDENT,
      phone: '+91 97777 66554',
      gender: 'MALE',
      avatarId: 'male-3',
      isVerified: true,
      verificationStatus: 'VERIFIED',
    });
    await StudentProfile.create({
      user: externalStudent._id,
      collegeName: 'RV College of Engineering',
      department: 'ECE',
      semester: 6,
      totalPoints: 50,
      streak: 2,
    });

    // 4. Clubs
    await Club.deleteMany({});
    const clubsData = [
      {
        name: 'Coding Club BMSCE',
        category: 'Technical',
        description: 'Fostering competitive programming, open source, and full stack software development at BMSCE.',
        facultyAdvisor: 'Dr. Umadevi V (CSE)',
        membersCount: 420,
        eventsCount: 14,
      },
      {
        name: 'Ninaad - Indian Music Society',
        category: 'Cultural',
        description: 'The official classical and fusion music society of BMS College of Engineering.',
        facultyAdvisor: 'Dr. H.S. Guruprasad',
        membersCount: 230,
        eventsCount: 8,
      },
      {
        name: 'Paramvah - The Dance Crew',
        category: 'Cultural',
        description: 'Award-winning western and eastern contemporary dance group representing BMSCE across India.',
        facultyAdvisor: 'Prof. Preetha S',
        membersCount: 180,
        eventsCount: 12,
      },
      {
        name: 'Rotaract Club BMSCE',
        category: 'Social',
        description: 'Leadership through community service, blood donation camps, environmental initiatives, and youth outreach.',
        facultyAdvisor: 'Dr. Mangala Keshava',
        membersCount: 510,
        eventsCount: 22,
      },
      {
        name: 'Robotics Club & AeroBMSCE',
        category: 'Technical',
        description: 'Autonomous drones, battle bots, rover design, and embedded IoT hardware engineering.',
        facultyAdvisor: 'Dr. Suresh R (Mechanical)',
        membersCount: 290,
        eventsCount: 9,
      }
    ];

    for (const c of clubsData) {
      await Club.create({
        ...c,
        leadCoordinator: organizerUser._id,
        leadCoordinatorName: organizerUser.name,
      });
    }

    // 5. Realistic BMSCE Events
    await Event.deleteMany({});
    const sampleEvents = [
      {
        title: 'BMSCE PhaseShift 2026: National Tech Fest',
        tagline: 'Empowering Next-Gen Engineering Innovations',
        description: 'PhaseShift is the annual national-level technical symposium of BMS College of Engineering. Featuring over 40+ competitions across AI/ML, Robotics, Circuit Design, Web3, and Tech Paper Presentations, PhaseShift convenes over 4,000+ top engineering minds.',
        category: 'Technical Events',
        department: 'CSE',
        organizer: organizerUser._id,
        organizerName: 'PhaseShift Core Organizing Committee',
        clubName: 'Coding Club BMSCE',
        startDate: new Date(Date.now() + 5 * 86400000),
        endDate: new Date(Date.now() + 7 * 86400000),
        startTime: '09:00 AM',
        endTime: '06:00 PM',
        venue: 'BMSCE Indoor Stadium & Main Quadrangle',
        mode: 'OFFLINE',
        eventType: 'OPEN_INTERCOLLEGE',
        festivalName: 'PhaseShift 2026',
        participationType: 'BOTH',
        minTeamSize: 1,
        maxTeamSize: 4,
        maxRegistrations: 500,
        currentRegistrations: 142,
        registrationDeadline: new Date(Date.now() + 4 * 86400000),
        isPaid: false,
        feeType: 'FREE',
        registrationFee: 0,
        pointsReward: 30,
        hasCertificate: true,
        approvalStatus: 'APPROVED',
        status: 'UPCOMING',
        featured: true,
        rules: [
          'Participants must carry their College ID card or registration pass.',
          'Inter-college teams are permitted.',
          'Decisions by the jury panel will be final.'
        ],
        contactDetails: {
          coordinator: 'Aarav Sharma',
          phone: '+91 99000 54321',
          email: 'phaseshift@bmsce.ac.in'
        }
      },
      {
        title: 'BMSCE UTSAV 2026: The Mega Cultural Fiesta',
        tagline: 'South India’s Most Awaited Intercollegiate Cultural Fest',
        description: 'With a 35+ year legacy, BMSCE UTSAV is one of the premier college cultural celebrations in the nation. Three days of electrifying concerts, pro-nites, Battle of the Bands, Fashion Shows, Street Plays, and Choreography Night.',
        category: 'Cultural Events',
        department: 'General',
        organizer: organizerUser._id,
        organizerName: 'BMSCE Student Council & Cultural Forum',
        startDate: new Date(Date.now() + 14 * 86400000),
        endDate: new Date(Date.now() + 17 * 86400000),
        startTime: '10:00 AM',
        endTime: '10:00 PM',
        venue: 'Open Air Theatre (OAT) & Main Campus Grounds',
        mode: 'OFFLINE',
        eventType: 'OPEN_INTERCOLLEGE',
        festivalName: 'BMSCE UTSAV',
        participationType: 'BOTH',
        minTeamSize: 1,
        maxTeamSize: 8,
        maxRegistrations: 2000,
        currentRegistrations: 840,
        registrationDeadline: new Date(Date.now() + 12 * 86400000),
        isPaid: true,
        feeType: 'PER_PERSON',
        registrationFee: 150,
        pointsReward: 25,
        hasCertificate: true,
        approvalStatus: 'APPROVED',
        status: 'UPCOMING',
        featured: true,
        rules: [
          'Entry permitted strictly via CampusNexa QR Ticket.',
          'Disciplinary rules and college decorum must be adhered to at all times.',
          'Pro-nite passes require photo identification.'
        ],
        contactDetails: {
          coordinator: 'Cultural Secretary, BMSCE',
          phone: '+91 98800 11223',
          email: 'utsav@bmsce.ac.in'
        }
      },
      {
        title: 'HackBMSCE: 36-Hour National AI Hackathon',
        tagline: 'Code. Iterate. Disrupt.',
        description: 'A 36-hour non-stop hackathon challenging developers to solve real-world problems in Healthcare, FinTech, Sustainability, and Agentic AI. Mentorship from Google, Microsoft, and Bangalore tech leaders.',
        category: 'Hackathons',
        department: 'ISE',
        organizer: organizerUser._id,
        organizerName: 'Google DSC & ISE Association',
        clubName: 'Coding Club BMSCE',
        startDate: new Date(Date.now() + 10 * 86400000),
        endDate: new Date(Date.now() + 12 * 86400000),
        startTime: '08:30 AM',
        endTime: '08:30 PM',
        venue: 'Radhakrishnan Seminar Complex & Labs, BMSCE',
        mode: 'HYBRID',
        eventType: 'OPEN_INTERCOLLEGE',
        participationType: 'TEAM',
        minTeamSize: 2,
        maxTeamSize: 4,
        maxRegistrations: 100,
        currentRegistrations: 48,
        registrationDeadline: new Date(Date.now() + 8 * 86400000),
        isPaid: true,
        feeType: 'PER_TEAM',
        registrationFee: 300,
        pointsReward: 35,
        hasCertificate: true,
        approvalStatus: 'APPROVED',
        status: 'UPCOMING',
        featured: true,
        prizes: [
          { position: '1st Place', reward: '₹50,000 Cash + Cloud Credits', amount: 50000 },
          { position: '2nd Place', reward: '₹30,000 Cash + Merch', amount: 30000 },
          { position: '3rd Place', reward: '₹20,000 Cash', amount: 20000 }
        ],
        contactDetails: {
          coordinator: 'Hackathon Chair',
          phone: '+91 97400 99887',
          email: 'hack@bmsce.ac.in'
        }
      },
      {
        title: 'Kreeda 2026: BMSCE Inter-Department Olympiad',
        tagline: 'Strength, Spirit, and Sportsmanship',
        description: 'BMSCE’s annual sports fiesta bringing together 13 departments in fierce athletic rivalry across Cricket, Football, Basketball, Badminton, Volleyball, and Athletics.',
        category: 'Sports and Fitness',
        department: 'General',
        organizer: organizerUser._id,
        organizerName: 'Department of Physical Education, BMSCE',
        startDate: new Date(Date.now() + 20 * 86400000),
        endDate: new Date(Date.now() + 23 * 86400000),
        startTime: '07:00 AM',
        endTime: '06:00 PM',
        venue: 'BMSCE Sports Complex & Playgrounds',
        mode: 'OFFLINE',
        eventType: 'INTERNAL',
        participationType: 'BOTH',
        minTeamSize: 1,
        maxTeamSize: 15,
        maxRegistrations: 350,
        currentRegistrations: 110,
        registrationDeadline: new Date(Date.now() + 18 * 86400000),
        isPaid: false,
        feeType: 'FREE',
        registrationFee: 0,
        pointsReward: 20,
        hasCertificate: true,
        approvalStatus: 'APPROVED',
        status: 'UPCOMING',
        featured: true,
        contactDetails: {
          coordinator: 'Sports Director, BMSCE',
          phone: '+91 80 2662 2135',
          email: 'sports@bmsce.ac.in'
        }
      },
      {
        title: 'Generative AI & LLM Systems Hands-on Masterclass',
        tagline: 'From Transformers to Autonomous AI Agents',
        description: 'Deep dive workshop covering Transformer architectures, Vector Databases, RAG pipelines, fine-tuning open-weights models, and deploying multi-agent swarms.',
        category: 'Academic Events',
        department: 'AIML',
        organizer: organizerUser._id,
        organizerName: 'Dept of Artificial Intelligence & Machine Learning',
        startDate: new Date(Date.now() + 3 * 86400000),
        endDate: new Date(Date.now() + 3 * 86400000),
        startTime: '10:00 AM',
        endTime: '04:30 PM',
        venue: 'B.S. Narayan Hall, Platinum Jubilee Block',
        mode: 'OFFLINE',
        eventType: 'OPEN_INTERCOLLEGE',
        participationType: 'INDIVIDUAL',
        minTeamSize: 1,
        maxTeamSize: 1,
        maxRegistrations: 120,
        currentRegistrations: 98,
        registrationDeadline: new Date(Date.now() + 2 * 86400000),
        isPaid: true,
        feeType: 'PER_PERSON',
        registrationFee: 100,
        pointsReward: 15,
        hasCertificate: true,
        approvalStatus: 'APPROVED',
        status: 'UPCOMING',
        contactDetails: {
          coordinator: 'Dr. AIML Coordinator',
          phone: '+91 99112 23344',
          email: 'aiml.events@bmsce.ac.in'
        }
      },
      {
        title: 'BMSCE Annual Blood Donation & Mega Health Camp',
        tagline: 'Donate Blood, Save Lives - Serving the Community',
        description: 'Organized in collaboration with Rashtrotthana Blood Centre and Victoria Hospital. Open to all students, faculty, and citizens.',
        category: 'Social and Community Events',
        department: 'General',
        organizer: organizerUser._id,
        organizerName: 'Rotaract Club & NSS Unit BMSCE',
        clubName: 'Rotaract Club BMSCE',
        startDate: new Date(Date.now() + 6 * 86400000),
        endDate: new Date(Date.now() + 6 * 86400000),
        startTime: '09:00 AM',
        endTime: '04:00 PM',
        venue: 'Auditorium Foyer, BMSCE',
        mode: 'OFFLINE',
        eventType: 'OPEN_INTERCOLLEGE',
        participationType: 'INDIVIDUAL',
        minTeamSize: 1,
        maxTeamSize: 1,
        maxRegistrations: 500,
        currentRegistrations: 215,
        registrationDeadline: new Date(Date.now() + 5 * 86400000),
        isPaid: false,
        feeType: 'FREE',
        registrationFee: 0,
        pointsReward: 30,
        hasCertificate: true,
        approvalStatus: 'APPROVED',
        status: 'UPCOMING',
        contactDetails: {
          coordinator: 'NSS Officer, BMSCE',
          phone: '+91 98450 67890',
          email: 'nss@bmsce.ac.in'
        }
      }
    ];

    const createdEvents = [];
    for (const ev of sampleEvents) {
      const e = await Event.create(ev);
      createdEvents.push(e);
    }

    // 6. Registrations, Tickets and Certificates for Student
    await Registration.deleteMany({});
    await Ticket.deleteMany({});
    await Certificate.deleteMany({});
    await PointsTransaction.deleteMany({});

    const firstEvent = createdEvents[0]; // PhaseShift
    const regNum1 = 'REG-BMS-00142';
    const reg1 = await Registration.create({
      event: firstEvent._id,
      user: studentUser._id,
      registrationNumber: regNum1,
      registrationType: 'INDIVIDUAL',
      status: 'CONFIRMED',
      paymentStatus: 'NOT_REQUIRED',
    });

    const { token: qrToken1, qrDataUrl: qrUrl1 } = await generateTicketQR(regNum1, firstEvent._id, studentUser._id);
    await Ticket.create({
      ticketId: 'TKT-PS2026-A1',
      event: firstEvent._id,
      user: studentUser._id,
      registration: reg1._id,
      qrToken: qrToken1,
      qrCodeDataUrl: qrUrl1,
      status: 'ACTIVE',
    });

    // Sample Certificate for student from a previous event
    const certId = 'BMSCE-CERT-2025-X892';
    await Certificate.create({
      certificateId: certId,
      event: firstEvent._id,
      user: studentUser._id,
      type: 'WINNER',
      recipientName: studentUser.name,
      collegeName: 'BMS College of Engineering',
      eventName: 'PhaseShift CodeSprint Championship',
      issuedDate: new Date(Date.now() - 30 * 86400000),
      signatories: [
        { name: 'Dr. S. Muralidhara', designation: 'Principal, BMSCE' },
        { name: 'Dr. B. Ravishankar', designation: 'Convener, Technical Events' }
      ],
      verificationUrl: `/verify-certificate?id=${certId}`
    });

    // Sample Points Transactions
    await PointsTransaction.create({
      user: studentUser._id,
      points: 50,
      action: 'WIN_COMPETITION',
      description: 'First Prize - PhaseShift CodeSprint Championship',
      event: firstEvent._id,
      balanceAfter: 145,
    });
    await PointsTransaction.create({
      user: studentUser._id,
      points: 30,
      action: 'PARTICIPATE_HACKATHON',
      description: 'Completed 36hr Prototype at BMS HackFest',
      balanceAfter: 95,
    });
    await PointsTransaction.create({
      user: studentUser._id,
      points: 10,
      action: 'SIGNUP_BONUS',
      description: 'Welcome Bonus on CampusNexa',
      balanceAfter: 10,
    });

    // 7. Announcements
    await Announcement.deleteMany({});
    await Announcement.create({
      title: 'PhaseShift 2026 Registrations are Now Live!',
      content: 'Early bird access for PhaseShift 2026 technical competitions is officially opened. Check individual tracks and register early to reserve slots.',
      priority: 'HIGH',
      targetAudience: 'ALL',
      createdByUser: adminUser._id,
    });
    await Announcement.create({
      title: 'BMSCE UTSAV 2026 Auditions Commencing Next Week',
      content: 'Dance, Music, and Drama forum preliminary auditions for UTSAV 2026 will be held at the Open Air Theatre from 4:30 PM onwards.',
      priority: 'NORMAL',
      targetAudience: 'BMSCE_STUDENTS',
      createdByUser: facultyUser._id,
    });

    console.log('[Seed] Seeding completed successfully!');
  } catch (err) {
    console.error('[Seed Error]:', err);
  }
};
