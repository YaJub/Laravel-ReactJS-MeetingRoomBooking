import React, {useCallback, useEffect, useMemo, useState } from "react";
import SideBar from "../../../component/sidebar/SideBar";
import TableView from "../../../component/table/TableView";
import DetailModal from "../../../component/detail/DetailModal";
import SuccessToast from "../../../component/toast/SuccessToast";
import ErrorToast from "../../../component/toast/ErrorToast";
import { roomService } from "../../../services/roomService";
import SearchBar from "../../../component/search/SearchBar";
import { Navigate } from "react-router";

export default function RoomView() {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showDetail, setShowDetail] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [editForm, setEditForm] = useState({
    name: "",
    capacity: "",
    type_name: "",
    status: "",
    equipments: [],
  });
  const [addForm, setAddForm] = useState({
    name: "",
    capacity: "",
    type_name: "",
    status: "available",
    equipments: [],
  });
  const [loading, setLoading] = useState(false);
  const [toasts, setToasts] = useState([]); // [{id, type, message}]
  const [refreshKey, setRefreshKey] = useState(0);
  // Toast helpers
  const showSuccess = (msg) => {
    setToasts((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), type: "success", message: msg },
    ]);
  };
  const showError = (msg) => {
    setToasts((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), type: "error", message: msg },
    ]);
  };
  const handleToastClose = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };
  const [keyword, setKeyword] = useState("");
  const [filters] = useState({});

  // Filter state
  const [filterRoomType, setFilterRoomType] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  // Options for status, equipment, and room type
  const statusOptions = [
    { value: "available", label: "Available" },
    { value: "unavailable", label: "Unavailable" },
  ];
  const equipmentOptions = roomService.getAvailableEquipment();
  // Room type options: id-value, label-type_name
  const roomTypeOptions = [
    { value: 1, label: "Meeting" },
    { value: 2, label: "Conference" },
    { value: 3, label: "Suite" },
    { value: 4, label: "Single" },
    // ... thêm các loại khác nếu có
  ];

  // Hàm format datetime
  function formatDateTime(dt) {
    if (!dt) return '';
    const d = new Date(dt);
    return d.toLocaleString('vi-VN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  }

  // Handle delete room
  const handleDeleteRoom = async () => {
    if (!selectedRoom) return;
    setLoading(true);
    try {
      const res = await roomService.deleteRoom(selectedRoom.id, true);
      if (res.success) {
        showSuccess("Delete room successfully!");
        setShowDelete(false);
        setSelectedRoom(null);
        setRefreshKey((k) => k + 1); // Trigger refetch
      } else {
        showError(res.error || "Delete failed");
      }
    } catch (err) {
      showError(err.message || "Delete failed");
    }
    setLoading(false);
  };
  // Handle update room
  const handleUpdateRoom = async (e) => {
    e.preventDefault();
    if (!selectedRoom) return;
    setLoading(true);
    try {
      const payload = {
        room_name: editForm.name,
        capacity: editForm.capacity,
        type_id: editForm.type_id,
        status: editForm.status,
        equipments: editForm.equipments || [],
      };
      const res = await roomService.updateRoom(selectedRoom.id, payload, true);
      if (res.success) {
        showSuccess("Update room successfully!");
        setShowEdit(false);
        setSelectedRoom(null);
        setRefreshKey((k) => k + 1); // Trigger refetch
      } else {
        showError(res.error || "Update failed");
      }
    } catch (err) {
      showError(err.message || "Update failed");
    }
    setLoading(false);
  };
  // Handle add room
  const handleAddRoom = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        room_name: addForm.name,
        capacity: addForm.capacity,
        type_id: addForm.type_id,
        status: addForm.status,
        equipments: addForm.equipments,
      };
      const res = await roomService.createRoom(payload, true);
      if (res.success) {
        showSuccess("Add room successfully!");
        setShowAdd(false);
        setAddForm({ name: "", capacity: "", type_name: "", status: "available", equipments: [] });
        setRefreshKey((k) => k + 1);
      } else {
        showError(res.error || "Add failed");
      }
    } catch (err) {
      showError(err.message || "Add failed");
    }
    setLoading(false);
  };

  // Render detail modal fields
  const detailFields = selectedRoom
    ? [
        { label: "Room Name", value: selectedRoom.name },
        { label: "Room Type", value: roomTypeOptions.find(opt => opt.value === selectedRoom.type_id)?.label || selectedRoom.type_name || "" },
        { label: "Capacity", value: selectedRoom.capacity },
        { label: "Status", value: selectedRoom.status },
        { label: "Equipment", value: (selectedRoom.equipments || []).join(", ") },
        { label: "Created At", value: formatDateTime(selectedRoom.created_at) },
        { label: "Updated At", value: formatDateTime(selectedRoom.updated_at) },
        // TODO: Add booking history
      ]
    : [];

  // Sync edit form when open edit
  useEffect(() => {
    if (showEdit && selectedRoom) {
      setEditForm({
        name: selectedRoom.name || "",
        capacity: selectedRoom.capacity || "",
        type_id: selectedRoom.type_id || "",
        status: selectedRoom.status || "",
        equipments: selectedRoom.equipments || [],
      });
    }
  }, [showEdit, selectedRoom]);

  const fetchRooms = useCallback(
    async ({ page, size, sortBy, sortDir, filters, keyword }) => {
      const res = await roomService.getRooms({
        page,
        per_page: size,
        sortBy,
        sortDir,
        ...filters,
        keyword,
        auth: true,
      });
      return {
        content: res.rooms,
        totalPages: res.pagination.totalPages,
        totalElements: res.pagination.totalElements,
        size: res.pagination.pageSize,
        page: res.pagination.currentPage,
        empty: res.pagination.isEmpty,
      };
    },
    []
  );

  // Define columns for TableView
  const columns = useMemo(
    () => [
      { key: "name", label: "Room Name", sortable: true },
      {
        key: "type_id",
        label: "Room Type",
        render: (r) => roomTypeOptions.find(opt => opt.value === r.type_id)?.label || r.type_name || "",
        sortable: true,
      },
      { key: "capacity", label: "Capacity", sortable: true },
      { key: "status", label: "Status", sortable: true },
      {
        key: "created_at",
        label: "Created At",
        render: (r) => formatDateTime(r.created_at),
      },
      {
        key: "updated_at",
        label: "Updated At",
        render: (r) => formatDateTime(r.updated_at),
      },
      {
        key: "actions",
        label: "Actions",
        render: (room) => (
          <div className="flex gap-2">
            <button
              className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedRoom(room);
                setShowDetail(true);
              }}
            >
              Detail
            </button>
            <button
              className="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedRoom(room);
                setShowEdit(true);
              }}
            >
              Edit
            </button>
            <button
              className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedRoom(room);
                setShowDelete(true);
              }}
            >
              Delete
            </button>
          </div>
        ),
      },
    ],
    []
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-6">Room Management</h1>

        <div className="flex items-center gap-4 mb-4">
          <button
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            onClick={() => setShowAdd(true)}
          >
            Add Room
          </button>
          <SearchBar
            placeholder="Search by room name..."
            onSearch={(kw) => setKeyword(kw)}
          />
          {/* Room Type filter */}
          <select
            className="border p-2 rounded"
            value={filterRoomType}
            onChange={e => setFilterRoomType(e.target.value)}
          >
            <option value="">All Room Types</option>
            {roomTypeOptions.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          {/* Status filter */}
          <select
            className="border p-2 rounded"
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
          >
            <option value="">All Status</option>
            {statusOptions.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <TableView
          columns={columns}
          fetchData={fetchRooms}
          keyword={keyword}
          filters={{
            ...(filters || {}),
            type_id: filterRoomType ? Number(filterRoomType) : undefined,
            status: filterStatus,
          }}
          initialPageSize={10}
          refreshKey={refreshKey}
          onRowClick={(room) => {
            setSelectedRoom(room);
            setShowDetail(true);
          }}
        />

        {/* Room detail modal */}
        <DetailModal
          isOpen={showDetail}
          onClose={() => setShowDetail(false)}
          fetchData={fetchRooms}
          title={selectedRoom?.name || "Room Detail"}
          fields={detailFields}
        />

        {/* Delete room confirmation modal */}
        {showDelete && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md">
              <h2 className="text-xl font-semibold mb-4">
                Confirm Delete Room
              </h2>
              <p>
                Are you sure you want to delete room{" "}
                <span className="font-bold">{selectedRoom?.name}</span>?
              </p>
              <div className="flex justify-end gap-2 mt-6">
                <button
                  className="px-4 py-2 bg-gray-300 rounded"
                  onClick={() => setShowDelete(false)}
                >
                  Cancel
                </button>
                <button
                  className="px-4 py-2 bg-red-500 text-white rounded"
                  onClick={handleDeleteRoom}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Edit room modal */}
        {showEdit && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <form
              className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg"
              onSubmit={handleUpdateRoom}
            >
              <h2 className="text-xl font-semibold mb-4">Edit Room</h2>
              <div className="flex flex-col gap-3">
                <input
                  className="border p-2 rounded"
                  value={editForm.name}
                  onChange={(e) =>
                    setEditForm((f) => ({ ...f, name: e.target.value }))
                  }
                  placeholder="Room Name"
                  required
                />
                <input
                  className="border p-2 rounded"
                  value={editForm.capacity}
                  onChange={(e) =>
                    setEditForm((f) => ({ ...f, capacity: e.target.value }))
                  }
                  placeholder="Capacity"
                  type="number"
                  required
                />
                {/* Room Type select (type_id) */}
                <select
                  className="border p-2 rounded"
                  value={editForm.type_id || ""}
                  onChange={e => setEditForm(f => ({ ...f, type_id: Number(e.target.value) }))}
                  required
                >
                  <option value="">Select Room Type</option>
                  {roomTypeOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                {/* Status select */}
                <select
                  className="border p-2 rounded"
                  value={editForm.status}
                  onChange={(e) =>
                    setEditForm((f) => ({ ...f, status: e.target.value }))
                  }
                  required
                >
                  <option value="">Select Status</option>
                  {statusOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                {/* Equipment checkbox group */}
                <div className="flex flex-col gap-1">
                  <label className="font-medium">Equipment</label>
                  <div className="flex flex-wrap gap-2">
                    {equipmentOptions.map((opt) => (
                      <label key={opt.key} className="flex items-center gap-1">
                        <input
                          type="checkbox"
                          value={opt.key}
                          checked={editForm.equipments.includes(opt.key)}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            setEditForm((f) => {
                              let next = f.equipments.slice();
                              if (checked) {
                                if (!next.includes(opt.key)) next.push(opt.key);
                              } else {
                                next = next.filter((eq) => eq !== opt.key);
                              }
                              return { ...f, equipments: next };
                            });
                          }}
                        />
                        {opt.label}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <button
                  type="button"
                  className="px-4 py-2 bg-gray-300 rounded"
                  onClick={() => setShowEdit(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-500 text-white rounded"
                  disabled={loading}
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Add room modal */}
        {showAdd && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <form
              className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg"
              onSubmit={handleAddRoom}
            >
              <h2 className="text-xl font-semibold mb-4">Add Room</h2>
              <div className="flex flex-col gap-3">
                <input
                  className="border p-2 rounded"
                  value={addForm.name}
                  onChange={e => setAddForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="Room Name"
                  required
                />
                <input
                  className="border p-2 rounded"
                  value={addForm.capacity}
                  onChange={e => setAddForm(f => ({ ...f, capacity: e.target.value }))}
                  placeholder="Capacity"
                  type="number"
                  required
                />
                {/* Room Type select (type_id) */}
                <select
                  className="border p-2 rounded"
                  value={addForm.type_id || ""}
                  onChange={e => setAddForm(f => ({ ...f, type_id: Number(e.target.value) }))}
                  required
                >
                  <option value="">Select Room Type</option>
                  {roomTypeOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                {/* Status select */}
                <select
                  className="border p-2 rounded"
                  value={addForm.status}
                  onChange={e => setAddForm(f => ({ ...f, status: e.target.value }))}
                  required
                >
                  <option value="">Select Status</option>
                  {statusOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                {/* Equipment checkbox group */}
                <div className="flex flex-col gap-1">
                  <label className="font-medium">Equipment</label>
                  <div className="flex flex-wrap gap-2">
                    {equipmentOptions.map(opt => (
                      <label key={opt.key} className="flex items-center gap-1">
                        <input
                          type="checkbox"
                          value={opt.key}
                          checked={addForm.equipments.includes(opt.key)}
                          onChange={e => {
                            const checked = e.target.checked;
                            setAddForm(f => {
                              let next = f.equipments.slice();
                              if (checked) {
                                if (!next.includes(opt.key)) next.push(opt.key);
                              } else {
                                next = next.filter(eq => eq !== opt.key);
                              }
                              return { ...f, equipments: next };
                            });
                          }}
                        />
                        {opt.label}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <button
                  type="button"
                  className="px-4 py-2 bg-gray-300 rounded"
                  onClick={() => setShowAdd(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 text-white rounded"
                  disabled={loading}
                >
                  Add
                </button>
              </div>
            </form>
          </div>
        )}
        {/* Toasts */}
        <div className="fixed top-5 right-5 z-[9999]">
          {toasts.map((t) =>
            t.type === "success" ? (
              <SuccessToast
                key={t.id}
                id={t.id}
                message={t.message}
                onClose={handleToastClose}
              />
            ) : (
              <ErrorToast
                key={t.id}
                id={t.id}
                message={t.message}
                onClose={handleToastClose}
              />
            )
          )}
        </div>
      </div>
    </div>
  );
}
