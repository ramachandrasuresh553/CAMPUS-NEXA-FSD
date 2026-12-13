# 🎓 CAMPUSNEXA — Complete College Event Management & Campus Engagement Ecosystem
### Designed exclusively for B.M.S. College of Engineering (BMSCE), Bengaluru
**Tagline:** *Connect. Create. Celebrate.*  
**College ESTD:** 1946 • Autonomous Institute Affiliated to VTU • NAAC A++ Grade

---

## 📌 Executive Summary

**CampusNexa** is an enterprise-grade digital college event management ecosystem engineered for **B.M.S. College of Engineering (BMSCE)**, Bengaluru. The platform modernizes the entire lifecycle of campus life:

$$\text{Event Creation} \longrightarrow \text{Faculty Approval} \longrightarrow \text{Multi-Filter Discovery} \longrightarrow \text{Online Registration / Payment} \longrightarrow \text{Encrypted QR Pass} \longrightarrow \text{Gate Check-In} \longrightarrow \text{Engagement Points} \longrightarrow \text{Signed Certificates}$$

---

## 🏛️ College Branding & Reference Design Alignment

- **Official College Logo**: Embedded directly from the official BMS College of Engineering gear seal (`/bmsce-logo.webp`) across headers, tickets, and verified certificates.
- **Visual Design**: Purple/violet/fuchsia/indigo gradient aesthetic (`bg-hero-gradient`), floating pill search bar, glassmorphism cards, quick round category icons, and high-contrast typography hierarchy modeled on the provided UniEvents reference layout.
- **BMSCE Signature Festivals Spotlight**:
  - **BMSCE UTSAV**: South India's premier intercollegiate cultural festival (35+ years legacy, pro-nites, Battle of the Bands, Choreo Night).
  - **PhaseShift**: BMSCE's national annual technical symposium (40+ engineering tracks, AI hackathons, robotics arenas).
  - **Kreeda**: BMSCE's inter-department athletic Olympiad across Cricket, Football, Basketball, Badminton, and Athletics.
  - **Clubs Directory**: Coding Club BMSCE, Ninaad Music Society, Paramvah Dance Crew, Rotaract Club BMSCE, Robotics Club & AeroBMSCE.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, Vite, Tailwind CSS, React Router DOM v6, Lucide Icons, Recharts, Framer Motion, html2canvas, jsPDF, Canvas Confetti |
| **Backend** | Node.js, Express.js (Modular MVC), Multer, QRCode generator, Nodemailer, UUID, Crypto |
| **Database** | MongoDB & Mongoose (18 relational schemas with indexes, plus high-performance offline fallback mode) |
| **Security** | JWT Authentication, HTTP-only cookies, BCrypt hashing, SHA-256 HMAC payment verification, Tamper-proof QR token signatures |
| **Payments** | Razorpay payment gateway integration with cryptographic signature verification |

---

## 👥 User Roles & Demo Accounts

The platform includes an **Instant Demo Role Switcher** located directly on the navigation bar. You can switch personas with a single click without retyping credentials:

| Role | Demo Email | Password | Access Capabilities |
|---|---|---|---|
| **BMSCE Student** | `student@bmsce.ac.in` | `password123` | Student Dashboard, Digital QR Tickets, Points (145 pts), Verified Certificates, Event Reviews |
| **Event Organizer** | `organizer@bmsce.ac.in` | `password123` | Event Creation Wizard, Participant Rosters, Gate QR Attendance Scanner, Revenue Hub |
| **Faculty Coordinator** | `faculty@bmsce.ac.in` | `password123` | Event Proposal Review Queue (Approve / Reject), Department Events, Academic Turnout Analytics |
| **Platform Administrator** | `admin@bmsce.ac.in` | `password123` | Master Users & USN Verifier, Master Event Operations, Platform Broadcasts, Security Audit Logs |
| **External Student** | `guest.student@rvce.edu.in` | `password123` | Registration for Open Intercollege Events without requiring `@bmsce.ac.in` email domain |

---

## 📂 Multi-Page Architecture

```
CampusNexa/
├── Public Pages
│   ├── /                         # Home (Hero Carousel, Floating Filter, Categories, Trending)
│   ├── /events                   # Explore Events (Multi-filter, Department, Fee, Sort)
│   ├── /events/:id               # Event Details (Rules, Coordinator Contacts, Registration)
│   ├── /festivals                # BMSCE UTSAV, PhaseShift, Kreeda showcases
│   ├── /hackathons               # Technical Competitions & Coding Challenges
│   ├── /cultural                 # Arts, Dance, Music, Theatre
│   ├── /sports                   # Athletic tournaments & Kreeda Olympiad
│   ├── /workshops                # Academic Seminars & AI/ML Masterclasses
│   ├── /open-events              # Dedicated intercollege portal for outside students
│   ├── /clubs                    # Student societies & membership applications
│   ├── /about                    # 78+ Years of BMSCE legacy & CampusNexa vision
│   ├── /contact                  # Campus map, helpdesk, direct inquiry form
│   ├── /verify-certificate       # Public cryptographic certificate verification engine
│   ├── /login                    # Role-based sign-in with instant demo triggers
│   ├── /register                 # Role-based sign-up with @bmsce.ac.in verification
│   └── /forgot-password          # Password recovery workflow
│
├── Student Portal (/student/...)
│   ├── /student/dashboard        # Points, active tickets, attendance percentage, recommendations
│   ├── /student/profile          # USN, Department, Semester, Badges showcase
│   ├── /student/tickets          # High-resolution QR event passes with PDF export
│   ├── /student/registrations    # Registration receipts, solo & team details
│   ├── /student/attendance       # Verified attendance timestamps & audit history
│   ├── /student/points           # Points ledger, streak multiplier, college leaderboard
│   ├── /student/certificates     # Downloadable Merit & Participation certificates
│   └── /student/feedback         # Event review form with +5 point engagement rewards
│
├── Organizer Portal (/organizer/...)
│   ├── /organizer/dashboard      # Hosted events, registrations, revenue, attendance rate
│   ├── /organizer/create-event   # Event wizard (Team sizes, ticketing, pricing, deadlines)
│   ├── /organizer/events         # Managed events overview
│   ├── /organizer/scanner        # Gate QR code scanner with instant point award
│   ├── /organizer/payments       # Razorpay revenue settlements and transaction logs
│   ├── /organizer/certificates   # Batch certificate dispatch studio
│   └── /organizer/analytics      # Recharts velocity curves, department distributions
│
├── Faculty Portal (/faculty/...)
│   ├── /faculty/dashboard        # Department review queue & engagement statistics
│   ├── /faculty/approvals        # Event proposals review (Approve / Reject with remarks)
│   └── /faculty/department-events# Department-specific calendar
│
└── Admin Portal (/admin/...)
    ├── /admin/dashboard          # Platform-wide analytics, total revenue, audit logs
    ├── /admin/users              # User management & status verification
    ├── /admin/events             # Master event administration & featured placement
    └── /admin/announcements      # Broadcast campus alerts to student notifications
```

---

## ⚡ Quick Start & Execution

### Option 1: Run the Complete Ecosystem (Recommended)
The root server automatically serves both the backend REST APIs and the built production React web application:

```powershell
# From workspace root (d:\BMSCE\FSD\CAMPUS-NEXA)
npm start
```
Then open your browser at:  
👉 **http://localhost:5000**

---

### Option 2: Run Development Mode with Hot Reload
If you want to modify code with instant live reload:

```powershell
# Terminal 1: Start Backend API Server
npm run server

# Terminal 2: Start Vite Client with Proxy
npm run client
```
Then open:  
👉 **http://localhost:5173**

---

## 🏆 Key Features Demonstrated

1. **Instant Role Switching**: Switch between BMSCE Student, Organizer, Faculty, and Admin in the navbar at any time.
2. **Cryptographic QR Attendance Scanner**: Open `/organizer/scanner`, click "Launch Live QR Scanner" -> "Simulate QR Scan (Live Check-In)" to observe instant verification, audio/confetti celebration, and real-time point awards.
3. **Downloadable PDF Tickets & Certificates**: Generate printable passes and high-resolution certificates with verifiable IDs.
4. **Verified Certificate Lookup**: Navigate to `/verify-certificate`, enter `BMSCE-CERT-2025-X892` to test the public credential registry.
5. **Interactive Data Visualizations**: Check `/organizer/analytics` to view interactive Recharts charts.

---

*CampusNexa — Connect. Create. Celebrate.*  
*B.M.S. College of Engineering (BMSCE), Bengaluru - 560019*
