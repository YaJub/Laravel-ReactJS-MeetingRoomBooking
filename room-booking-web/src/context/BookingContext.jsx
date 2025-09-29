import React, { useState, useCallback } from 'react';
import { bookingService } from '../services';
import { BookingContext } from './contexts';

export const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
  });

  const fetchBookings = useCallback(async (options = {}) => {
    try {
      setLoading(true);
      setError('');
      
      const result = await bookingService.getBookings({
        page: options.page || pagination.currentPage,
        per_page: options.per_page || 10,
        room_id: options.room_id,
        user_id: options.user_id,
        date: options.date,
        status: options.status,
        auth: options.auth !== false,
      });
      
      if (result.success) {
        setBookings(result.bookings);
        setPagination(result.pagination);
      } else {
        setError(result.error);
        setBookings([]);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch bookings');
      setBookings([]);
    } finally {
      setLoading(false);
    }
  }, [pagination.currentPage]);

  const createBooking = useCallback(async (bookingData) => {
    try {
      setLoading(true);
      setError('');
      
      const result = await bookingService.createBooking(bookingData, true);
      
      if (result.success) {
        // Optionally refresh bookings list
        await fetchBookings();
        return result;
      } else {
        setError(result.error);
        return result;
      }
    } catch (err) {
      const errorMessage = err.message || 'Failed to create booking';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchBookings]);

  const updateBooking = useCallback(async (bookingId, bookingData) => {
    try {
      setLoading(true);
      setError('');
      
      const result = await bookingService.updateBooking(bookingId, bookingData, true);
      
      if (result.success) {
        // Optionally refresh bookings list
        await fetchBookings();
        return result;
      } else {
        setError(result.error);
        return result;
      }
    } catch (err) {
      const errorMessage = err.message || 'Failed to update booking';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchBookings]);

  const cancelBooking = useCallback(async (bookingId) => {
    try {
      setLoading(true);
      setError('');
      
      const result = await bookingService.cancelBooking(bookingId, true);
      
      if (result.success) {
        // Optionally refresh bookings list
        await fetchBookings();
        return result;
      } else {
        setError(result.error);
        return result;
      }
    } catch (err) {
      const errorMessage = err.message || 'Failed to cancel booking';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchBookings]);

  const getRoomBookings = useCallback(async (roomId, date) => {
    try {
      setLoading(true);
      setError('');
      
      const result = await bookingService.getRoomBookings(roomId, date, true);
      
      if (result.success) {
        return result.bookings;
      } else {
        setError(result.error);
        return [];
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch room bookings');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const getUserBookings = useCallback(async (userId, options = {}) => {
    try {
      setLoading(true);
      setError('');
      
      const result = await bookingService.getUserBookings(userId, options, true);
      
      if (result.success) {
        setBookings(result.bookings);
        setPagination(result.pagination);
        return result;
      } else {
        setError(result.error);
        return { success: false, error: result.error };
      }
    } catch (err) {
      const errorMessage = err.message || 'Failed to fetch user bookings';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  const checkRoomAvailability = useCallback(async (roomId, startTime, endTime, date) => {
    try {
      setError('');
      
      const result = await bookingService.checkRoomAvailability(roomId, startTime, endTime, date, true);
      
      return result;
    } catch (err) {
      setError(err.message || 'Failed to check room availability');
      return { success: false, error: err.message, available: false };
    }
  }, []);

  const validateBookingData = useCallback((bookingData) => {
    return bookingService.validateBookingData(bookingData);
  }, []);

  const getBookingStatusOptions = useCallback(() => {
    return bookingService.getBookingStatusOptions();
  }, []);

  const formatBookingTime = useCallback((startTime, endTime) => {
    return bookingService.formatBookingTime(startTime, endTime);
  }, []);

  const value = {
    bookings,
    loading,
    error,
    pagination,
    fetchBookings,
    createBooking,
    updateBooking,
    cancelBooking,
    getRoomBookings,
    getUserBookings,
    checkRoomAvailability,
    validateBookingData,
    getBookingStatusOptions,
    formatBookingTime,
    setError,
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};
