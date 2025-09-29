const API_BASE_URL = "http://127.0.0.1:8000/api";

// Get auth headers for authenticated requests
function getAuthHeaders() {
  if (typeof window === "undefined") return {};
  const token = localStorage.getItem("auth_token");
  const tokenType = localStorage.getItem("token_type") || "Bearer";
  return token ? { Authorization: `${tokenType} ${token}` } : {};
}

// Generic API POST request
async function apiPost(path, data, { auth = true } = {}) {
  const response = await fetch(`${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(auth ? getAuthHeaders() : {}),
    },
    body: JSON.stringify(data),
  });

  const responseData = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = responseData?.message || responseData?.error || `Request failed (${response.status})`;
    throw new Error(message);
  }
  return responseData;
}

// Generic API GET request
async function apiGet(path, { params = {}, auth = true } = {}) {
  const url = new URL(`${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`);
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, String(v));
  });

  const response = await fetch(url.toString(), {
    method: "GET",
    headers: {
      Accept: "application/json",
      ...(auth ? getAuthHeaders() : {}),
    },
  });
  
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = data?.message || data?.error || `Request failed (${response.status})`;
    throw new Error(message);
  }
  return data;
}

export const bookingService = {
  // Validate booking data
  validateBookingData({ title, roomId, startTime, endTime, date }) {
    const errors = [];

    if (!title || title.trim().length === 0) {
      errors.push("Meeting title is required");
    }

    if (!roomId) {
      errors.push("Room selection is required");
    }

    if (!startTime) {
      errors.push("Start time is required");
    }

    if (!endTime) {
      errors.push("End time is required");
    }

    if (!date) {
      errors.push("Date is required");
    }

    if (startTime && endTime && startTime >= endTime) {
      errors.push("End time must be after start time");
    }

    // Check if booking is in the past
    const now = new Date();
    const bookingDateTime = new Date(`${date}T${startTime}`);
    if (bookingDateTime <= now) {
      errors.push("Cannot book rooms in the past");
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  },

  // Create a new booking
  async createBooking(bookingData, auth = true) {
    try {
      // First validate the data
      const validation = this.validateBookingData(bookingData);
      if (!validation.isValid) {
        return {
          success: false,
          error: validation.errors.join(", ")
        };
      }

      // Prepare the booking payload
      const payload = {
        title: bookingData.title,
        room_id: bookingData.room_id,
        start_time: bookingData.start_time,
        end_time: bookingData.end_time,
        date: bookingData.date,
        agenda: bookingData.agenda || "",
        attendees: bookingData.attendees || [],
      };

      const response = await apiPost("/bookings", payload, { auth });
      
      return {
        success: true,
        booking: response?.data,
        message: response?.message || "Booking created successfully"
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || "Failed to create booking"
      };
    }
  },

  // Get user's bookings
  async getUserBookings({ page = 1, per_page = 10, date } = {}) {
    try {
      const params = { page, per_page };
      if (date) params.date = date;

      const response = await apiGet("/bookings", { params, auth: true });
      
      return {
        success: true,
        bookings: response?.data?.content || [],
        pagination: {
          currentPage: response?.currentPage || page,
          totalPages: response?.totalPage || 1,
          totalElements: response?.totalElement || 0,
          pageSize: response?.size || per_page,
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || "Failed to fetch bookings",
        bookings: [],
        pagination: {
          currentPage: 1,
          totalPages: 1,
          totalElements: 0,
          pageSize: per_page,
        }
      };
    }
  },

  // Update a booking
  async updateBooking(bookingId, bookingData, auth = true) {
    try {
      const response = await fetch(`${API_BASE_URL}/bookings/${bookingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          ...(auth ? getAuthHeaders() : {}),
        },
        body: JSON.stringify(bookingData),
      });

      const responseData = await response.json().catch(() => ({}));
      if (!response.ok) {
        const message = responseData?.message || responseData?.error || `Request failed (${response.status})`;
        throw new Error(message);
      }

      return {
        success: true,
        booking: responseData?.data,
        message: responseData?.message || "Booking updated successfully"
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || "Failed to update booking"
      };
    }
  },

  // Cancel a booking
  async cancelBooking(bookingId, auth = true) {
    try {
      const response = await fetch(`${API_BASE_URL}/bookings/${bookingId}`, {
        method: "DELETE",
        headers: {
          Accept: "application/json",
          ...(auth ? getAuthHeaders() : {}),
        },
      });

      const responseData = await response.json().catch(() => ({}));
      if (!response.ok) {
        const message = responseData?.message || responseData?.error || `Request failed (${response.status})`;
        throw new Error(message);
      }

      return {
        success: true,
        message: responseData?.message || "Booking cancelled successfully"
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || "Failed to cancel booking"
      };
    }
  },

  // Check room availability
  async checkAvailability({ roomId, date, startTime, endTime, excludeBookingId = null }) {
    try {
      const params = { room_id: roomId, date, start_time: startTime, end_time: endTime };
      if (excludeBookingId) params.exclude_booking_id = excludeBookingId;

      const response = await apiGet("/bookings/check-availability", { params, auth: true });
      
      return {
        success: true,
        available: response?.available || false,
        conflicts: response?.conflicts || []
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || "Failed to check availability"
      };
    }
  }
};
