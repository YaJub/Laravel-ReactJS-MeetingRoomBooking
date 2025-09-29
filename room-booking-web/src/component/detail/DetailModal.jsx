import React from "react";
import { MdCancel } from "react-icons/md";
import { useNavigate } from "react-router";

export default function DetailModal({ isOpen, onClose, title, fields, id, editPath}) {
  if (!isOpen) return null;
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-6 w-2/3 max-w-3xl">
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-500 transition"
          >
            <MdCancel size={28} />
          </button>
        </div>

        {/* Fields */}
        <div className="divide-y">
          {fields.map((f, idx) => (
            <div
              key={idx}
              className="flex justify-between py-1 px-1 hover:bg-gray-50"
            >
              <span className="font-medium text-gray-600">{f.label}</span>
              <span className="text-gray-900">{f.value ?? "-"}</span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end">
          <button
            className="px-5 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg shadow transition"
            onClick={() => navigate(`${editPath}/${id}`)}
          >
            Edit
          </button>
          <button
            className="px-5 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow transition"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}