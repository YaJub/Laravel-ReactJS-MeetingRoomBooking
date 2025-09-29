const API_BASE_URL = "http://127.0.0.1:8000/api";

// Get auth headers for authenticated requests
function getAuthHeaders() {
  if (typeof window === "undefined") return {};
  const token = localStorage.getItem("auth_token");
  const tokenType = localStorage.getItem("token_type") || "Bearer";
  return token ? { Authorization: `${tokenType} ${token}` } : {};
}

// Generic API GET request
async function apiGet(path, { params = {}, auth = false } = {}) {
  const url = new URL(`${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`);
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, String(v));
  });

  const res = await fetch(url.toString(), {
    method: "GET",
    headers: {
      Accept: "application/json",
      ...(auth ? getAuthHeaders() : {}),
    },
  });
  
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = data?.message || data?.error || `Request failed (${res.status})`;
    throw new Error(message);
  }
  return data;
}

export const roomService = {
  // Get rooms with pagination
  async getRooms({ page, per_page, auth = false, ...filters } = {}) {
    try {
      const response = await apiGet("/rooms", { 
        params: { page, per_page, ...filters }, 
        auth 
      });
      console.log('Room API Response:', response);
      if (response?.data?.content) {
        response.data.content.forEach((room, idx) => {
          console.log(`Room[${idx}]`, room);
        });
      }
      
      // Transform API response to match frontend expectations
      const rooms = (response?.data?.content || []).map(room => ({
        id: room.id,
        name: room.room_name,
        capacity: room.capacity,
        status: room.status || "available",
        equipments: Array.isArray(room.equipments) ? room.equipments : (room.equipment_name ? [room.equipment_name] : []),
        isBooked: false, // This would be determined by checking bookings
        type_name: room.type_name,
        created_at: room.created_at,
        updated_at: room.updated_at,
      }));
      console.log('Rooms mapped:', rooms); // DEBUG
      // Debug: Log pagination data
      console.log('Pagination meta:', response?.meta);
      
      return {
        success: true,
        rooms,
        pagination: {
          currentPage: response?.meta?.currentPage || page,
          totalPages: response?.meta?.totalPage || 1,
          totalElements: response?.meta?.totalElement || 0,
          pageSize: response?.meta?.size || per_page,
          isEmpty: response?.meta?.empty || false,
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || "Failed to fetch rooms",
        rooms: [],
        pagination: {
          currentPage: 1,
          totalPages: 1,
          totalElements: 0,
          pageSize: per_page,
          isEmpty: true,
        }
      };
    }
  },

  // Filter rooms based on criteria
  filterRooms(rooms, { capacity, equipment = {} } = {}) {
    return rooms.filter(room => {
      // Capacity filter
      if (capacity && room.capacity < capacity) {
        return false;
      }

      // Equipment filter
      const checkedEquipment = Object.keys(equipment).filter(key => equipment[key]);
      if (checkedEquipment.length > 0) {
        const hasAllEquipment = checkedEquipment.every(key => 
          room.equipment.some(eq => eq.toLowerCase().includes(key.toLowerCase()))
        );
        if (!hasAllEquipment) return false;
      }

      return true;
    });
  },

  // Get available equipment options
  getAvailableEquipment() {
    return [
      { key: "TV Screen", label: "TV" },
      { key: "Speaker", label: "Speaker" },
      { key: "Microphone", label: "Microphone" },
      { key: "Whiteboard", label: "Whiteboard" },
      { key: "Projector", label: "Projector" },
      { key: "wifi", label: "Wi-Fi" },
    ];
  },

  // Get single room details
  async getRoom(id, auth = false) {
    try {
      const response = await apiGet(`/admin/rooms/${id}`, { auth });
      return {
        success: true,
        room: response?.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || "Failed to fetch room details"
      };
    }
  },

  // Update room
  async updateRoom(id, data, auth = false) {
    try {
      const res = await fetch(`${API_BASE_URL}/admin/rooms/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          ...(auth ? getAuthHeaders() : {}),
        },
        body: JSON.stringify(data),
      });
      const result = await res.json().catch(() => ({}));
      console.log('UpdateRoom API result:', result); // DEBUG
      if (!res.ok) {
        return { success: false, error: result?.message || result?.error || 'Update failed' };
      }
      return { success: true, room: result?.data };
    } catch (error) {
      return { success: false, error: error.message || 'Update failed' };
    }
  },

  // Delete room
  async deleteRoom(id, auth = false) {
    try {
      const res = await fetch(`${API_BASE_URL}/admin/rooms/${id}`, {
        method: 'DELETE',
        headers: {
          Accept: 'application/json',
          ...(auth ? getAuthHeaders() : {}),
        },
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) {
        return { success: false, error: result?.message || result?.error || 'Delete failed' };
      }
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message || 'Delete failed' };
    }
  },

  // Create room
  async createRoom(data, auth = false) {
    try {
      const res = await fetch(`${API_BASE_URL}/admin/rooms`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          ...(auth ? getAuthHeaders() : {}),
        },
        body: JSON.stringify(data),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) {
        return { success: false, error: result?.message || result?.error || 'Create failed' };
      }
      return { success: true, room: result?.data };
    } catch (error) {
      return { success: false, error: error.message || 'Create failed' };
    }
  }
};
