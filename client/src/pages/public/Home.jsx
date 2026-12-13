import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  Calendar, 
  MapPin, 
  Sparkles, 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Users, 
  Award, 
  ShieldCheck, 
  Flame, 
  Music, 
  Code, 
  Trophy, 
  BookOpen, 
  Globe, 
  Layers
} from 'lucide-react';
import EventCard from '../../components/common/EventCard';
import PaymentModal from '../../components/common/PaymentModal';
import TicketModal from '../../components/common/TicketModal';
import api from '../../services/api';
import { MASTER_EVENTS } from '../../services/eventData';
import { useAuth } from '../../context/AuthContext';

const HERO_SLIDES = [
  {
    title: 'BMSCE UTSAV 2026',
    subtitle: 'South India’s Premier Cultural Fiesta',
    description: '35+ years of legacy. 3 days of pro-nites, Battle of the Bands, Choreography, and over 60+ cultural showcases.',
    category: 'Cultural Events',
    date: 'April 10 - 12, 2026',
    venue: 'Open Air Theatre (OAT) & Campus Quadrangle',
    ctaText: 'Discover UTSAV',
    link: '/festivals',
    badge: 'Flagship Cultural Fest',
    bgGradient: 'from-fuchsia-950 via-purple-900 to-indigo-950',
    icon: '🎭',
  },
  {
    title: 'PhaseShift 2026',
    subtitle: 'National Technical Symposium',
    description: '4,000+ engineers, 45+ cutting-edge technical events, AI hackathons, robotics arenas, and technical paper expos.',
    category: 'Technical Events',
    date: 'March 25 - 27, 2026',
    venue: 'Indoor Stadium & Platinum Block',
    ctaText: 'Explore PhaseShift Tracks',
    link: '/festivals',
    badge: 'National Tech Fest',
    bgGradient: 'from-blue-950 via-indigo-900 to-purple-950',
    icon: '⚡',
  },
  {
    title: 'HackBMSCE: 36-Hr AI Hackathon',
    subtitle: 'Code. Iterate. Disrupt.',
    description: 'Build production-ready AI agents and LLM architectures. ₹1,00,000 cash prize pool with leading industry mentors.',
    category: 'Hackathons',
    date: 'May 02 - 04, 2026',
    venue: 'Radhakrishnan Seminar Complex',
    ctaText: 'Register Team',
    link: '/hackathons',
    badge: '₹1,00,000 Prize Pool',
    bgGradient: 'from-purple-950 via-pink-900 to-purple-950',
    icon: '💻',
  }
];

const QUICK_CATEGORIES = [
  { name: 'Cultural & Music', icon: Music, path: '/cultural', color: 'from-purple-600 to-pink-600' },
  { name: 'Hackathons & Tech', icon: Code, path: '/hackathons', color: 'from-blue-600 to-indigo-600' },
  { name: 'Sports & Kreeda', icon: Trophy, path: '/sports', color: 'from-amber-600 to-red-600' },
  { name: 'Workshops & Seminars', icon: BookOpen, path: '/workshops', color: 'from-emerald-600 to-teal-600' },
  { name: 'Clubs & Societies', icon: Users, path: '/clubs', color: 'from-cyan-600 to-blue-600' },
  { name: 'Intercollege Open', icon: Globe, path: '/open-events', color: 'from-fuchsia-600 to-rose-600' },
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [events, setEvents] = useState([]);
  const [selectedCategoryTab, setSelectedCategoryTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMonth, setFilterMonth] = useState('');
  const [filterDept, setFilterDept] = useState('');
  const [selectedEventForModal, setSelectedEventForModal] = useState(null);
  const [activePaymentEvent, setActivePaymentEvent] = useState(null);
  const [issuedTicket, setIssuedTicket] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  // Slide auto-rotation
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Fetch events from backend API (with realistic fallback)
  useEffect(() => {
    const loadEvents = async () => {
      try {
        const res = await api.get('/events');
        if (res.data.success && res.data.data.length > 0) {
          setEvents(res.data.data);
          return;
        }
      } catch (err) {
        console.warn('API fetch fallback to sample data');
      }

      // Use centralized master events with accurate pricing, fees & categories
      setEvents(MASTER_EVENTS.slice(0, 6));
    };

    loadEvents();
  }, []);

  const handleRegisterEvent = (event) => {
    if (event.isPaid) {
      setActivePaymentEvent(event);
    } else {
      // Simulate direct instant free registration
      setIssuedTicket({
        ticketId: `TKT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
        event,
        user: user || { name: 'Ananya Rao' },
        status: 'ACTIVE',
        qrCodeDataUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="%23fff"/><text x="20" y="110" font-family="sans-serif" font-size="14" fill="%23000">CampusNexa Verified QR</text></svg>'
      });
    }
  };

  const handleApplyFilter = () => {
    navigate(`/events?search=${encodeURIComponent(searchQuery)}&dept=${encodeURIComponent(filterDept)}&month=${encodeURIComponent(filterMonth)}`);
  };

  const filteredEvents = events.filter((ev) => {
    if (selectedCategoryTab === 'All') return true;
    if (selectedCategoryTab === 'Technical') return ev.category?.includes('Technical');
    if (selectedCategoryTab === 'Cultural') return ev.category?.includes('Cultural');
    if (selectedCategoryTab === 'Hackathons') return ev.category?.includes('Hackathon');
    if (selectedCategoryTab === 'Sports') return ev.category?.includes('Sports');
    if (selectedCategoryTab === 'Open Intercollege') return ev.eventType === 'OPEN_INTERCOLLEGE';
    return true;
  });

  const slide = HERO_SLIDES[currentSlide];

  return (
    <div className="space-y-16 pb-20">
      
      {/* 1. HERO SECTION (Designed strictly adhering to the reference image) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#120427] via-[#240847] to-[#460e5e] pt-6 pb-24 border-b border-purple-900/40">
        
        {/* Ambient Glowing Background Orbs */}
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-fuchsia-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
          
          {/* Top Pill Search Bar (From Reference UI) */}
          <div className="flex justify-center">
            <div className="relative max-w-md w-full">
              <input
                type="text"
                placeholder="Search events, hackathons, symposiums..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleApplyFilter()}
                className="w-full bg-white/95 text-slate-900 placeholder-slate-500 text-xs sm:text-sm font-medium py-3 pl-11 pr-24 rounded-full shadow-2xl focus:outline-none focus:ring-2 focus:ring-fuchsia-500 transition-all"
              />
              <Search className="w-4 h-4 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
              <button
                onClick={handleApplyFilter}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-4 py-1.5 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white font-bold text-xs shadow-md hover:opacity-90 transition-opacity"
              >
                Search
              </button>
            </div>
          </div>

          {/* Main Hero Card Carousel (Based on UniEvents Reference Layout) */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-black/80 via-purple-950/70 to-black/80 border border-purple-600/40 shadow-2xl backdrop-blur-xl">
            <div className="p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Column: Event Slide Highlight */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{slide.icon}</span>
                  <span className="text-xs font-extrabold uppercase px-3 py-1 rounded-full bg-fuchsia-950 text-fuchsia-300 border border-fuchsia-800/50">
                    {slide.badge}
                  </span>
                </div>
                
                <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                  {slide.title}
                </h1>
                
                <p className="text-base sm:text-lg font-semibold text-fuchsia-300">
                  {slide.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-purple-200/80 leading-relaxed max-w-xl">
                  {slide.description}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-purple-300/90">
                  <span className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-lg border border-purple-900/60">
                    <Calendar className="w-3.5 h-3.5 text-fuchsia-400" />
                    <span>{slide.date}</span>
                  </span>
                  <span className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-lg border border-purple-900/60">
                    <MapPin className="w-3.5 h-3.5 text-fuchsia-400" />
                    <span>{slide.venue}</span>
                  </span>
                </div>

                <div className="pt-4 flex items-center gap-4">
                  <Link
                    to={slide.link}
                    className="px-6 py-3 rounded-full font-extrabold text-xs bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white shadow-xl shadow-purple-950 transform hover:scale-105 transition-all"
                  >
                    {slide.ctaText}
                  </Link>
                  <Link
                    to="/events"
                    className="px-6 py-3 rounded-full font-bold text-xs bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all"
                  >
                    All Events
                  </Link>
                </div>
              </div>

              {/* Right Column: Platform Identity & BMSCE Brand */}
              <div className="lg:col-span-5 bg-gradient-to-br from-purple-950/60 to-black/70 p-6 sm:p-8 rounded-2xl border border-purple-700/30 space-y-4">
                <div className="flex items-center gap-3">
                  <img src="/bmsce-logo.webp" alt="BMSCE Seal" className="w-14 h-14 object-contain filter drop-shadow-md" />
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-fuchsia-400">
                      BMS College of Engineering
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-white">
                      CampusNexa
                    </h2>
                  </div>
                </div>

                <p className="text-xs text-purple-200/90 leading-relaxed">
                  The centralized digital ecosystem powering campus life at BMSCE. Manage and discover college festivals, technical hackathons, cultural spectacles, sports championships, and verified participation points.
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-purple-900/30 border border-purple-800/40 text-center">
                    <span className="text-xl font-extrabold text-white">78+</span>
                    <p className="text-[10px] text-purple-300 font-semibold">Years of BMSCE Legacy</p>
                  </div>
                  <div className="p-3 rounded-xl bg-purple-900/30 border border-purple-800/40 text-center">
                    <span className="text-xl font-extrabold text-fuchsia-300">100%</span>
                    <p className="text-[10px] text-purple-300 font-semibold">Digital QR Attendance</p>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    to="/about"
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-purple-900/50 hover:bg-purple-800/60 text-white border border-purple-700/40 transition-all"
                  >
                    <span>About CampusNexa</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Slider Controls */}
            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Dots Indicator */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
              {HERO_SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`h-2 rounded-full transition-all ${
                    currentSlide === i ? 'w-8 bg-fuchsia-400' : 'w-2 bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Floating Search / Filter Bar (Directly from Reference UI) */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-2xl text-slate-900 max-w-5xl mx-auto -mb-16 relative z-20 border border-purple-100">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              
              {/* Date Filter */}
              <div className="space-y-1">
                <label className="text-[11px] font-extrabold uppercase text-slate-500 tracking-wider">
                  Date / Month:
                </label>
                <select
                  value={filterMonth}
                  onChange={(e) => setFilterMonth(e.target.value)}
                  className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-purple-600"
                >
                  <option value="">Select Event Month</option>
                  <option value="March 2026">March 2026</option>
                  <option value="April 2026">April 2026</option>
                  <option value="May 2026">May 2026</option>
                  <option value="June 2026">June 2026</option>
                </select>
              </div>

              {/* Department / Category Filter */}
              <div className="space-y-1">
                <label className="text-[11px] font-extrabold uppercase text-slate-500 tracking-wider">
                  Department / Track:
                </label>
                <select
                  value={filterDept}
                  onChange={(e) => setFilterDept(e.target.value)}
                  className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-purple-600"
                >
                  <option value="">Select Department / Category</option>
                  <option value="CSE">Computer Science (CSE)</option>
                  <option value="ISE">Information Science (ISE)</option>
                  <option value="AIML">AI & Machine Learning (AIML)</option>
                  <option value="ECE">Electronics (ECE)</option>
                  <option value="ME">Mechanical Engineering (ME)</option>
                  <option value="General">BMSCE Cultural Forum (UTSAV)</option>
                </select>
              </div>

              {/* Find Event CTA */}
              <div className="pt-4 md:pt-4">
                <button
                  onClick={handleApplyFilter}
                  className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-bold text-xs bg-gradient-to-r from-purple-700 to-fuchsia-600 hover:from-purple-600 hover:to-fuchsia-500 text-white shadow-lg transition-all"
                >
                  <Search className="w-4 h-4" />
                  <span>Find College Events</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUICK CATEGORY CIRCLES (Exact match with Reference UI) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {QUICK_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                to={cat.path}
                className="group flex flex-col items-center text-center space-y-3 p-4 rounded-2xl hover:bg-purple-950/30 transition-all duration-300"
              >
                <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br ${cat.color} p-0.5 shadow-lg shadow-purple-950 group-hover:scale-110 transition-transform duration-300`}>
                  <div className="w-full h-full bg-[#13082a] rounded-full flex items-center justify-center group-hover:bg-transparent transition-colors">
                    <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-white group-hover:scale-110 transition-transform" />
                  </div>
                </div>
                <span className="text-xs font-bold text-purple-200 group-hover:text-fuchsia-400 transition-colors">
                  {cat.name}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. UPCOMING EVENTS (With Category Tabs) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-purple-950 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-fuchsia-400" />
              <span className="text-xs font-extrabold uppercase tracking-wider text-fuchsia-400">
                Discover BMSCE Happenings
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
              Upcoming Events & Competitions
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1 max-w-full">
            {['All', 'Technical', 'Cultural', 'Hackathons', 'Sports', 'Open Intercollege'].map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedCategoryTab(tab)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategoryTab === tab
                    ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-md'
                    : 'bg-purple-950/40 text-purple-300 hover:text-white hover:bg-purple-900/40'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <EventCard
              key={event._id || event.id}
              event={event}
              onRegisterClick={handleRegisterEvent}
            />
          ))}
        </div>

        {/* Explore More CTA */}
        <div className="text-center pt-6">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs bg-purple-950 hover:bg-purple-900 text-white border border-purple-800/60 shadow-lg hover:border-purple-600 transition-all"
          >
            <span>Explore All 25+ College Events</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 4. BMSCE SIGNATURE FESTIVALS SHOWCASE */}
      <section className="bg-gradient-to-b from-purple-950/20 via-purple-950/40 to-transparent py-14 border-y border-purple-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-fuchsia-400">
              Institutional Heritage
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              BMSCE Signature Festivals
            </h2>
            <p className="text-xs text-purple-300">
              Annual celebrations drawing tens of thousands of participants from across the nation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* UTSAV Card */}
            <div className="glass-card rounded-2xl p-6 space-y-4 border border-fuchsia-600/30">
              <div className="flex items-center justify-between">
                <span className="text-3xl">🎭</span>
                <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-fuchsia-950 text-fuchsia-300 border border-fuchsia-700/40">
                  Cultural Extravaganza
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">BMSCE UTSAV</h3>
                <p className="text-xs text-purple-200/70 mt-1 leading-relaxed">
                  South India’s oldest and most prestigious intercollegiate cultural festival, established in 1988. 3 days of high-voltage concerts, pro-nites, and literary arts.
                </p>
              </div>
              <div className="pt-2">
                <Link to="/festivals" className="text-xs font-bold text-fuchsia-400 hover:text-fuchsia-300 flex items-center gap-1">
                  <span>Explore UTSAV Schedule</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* PhaseShift Card */}
            <div className="glass-card rounded-2xl p-6 space-y-4 border border-blue-600/30">
              <div className="flex items-center justify-between">
                <span className="text-3xl">⚡</span>
                <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-blue-950 text-blue-300 border border-blue-700/40">
                  National Tech Fest
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">PhaseShift 2026</h3>
                <p className="text-xs text-purple-200/70 mt-1 leading-relaxed">
                  BMSCE’s annual technological symposium hosting 40+ hackathons, coding contests, robotic arenas, and student research presentations.
                </p>
              </div>
              <div className="pt-2">
                <Link to="/festivals" className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1">
                  <span>View PhaseShift Tracks</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Kreeda Card */}
            <div className="glass-card rounded-2xl p-6 space-y-4 border border-amber-600/30">
              <div className="flex items-center justify-between">
                <span className="text-3xl">🏆</span>
                <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-950 text-amber-300 border border-amber-700/40">
                  Inter-Dept Olympiad
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Kreeda Olympiad</h3>
                <p className="text-xs text-purple-200/70 mt-1 leading-relaxed">
                  Inter-department sports rivalry bringing cricket, football, basketball, badminton, and track-and-field athletics to BMSCE grounds.
                </p>
              </div>
              <div className="pt-2">
                <Link to="/sports" className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1">
                  <span>Kreeda Tournament Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. GAMIFICATION & PARTICIPATION POINTS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-purple-600/30 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-fuchsia-400" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-fuchsia-400">
                  Campus Gamification Ecosystem
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                Earn Points. Unlock Badges. Top the BMSCE Leaderboard.
              </h2>
              <p className="text-xs sm:text-sm text-purple-200/80 leading-relaxed">
                CampusNexa rewards genuine student engagement in campus activities. Earn points for workshops, hackathons, competitions, volunteering, and event reviews.
              </p>

              {/* Point Values Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
                <div className="bg-purple-950/60 p-3 rounded-xl border border-purple-800/40 text-center">
                  <span className="text-lg font-extrabold text-fuchsia-400">+30 pts</span>
                  <p className="text-[10px] text-purple-300">Hackathon</p>
                </div>
                <div className="bg-purple-950/60 p-3 rounded-xl border border-purple-800/40 text-center">
                  <span className="text-lg font-extrabold text-emerald-400">+50 pts</span>
                  <p className="text-[10px] text-purple-300">Winning Contest</p>
                </div>
                <div className="bg-purple-950/60 p-3 rounded-xl border border-purple-800/40 text-center">
                  <span className="text-lg font-extrabold text-blue-400">+10 pts</span>
                  <p className="text-[10px] text-purple-300">Workshop</p>
                </div>
                <div className="bg-purple-950/60 p-3 rounded-xl border border-purple-800/40 text-center">
                  <span className="text-lg font-extrabold text-amber-400">+20 pts</span>
                  <p className="text-[10px] text-purple-300">Volunteering</p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/student/points"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-lg"
                >
                  <span>View College Leaderboard</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#12082b] p-6 rounded-2xl border border-purple-700/40 space-y-4">
              <div className="flex items-center justify-between border-b border-purple-900/60 pb-3">
                <h4 className="text-xs font-bold uppercase text-white tracking-wider flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-fuchsia-400" />
                  <span>College Top Scorers</span>
                </h4>
                <span className="text-[10px] text-fuchsia-400 font-bold">Live Rankings</span>
              </div>

              <div className="space-y-3">
                {[
                  { rank: 1, name: 'Ramachandra Naik', usn: '1BM24CS026', dept: 'CSE (3rd Sem)', pts: 165 },
                  { rank: 2, name: 'Rakshita', usn: '1BM23CS078', dept: 'CSE (5th Sem)', pts: 140 },
                  { rank: 3, name: 'Sinchana N R', usn: '1BM23IS045', dept: 'ISE (5th Sem)', pts: 125 },
                  { rank: 4, name: 'Ekatha', usn: '1BM24AI012', dept: 'AIML (3rd Sem)', pts: 110 },
                ].map((s) => (
                  <div key={s.rank} className="flex items-center justify-between p-2.5 rounded-xl bg-purple-950/40 border border-purple-900/40 text-xs">
                    <div className="flex items-center gap-3">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${
                        s.rank === 1 ? 'bg-amber-400 text-slate-950' : s.rank === 2 ? 'bg-slate-300 text-slate-950' : s.rank === 3 ? 'bg-amber-700 text-white' : 'bg-purple-900 text-purple-200'
                      }`}>
                        {s.rank}
                      </span>
                      <div>
                        <p className="font-bold text-white">{s.name}</p>
                        <p className="text-[10px] text-purple-300/70">{s.usn} • {s.dept}</p>
                      </div>
                    </div>
                    <span className="font-extrabold text-fuchsia-400">{s.pts} pts</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Modals for Payment & Digital Tickets */}
      {activePaymentEvent && (
        <PaymentModal
          isOpen={!!activePaymentEvent}
          onClose={() => setActivePaymentEvent(null)}
          event={activePaymentEvent}
          registrationId={`reg_${Date.now()}`}
          onPaymentComplete={(ticket) => {
            setActivePaymentEvent(null);
            setIssuedTicket(ticket);
          }}
        />
      )}

      {issuedTicket && (
        <TicketModal
          ticket={issuedTicket}
          onClose={() => setIssuedTicket(null)}
        />
      )}
    </div>
  );
};

export default Home;
