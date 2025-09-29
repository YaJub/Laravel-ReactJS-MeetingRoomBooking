import React, { useEffect, useState } from "react";
import { roomService, bookingService } from "../services";
import RoomCard from "../component/RoomCard";

const Booking = () => {
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [capacity, setCapacity] = useState(2);
  const [amenityFilter, setAmenityFilter] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [rooms, setRooms] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);

  // Get available equipment from service
  const equipment = roomService.getAvailableEquipment();

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      try {
        setLoading(true);
        setError("");
        
        const result = await roomService.getRooms({
          page,
          per_page: 6,
          auth: false,
        });
        
        if (isMounted) {
          if (result.success) {
            setRooms(result.rooms);
            setTotalPage(result.pagination.totalPages);
          } else {
            setError(result.error || "Failed to load rooms");
          }
        }
      } catch (e) {
        if (isMounted) setError(e.message || "Failed to load rooms");
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    load();
    return () => { isMounted = false };
  }, [page]);

  const filteredRooms = roomService.filterRooms(rooms, {
    capacity,
    equipment: amenityFilter,
    date,
  });

  const [bookingForm, setBookingForm] = useState({
    title: '',
    startTime: '',
    endTime: '',
    agenda: '',
    attendees: '',
  });
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState('');

  const openBook = (room) => {
    setSelectedRoom(room);
    setShowModal(true);
    setBookingError('');
    setBookingForm({
      title: '',
      startTime: '',
      endTime: '',
      agenda: '',
      attendees: '',
    });
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedRoom) return;

    // Validate form
    const validation = bookingService.validateBookingData({
      title: bookingForm.title,
      roomId: selectedRoom.id,
      startTime: bookingForm.startTime,
      endTime: bookingForm.endTime,
      date: date,
    });

    if (!validation.isValid) {
      setBookingError(validation.errors.join(', '));
      return;
    }

    try {
      setBookingLoading(true);
      setBookingError('');

      const bookingData = {
        title: bookingForm.title,
        room_id: selectedRoom.id,
        start_time: bookingForm.startTime,
        end_time: bookingForm.endTime,
        date: date,
        agenda: bookingForm.agenda,
        attendees: bookingForm.attendees.split(',').map(email => email.trim()).filter(email => email),
      };

      const result = await bookingService.createBooking(bookingData, true);
      
      if (result.success) {
        setShowModal(false);
        setSelectedRoom(null);
        // Optionally refresh rooms or show success message
        window.location.reload(); // Simple refresh for now
      } else {
        setBookingError(result.error || 'Failed to create booking');
      }
    } catch (error) {
      setBookingError(error.message || 'Failed to create booking');
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Book a Room</h1>
          <button
            className="rounded-full bg-indigo-600 px-5 py-2 text-white text-sm font-medium shadow hover:bg-indigo-700"
            onClick={() => setShowModal(true)}
          >
            + Book Room
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-1 space-y-6">
            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <h2 className="text-sm font-semibold text-gray-800">Filters</h2>
              <div className="mt-4 space-y-5 text-sm">
                <div>
                  <label className="block text-xs font-medium text-gray-600">Date</label>
                  <input
                    type="date"
                    className="mt-1 block w-full rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600">Capacity</label>
                  <input
                    type="number"
                    min={1}
                    className="mt-1 block w-full rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                    value={capacity}
                    onChange={(e) => setCapacity(Number(e.target.value) || 1)}
                  />
                </div>
                <div>
                  <div className="block text-xs font-medium text-gray-600">equipment</div>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {equipment.map((a) => (
                      <label key={a.key} className="inline-flex items-center gap-2 text-gray-700">
                        <input
                          type="checkbox"
                          className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                          checked={Boolean(amenityFilter[a.key])}
                          onChange={(e) => setAmenityFilter((prev) => ({ ...prev, [a.key]: e.target.checked }))}
                        />
                        {a.label}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3 space-y-8">
            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-gray-800">Rooms on {date}</h2>
                <div className="text-xs text-gray-500">Green = available, Red = booked</div>
              </div>
               <div className="mt-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                 {loading && (
                   <div className="col-span-full text-sm text-gray-500">Loading rooms...</div>
                 )}
                 {error && !loading && (
                   <div className="col-span-full text-sm text-red-600">{error}</div>
                 )}
                 {!loading && !error && filteredRooms.length === 0 && (
                   <div className="col-span-full text-sm text-gray-500">No rooms match your filters.</div>
                 )}
                 {!loading && !error && filteredRooms.map((room) => (
                   <RoomCard key={room.id} room={room} onBook={openBook} />
                 ))}
              </div>

               <div className="mt-4 flex items-center justify-between">
                 <div className="text-xs text-gray-500">Page {page} of {totalPage}</div>
                 <div className="flex gap-2">
                   <button
                     className="rounded-md border border-gray-300 px-3 py-1.5 text-sm text-gray-700 disabled:opacity-50"
                     onClick={() => setPage((p) => Math.max(1, p - 1))}
                     disabled={page <= 1 || loading}
                   >
                     Previous
                   </button>
                   <button
                     className="rounded-md border border-gray-300 px-3 py-1.5 text-sm text-gray-700 disabled:opacity-50"
                     onClick={() => setPage((p) => Math.min(totalPage, p + 1))}
                     disabled={page >= totalPage || loading}
                   >
                     Next
                   </button>
                 </div>
               </div>
            </div>

            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <h2 className="text-sm font-semibold text-gray-800">Daily Calendar (placeholder)</h2>
              <div className="mt-4 h-64 rounded-lg border border-dashed grid place-items-center text-gray-400 text-sm">
                Calendar will show booked (red) and free (green) slots
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Floating CTA */}
      <button
        className="fixed bottom-6 right-6 z-40 rounded-full bg-indigo-600 px-6 py-3 text-white text-sm font-semibold shadow-lg hover:bg-indigo-700"
        onClick={() => setShowModal(true)}
      >
        + Book Room
      </button>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-gray-900/40" onClick={() => setShowModal(false)} />
          <div className="relative z-10 w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Book Room</h3>
                <p className="text-xs text-gray-500 mt-1">{selectedRoom ? selectedRoom.name : "Select a room"}</p>
              </div>
              <button className="text-gray-400 hover:text-gray-600" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form className="mt-5 space-y-5" onSubmit={handleBookingSubmit}>
              {bookingError && (
                <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                  {bookingError}
                </div>
              )}
              <div>
                <label className="block text-xs font-medium text-gray-600">Meeting title</label>
                <input 
                  className="mt-1 block w-full rounded-lg border-gray-300 text-sm focus:border-indigo-500 focus:ring-indigo-500" 
                  placeholder="Project sync"
                  value={bookingForm.title}
                  onChange={(e) => setBookingForm(prev => ({ ...prev, title: e.target.value }))}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600">Start time</label>
                  <input 
                    type="time" 
                    className="mt-1 block w-full rounded-lg border-gray-300 text-sm focus:border-indigo-500 focus:ring-indigo-500"
                    value={bookingForm.startTime}
                    onChange={(e) => setBookingForm(prev => ({ ...prev, startTime: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600">End time</label>
                  <input 
                    type="time" 
                    className="mt-1 block w-full rounded-lg border-gray-300 text-sm focus:border-indigo-500 focus:ring-indigo-500"
                    value={bookingForm.endTime}
                    onChange={(e) => setBookingForm(prev => ({ ...prev, endTime: e.target.value }))}
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600">Agenda</label>
                <textarea 
                  rows={3} 
                  className="mt-1 block w-full rounded-lg border-gray-300 text-sm focus:border-indigo-500 focus:ring-indigo-500" 
                  placeholder="Short description"
                  value={bookingForm.agenda}
                  onChange={(e) => setBookingForm(prev => ({ ...prev, agenda: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600">Attendees (emails)</label>
                <input 
                  className="mt-1 block w-full rounded-lg border-gray-300 text-sm focus:border-indigo-500 focus:ring-indigo-500" 
                  placeholder="alice@example.com, bob@example.com"
                  value={bookingForm.attendees}
                  onChange={(e) => setBookingForm(prev => ({ ...prev, attendees: e.target.value }))}
                />
              </div>
              <div className="flex justify-end gap-3 pt-3">
                <button 
                  type="button" 
                  className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-600"
                  onClick={() => setShowModal(false)}
                  disabled={bookingLoading}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 shadow disabled:opacity-50"
                  disabled={bookingLoading}
                >
                  {bookingLoading ? 'Booking...' : 'Book Room'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Booking;
