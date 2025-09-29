import React, { useEffect, useState } from "react";
import { roomService } from "../services";
import RoomCard from "../component/RoomCard";

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        setError("");
        
        const result = await roomService.getRooms({
          page,
          per_page: 3,
          auth: false,
        });
        
        if (mounted) {
          if (result.success) {
            setRooms(result.rooms);
            setTotalPage(result.pagination.totalPages);
          } else {
            setError(result.error || "Failed to load rooms");
          }
        }
      } catch (e) {
        if (mounted) setError(e.message || "Failed to load rooms");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false };
  }, [page]);

  return (
    <div className="bg-gray-50 min-h-[calc(100vh-64px)]">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <h1 className="text-2xl font-bold text-gray-900">Rooms</h1>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {loading && <div className="col-span-full text-sm text-gray-500">Loading...</div>}
          {error && !loading && <div className="col-span-full text-sm text-red-600">{error}</div>}
          {!loading && !error && rooms.length === 0 && (
            <div className="col-span-full text-sm text-gray-500">No rooms found.</div>
          )}
          {!loading && !error && rooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between">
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
    </div>
  );
};

export default Rooms;


