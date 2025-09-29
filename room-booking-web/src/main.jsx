
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import "./index.css";
import AppRoutes from "./router/AppRoutes";
import { AuthProvider, RoomProvider, BookingProvider } from "./context";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RoomProvider>
        <BookingProvider>
          <RouterProvider router={AppRoutes}/>
        </BookingProvider>
      </RoomProvider>
    </AuthProvider>
  </StrictMode>,
)
