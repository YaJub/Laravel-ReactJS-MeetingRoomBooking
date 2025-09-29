import React, { useMemo } from "react";

const RoomCard = ({ room, onBook }) => {
  const statusColor = useMemo(() => {
    if (room.status === "available" && !room.isBooked) return "bg-green-100 text-green-700";
    if (room.isBooked) return "bg-red-100 text-red-700";
    return "bg-gray-100 text-gray-500";
  }, [room]);

  const unavailable = room.status !== "available" || room.isBooked;

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition">
      <div className="items-center justify-between">
        <h3 className="text-base font-semibold text-gray-900">{room.name}</h3>
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${statusColor}`}>
          {room.status === "available" ? (room.isBooked ? "Booked" : "available") : "unavailable"}
        </span>
      </div>
      <div className="text-sm text-gray-600">Capacity: {room.capacity}</div>
      <div className="flex flex-wrap gap-2 text-xs">
        {(room.equipment || []).map((a) => (
          <span key={a} className="px-2 py-1 rounded-full bg-gray-100 text-gray-700">
            {a}
          </span>
        ))}
      </div>
      {onBook && (
        <button
          className={`mt-2 rounded-lg px-4 py-2 text-sm font-medium transition 
          ${unavailable 
            ? "bg-gray-100 text-gray-400 cursor-not-allowed" 
            : "bg-indigo-600 text-white hover:bg-indigo-700 shadow"} `}
          disabled={unavailable}
          onClick={() => onBook(room)}
        >
          {unavailable ? "Unavailable" : "Book Now"}
        </button>
      )}
    </div>
  );
};

export default RoomCard;


