import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, Calendar, MapPin, IndianRupee, Sparkles, SlidersHorizontal } from 'lucide-react';
import EventCard from '../../components/common/EventCard';
import PaymentModal from '../../components/common/PaymentModal';
import TicketModal from '../../components/common/TicketModal';
import api from '../../services/api';
import { MASTER_EVENTS } from '../../services/eventData';
import { useAuth } from '../../context/AuthContext';

const ExploreEvents = () => {
  const [searchParams] = useSearchParams();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('cat') || 'All');
  const [department, setDepartment] = useState(searchParams.get('dept') || 'All');
  const [eventType, setEventType] = useState('All');
  const [feeType, setFeeType] = useState('All');
  const [sortBy, setSortBy] = useState('date');
  
  const [activePaymentEvent, setActivePaymentEvent] = useState(null);
  const [issuedTicket, setIssuedTicket] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      try {
        const res = await api.get('/events', {
          params: {
            search: search || undefined,
            category: category !== 'All' ? category : undefined,
            department: department !== 'All' ? department : undefined,
            eventType: eventType !== 'All' ? eventType : undefined,
            isPaid: feeType === 'Paid' ? true : feeType === 'Free' ? false : undefined,
            sort: sortBy,
          }
        });
        if (res.data.success && res.data.data.length > 0) {
          setEvents(res.data.data);
          setLoading(false);
          return;
        }
      } catch (err) {
        console.warn('Using client mock filter fallback');
      }

      // Master events list with accurate pricing and parameters
      const mockList = MASTER_EVENTS;

      const filtered = mockList.filter((e) => {
        if (search && !e.title.toLowerCase().includes(search.toLowerCase())) return false;
        if (category !== 'All' && !e.category.includes(category)) return false;
        if (department !== 'All' && e.department !== department) return false;
        if (eventType !== 'All' && e.eventType !== eventType) return false;
        if (feeType === 'Paid' && !e.isPaid) return false;
        if (feeType === 'Free' && e.isPaid) return false;
        return true;
      });

      setEvents(filtered);
      setLoading(false);
    };

    fetchEvents();
  }, [search, category, department, eventType, feeType, sortBy]);

  const handleRegisterEvent = (event) => {
    if (event.isPaid) {
      setActivePaymentEvent(event);
    } else {
      setIssuedTicket({
        ticketId: `TKT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
        event,
        user: user || { name: 'Ananya Rao' },
        status: 'ACTIVE',
        qrCodeDataUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="%23fff"/><text x="20" y="110" font-family="sans-serif" font-size="14" fill="%23000">CampusNexa Verified QR</text></svg>'
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Page Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-fuchsia-400" />
          <span className="text-xs font-extrabold uppercase tracking-wider text-fuchsia-400">
            Event Catalog
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Explore All College Events
        </h1>
        <p className="text-xs sm:text-sm text-purple-300">
          Discover hackathons, fests, workshops, and sports across BMSCE. Register online and get instant QR tickets.
        </p>
      </div>

      {/* Filter and Search Bar Panel */}
      <div className="glass-card rounded-2xl p-5 space-y-4 border border-purple-800/40">
        
        {/* Search Input Row */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search by event title, keyword, or festival name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full glass-input text-xs sm:text-sm py-3 pl-11 pr-4 rounded-xl"
          />
          <Search className="w-4 h-4 text-purple-400 absolute left-4 top-1/2 -translate-y-1/2" />
        </div>

        {/* Filter Dropdowns Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-2">
          
          {/* Category Filter */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase text-purple-400">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full glass-input text-xs py-2 px-3 rounded-xl"
            >
              <option value="All">All Categories</option>
              <option value="Technical">Technical Events</option>
              <option value="Cultural">Cultural Events</option>
              <option value="Hackathon">Hackathons</option>
              <option value="Sports">Sports & Fitness</option>
              <option value="Academic">Academic & Workshops</option>
              <option value="Social">Social & NSS</option>
            </select>
          </div>

          {/* Department Filter */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase text-purple-400">Department</label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full glass-input text-xs py-2 px-3 rounded-xl"
            >
              <option value="All">All Departments</option>
              <option value="CSE">CSE</option>
              <option value="ISE">ISE</option>
              <option value="AIML">AIML</option>
              <option value="ECE">ECE</option>
              <option value="ME">ME</option>
              <option value="General">Cultural Forum</option>
            </select>
          </div>

          {/* Eligibility / Event Type */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase text-purple-400">Eligibility</label>
            <select
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              className="w-full glass-input text-xs py-2 px-3 rounded-xl"
            >
              <option value="All">All Events</option>
              <option value="OPEN_INTERCOLLEGE">🌐 Open to All Colleges</option>
              <option value="INTERNAL">🔒 BMSCE Students Only</option>
            </select>
          </div>

          {/* Pricing Filter */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase text-purple-400">Fee Type</label>
            <select
              value={feeType}
              onChange={(e) => setFeeType(e.target.value)}
              className="w-full glass-input text-xs py-2 px-3 rounded-xl"
            >
              <option value="All">Free & Paid</option>
              <option value="Free">Free Only</option>
              <option value="Paid">Paid Only</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase text-purple-400">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full glass-input text-xs py-2 px-3 rounded-xl"
            >
              <option value="date">Date: Upcoming First</option>
              <option value="popular">Most Popular</option>
              <option value="deadline">Registration Deadline</option>
            </select>
          </div>
        </div>
      </div>

      {/* Events Results Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-purple-300">
          <span>Showing <strong>{events.length}</strong> college events</span>
        </div>

        {events.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center space-y-3">
            <Filter className="w-12 h-12 text-purple-400 mx-auto" />
            <h3 className="text-base font-bold text-white">No matching events found</h3>
            <p className="text-xs text-purple-300">Try adjusting your filters or search query.</p>
            <button
              onClick={() => { setSearch(''); setCategory('All'); setDepartment('All'); setEventType('All'); setFeeType('All'); }}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-purple-900 text-white hover:bg-purple-800"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <EventCard
                key={event._id || event.id}
                event={event}
                onRegisterClick={handleRegisterEvent}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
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

export default ExploreEvents;
