import React, { useState, useCallback } from 'react';
import { roomService } from '../services';
import { RoomContext } from './contexts';

export const RoomProvider = ({ children }) => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
  });
  const [filters, setFilters] = useState({
    capacity: null,
    equipment: {},
    status: null,
    date: null,
  });

  const fetchRooms = useCallback(async (options = {}) => {
    try {
      setLoading(true);
      setError('');
      
      const result = await roomService.getRooms({
        page: options.page || pagination.currentPage,
        per_page: options.per_page || 10,
        capacity: options.capacity || filters.capacity,
        equipment: options.equipment || filters.equipment,
        status: options.status || filters.status,
        date: options.date || filters.date,
        auth: options.auth || false,
      });
      
      if (result.success) {
        setRooms(result.rooms);
        setPagination(result.pagination);
      } else {
        setError(result.error);
        setRooms([]);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch rooms');
      setRooms([]);
    } finally {
      setLoading(false);
    }
  }, [pagination.currentPage, filters]);

  const getRoomById = useCallback(async (roomId, auth = false) => {
    try {
      setLoading(true);
      setError('');
      
      const result = await roomService.getRoomById(roomId, auth);
      
      if (result.success) {
        return result.room;
      } else {
        setError(result.error);
        return null;
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch room');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const getFilteredRooms = useCallback(() => {
    return roomService.filterRooms(rooms, filters);
  }, [rooms, filters]);

  const updateFilters = useCallback((newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({
      capacity: null,
      equipment: {},
      status: null,
      date: null,
    });
  }, []);

  const getAvailableEquipment = useCallback(() => {
    return roomService.getAvailableEquipment();
  }, []);

  const getRoomStatusOptions = useCallback(() => {
    return roomService.getRoomStatusOptions();
  }, []);

  const value = {
    rooms,
    loading,
    error,
    pagination,
    filters,
    fetchRooms,
    getRoomById,
    getFilteredRooms,
    updateFilters,
    clearFilters,
    getAvailableEquipment,
    getRoomStatusOptions,
    setPagination,
    setError,
  };

  return (
    <RoomContext.Provider value={value}>
      {children}
    </RoomContext.Provider>
  );
};
