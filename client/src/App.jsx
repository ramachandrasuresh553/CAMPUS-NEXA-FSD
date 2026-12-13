import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Public Pages
import Home from './pages/public/Home';
import ExploreEvents from './pages/public/ExploreEvents';
import EventDetails from './pages/public/EventDetails';
import Festivals from './pages/public/Festivals';
import Hackathons from './pages/public/Hackathons';
import Cultural from './pages/public/Cultural';
import Sports from './pages/public/Sports';
import Workshops from './pages/public/Workshops';
import OpenEvents from './pages/public/OpenEvents';
import Clubs from './pages/public/Clubs';
import About from './pages/public/About';
import Contact from './pages/public/Contact';
import VerifyCertificate from './pages/public/VerifyCertificate';
import Login from './pages/public/Login';
import Register from './pages/public/Register';
import ForgotPassword from './pages/public/ForgotPassword';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import StudentProfile from './pages/student/StudentProfile';
import MyTickets from './pages/student/MyTickets';
import MyRegistrations from './pages/student/MyRegistrations';
import MyAttendance from './pages/student/MyAttendance';
import MyPoints from './pages/student/MyPoints';
import MyCertificates from './pages/student/MyCertificates';
import SubmitFeedback from './pages/student/SubmitFeedback';

// Organizer Pages
import OrganizerDashboard from './pages/organizer/OrganizerDashboard';
import CreateEvent from './pages/organizer/CreateEvent';
import OrganizerEvents from './pages/organizer/OrganizerEvents';
import QRScannerPage from './pages/organizer/QRScannerPage';
import OrganizerPayments from './pages/organizer/OrganizerPayments';
import IssueCertificates from './pages/organizer/IssueCertificates';
import OrganizerAnalytics from './pages/organizer/OrganizerAnalytics';

// Faculty Pages
import FacultyDashboard from './pages/faculty/FacultyDashboard';
import FacultyApprovals from './pages/faculty/FacultyApprovals';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminEvents from './pages/admin/AdminEvents';
import AdminAnnouncements from './pages/admin/AdminAnnouncements';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="flex flex-col min-h-screen bg-[#0c081e] text-slate-100 selection:bg-purple-600 selection:text-white">
          <Navbar />
          
          <div className="flex-1">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/events" element={<ExploreEvents />} />
              <Route path="/events/:id" element={<EventDetails />} />
              <Route path="/festivals" element={<Festivals />} />
              <Route path="/hackathons" element={<Hackathons />} />
              <Route path="/cultural" element={<Cultural />} />
              <Route path="/sports" element={<Sports />} />
              <Route path="/workshops" element={<Workshops />} />
              <Route path="/open-events" element={<OpenEvents />} />
              <Route path="/clubs" element={<Clubs />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/verify-certificate" element={<VerifyCertificate />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />

              {/* Student Portal Routes */}
              <Route path="/student/dashboard" element={<StudentDashboard />} />
              <Route path="/student/profile" element={<StudentProfile />} />
              <Route path="/student/tickets" element={<MyTickets />} />
              <Route path="/student/registrations" element={<MyRegistrations />} />
              <Route path="/student/attendance" element={<MyAttendance />} />
              <Route path="/student/points" element={<MyPoints />} />
              <Route path="/student/certificates" element={<MyCertificates />} />
              <Route path="/student/saved" element={<ExploreEvents />} />
              <Route path="/student/notifications" element={<StudentDashboard />} />
              <Route path="/student/feedback" element={<SubmitFeedback />} />

              {/* Organizer Portal Routes */}
              <Route path="/organizer/dashboard" element={<OrganizerDashboard />} />
              <Route path="/organizer/create-event" element={<CreateEvent />} />
              <Route path="/organizer/events" element={<OrganizerEvents />} />
              <Route path="/organizer/scanner" element={<QRScannerPage />} />
              <Route path="/organizer/payments" element={<OrganizerPayments />} />
              <Route path="/organizer/certificates" element={<IssueCertificates />} />
              <Route path="/organizer/analytics" element={<OrganizerAnalytics />} />

              {/* Faculty Coordinator Routes */}
              <Route path="/faculty/dashboard" element={<FacultyDashboard />} />
              <Route path="/faculty/approvals" element={<FacultyApprovals />} />
              <Route path="/faculty/department-events" element={<OrganizerEvents />} />
              <Route path="/faculty/analytics" element={<OrganizerAnalytics />} />

              {/* Administrator Routes */}
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<AdminUsers />} />
              <Route path="/admin/events" element={<AdminEvents />} />
              <Route path="/admin/categories" element={<AdminEvents />} />
              <Route path="/admin/departments" element={<AdminUsers />} />
              <Route path="/admin/revenue" element={<OrganizerPayments />} />
              <Route path="/admin/announcements" element={<AdminAnnouncements />} />
              <Route path="/admin/audit-logs" element={<AdminDashboard />} />
              <Route path="/admin/settings" element={<AdminDashboard />} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>

          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
