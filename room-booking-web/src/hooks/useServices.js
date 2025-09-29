import { useAuth, useRoom, useBooking } from '../context/hooks';

// Custom hook that provides access to all services through context
export const useServices = () => {
  const auth = useAuth();
  const room = useRoom();
  const booking = useBooking();

  return {
    auth,
    room,
    booking,
  };
};

// Individual service hooks for specific use cases
export const useAuthService = useAuth;
export const useRoomService = useRoom;
export const useBookingService = useBooking;
